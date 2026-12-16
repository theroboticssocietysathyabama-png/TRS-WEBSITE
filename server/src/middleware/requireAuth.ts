import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import Admin from '../models/Admin';
import { AuthRequest, JwtPayload, UserRole } from '../utils/tokenPayload';
import { getJwtSecret } from '../utils/envConfig';
import {
  SESSION_COOKIE_NAME,
  parseCookies,
  verifyCsrfToken,
  clearSessionCookie,
} from '../utils/cookies';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
export const PRIVILEGED_ADMIN_ROLES: readonly UserRole[] = ['admin', 'superadmin'];

export function isPrivilegedAdminRole(role?: unknown): boolean {
  return typeof role === 'string' && (PRIVILEGED_ADMIN_ROLES as readonly string[]).includes(role);
}

function extractRequestToken(req: AuthRequest): { token: string; source: 'cookie' | 'bearer' } | null {
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME];
  if (typeof cookieToken === 'string' && cookieToken.trim()) {
    return { token: cookieToken.trim(), source: 'cookie' };
  }

  const auth = req.headers.authorization || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (match && match[1].trim()) {
    return { token: match[1].trim(), source: 'bearer' };
  }

  return null;
}

/**
 * Step 1: Authentication middleware.
 * Validates HttpOnly session cookie (plus CSRF token on state-changing requests) OR Bearer JWT,
 * verifies ObjectId subject, checks MongoDB active status, tokenVersion revocation, and loads
 * authoritative server-side role from MongoDB.
 */
export async function authenticate(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  const extracted = extractRequestToken(req);
  if (!extracted) {
    res.status(401).json({ message: 'Authentication required. Please sign in.' });
    return;
  }

  let secret: string;
  try {
    secret = getJwtSecret();
  } catch (err) {
    console.error('JWT secret configuration error:', (err as Error).message);
    res.status(500).json({ message: 'Server authentication configuration error' });
    return;
  }

  let decoded: JwtPayload;
  try {
    decoded = jwt.verify(extracted.token, secret) as JwtPayload;
  } catch {
    if (extracted.source === 'cookie') {
      clearSessionCookie(res);
    }
    res.status(401).json({ message: 'Invalid or expired session. Please sign in again.' });
    return;
  }

  if (typeof decoded.id !== 'string' || !mongoose.Types.ObjectId.isValid(decoded.id)) {
    if (extracted.source === 'cookie') {
      clearSessionCookie(res);
    }
    res.status(401).json({ message: 'Invalid token subject' });
    return;
  }

  // Enforce CSRF protection for all state-changing cookie-authenticated requests
  if (extracted.source === 'cookie' && !SAFE_METHODS.has(req.method.toUpperCase())) {
    const csrfHeader = req.headers['x-csrf-token'];
    const headerVal = Array.isArray(csrfHeader) ? csrfHeader[0] : csrfHeader;
    if (!verifyCsrfToken(extracted.token, headerVal)) {
      res.status(403).json({ message: 'Invalid or missing CSRF token.' });
      return;
    }
  }

  // In production, fail closed if MongoDB is disconnected so revoked/inactive admins can never bypass checks
  if (mongoose.connection.readyState !== 1) {
    if (process.env.NODE_ENV === 'production') {
      res.status(503).json({ message: 'Authentication service temporarily unavailable.' });
      return;
    }
    req.user = decoded;
    req.sessionToken = extracted.token;
    req.authSource = extracted.source;
    next();
    return;
  }

  try {
    const activeAdmin = await Admin.findOne({ _id: decoded.id, isActive: true })
      .select('_id email name role tokenVersion')
      .lean();
    if (!activeAdmin) {
      if (extracted.source === 'cookie') {
        clearSessionCookie(res);
      }
      res.status(401).json({ message: 'Admin account is inactive or no longer exists.' });
      return;
    }

    const currentVersion = activeAdmin.tokenVersion ?? 0;
    const tokenVersion = typeof decoded.tv === 'number' ? decoded.tv : 0;
    if (tokenVersion !== currentVersion) {
      if (extracted.source === 'cookie') {
        clearSessionCookie(res);
      }
      res.status(401).json({ message: 'Session has been revoked. Please sign in again.' });
      return;
    }

    // Populate authoritative role and identity from MongoDB (never trust client/JWT role alone)
    const authoritativeRole: UserRole =
      (activeAdmin as { role?: UserRole }).role || (decoded.role === 'admin' ? 'admin' : 'viewer');

    req.user = {
      ...decoded,
      id: String(activeAdmin._id),
      email: activeAdmin.email,
      name: activeAdmin.name,
      role: authoritativeRole,
      tv: currentVersion,
    };
    req.sessionToken = extracted.token;
    req.authSource = extracted.source;
    next();
  } catch (err) {
    console.error('authenticate active-check error:', (err as Error).message);
    res.status(500).json({ message: 'Authentication verification failed' });
  }
}

/**
 * Step 2: Role-Based Access Control (RBAC) authorization middleware.
 * Denies access by default unless req.user.role is explicitly allowlisted.
 */
export function requireRole(...allowedRoles: UserRole[]) {
  const allowSet = new Set<UserRole>(allowedRoles);
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: 'Authentication required.' });
      return;
    }
    if (!allowSet.has(req.user.role)) {
      res.status(403).json({ message: 'Insufficient privileges for this operation.' });
      return;
    }
    next();
  };
}

/**
 * Composed default admin guard: authenticates session + enforces privileged admin RBAC.
 */
export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  await authenticate(req, res, () => {
    requireRole('admin', 'superadmin')(req, res, next);
  });
}

/**
 * Optional authentication for public/hybrid endpoints (e.g., GET /api/media/:id, GET /api/blogs, GET /api/site-data).
 * Populates req.user ONLY when the cookie or Bearer JWT is valid, active, unrevoked, and privileged.
 */
export async function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction): Promise<void> {
  const extracted = extractRequestToken(req);
  if (!extracted) {
    next();
    return;
  }

  try {
    const secret = getJwtSecret();
    const decoded = jwt.verify(extracted.token, secret) as JwtPayload;
    if (typeof decoded.id !== 'string' || !mongoose.Types.ObjectId.isValid(decoded.id)) {
      next();
      return;
    }

    if (mongoose.connection.readyState === 1) {
      const activeAdmin = await Admin.findOne({ _id: decoded.id, isActive: true })
        .select('_id email name role tokenVersion')
        .lean();
      if (!activeAdmin) {
        next();
        return;
      }
      const currentVersion = activeAdmin.tokenVersion ?? 0;
      const tokenVersion = typeof decoded.tv === 'number' ? decoded.tv : 0;
      const authoritativeRole: UserRole =
        (activeAdmin as { role?: UserRole }).role || (decoded.role === 'admin' ? 'admin' : 'viewer');

      if (tokenVersion === currentVersion && isPrivilegedAdminRole(authoritativeRole)) {
        req.user = {
          ...decoded,
          id: String(activeAdmin._id),
          email: activeAdmin.email,
          name: activeAdmin.name,
          role: authoritativeRole,
          tv: currentVersion,
        };
        req.sessionToken = extracted.token;
        req.authSource = extracted.source;
      }
    } else if (process.env.NODE_ENV !== 'production' && isPrivilegedAdminRole(decoded.role)) {
      req.user = decoded;
      req.sessionToken = extracted.token;
      req.authSource = extracted.source;
    }
  } catch {
    /* ignore invalid optional token */
  }

  next();
}
