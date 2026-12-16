import { Request, Response } from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin';
import { generateToken } from '../middleware/generateToken';
import { buildPayload, AuthRequest, JwtPayload, UserRole } from '../utils/tokenPayload';
import {
  SESSION_COOKIE_NAME,
  parseCookies,
  deriveCsrfToken,
  verifyCsrfToken,
  setSessionCookie,
  clearSessionCookie,
} from '../utils/cookies';
import { getJwtSecret } from '../utils/envConfig';
import { isPrivilegedAdminRole } from '../middleware/requireAuth';

/**
 * POST /api/auth/login
 * Body: { email, password }
 * Sets HttpOnly + Secure + SameSite session cookie and returns CSRF token (never exposes raw JWT to JS).
 */
export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body as { email?: string; password?: string };

    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      res.status(400).json({ message: 'Email and password are required.' });
      return;
    }

    const loginEmail = email.toLowerCase().trim();

    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({ message: 'Database is not connected. Please check MongoDB connection and try again.' });
      return;
    }

    /* ── 1. Look up active admin in MongoDB ── */
    const admin = await Admin.findOne({ email: loginEmail, isActive: true });

    if (!admin || !admin.comparePassword(password)) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    const authoritativeRole: UserRole = admin.role || 'admin';
    if (!isPrivilegedAdminRole(authoritativeRole)) {
      res.status(403).json({ message: 'Your account does not have administrator portal privileges.' });
      return;
    }

    /* ── 2. Update last login & transparently upgrade legacy HMAC hash to scrypt$ ── */
    const updateOps: Record<string, unknown> = { lastLogin: new Date() };
    if (!admin.passwordHash.startsWith('scrypt$')) {
      updateOps.passwordHash = (Admin as any).hashPassword(password);
    }
    await Admin.findByIdAndUpdate(admin._id, { $set: updateOps });

    /* ── 3. Build JWT payload (including authoritative role + tokenVersion), set HttpOnly cookie & CSRF token ── */
    const payload = buildPayload(
      String(admin._id),
      admin.email,
      admin.name,
      authoritativeRole,
      admin.tokenVersion ?? 0
    );
    const token = generateToken(payload);
    const csrfToken = deriveCsrfToken(token);

    setSessionCookie(res, token);

    res.status(200).json({
      message: 'Login successful',
      role: authoritativeRole,
      email: admin.email,
      name: admin.name,
      csrfToken,
    });
  } catch (err) {
    console.error('Login error:', err instanceof Error ? err.message : 'Unknown error');
    const errMsg = err instanceof Error ? err.message : '';
    if (errMsg.includes('buffering timed out')) {
      res.status(503).json({ message: 'Database request timed out. Please check MongoDB connection.' });
      return;
    }
    res.status(500).json({ message: 'Server error during login' });
  }
}

/**
 * GET /api/auth/me
 * Protected — hydrates authenticated admin identity & in-memory CSRF token from HttpOnly session cookie.
 */
export async function getCurrentSession(req: AuthRequest, res: Response): Promise<void> {
  if (!req.user || !req.sessionToken) {
    res.status(401).json({ message: 'Not authenticated' });
    return;
  }

  const csrfToken = deriveCsrfToken(req.sessionToken);
  res.status(200).json({
    authenticated: true,
    role: req.user.role,
    email: req.user.email,
    name: req.user.name,
    csrfToken,
  });
}

/**
 * POST /api/auth/logout
 * Revokes the server-side session via tokenVersion increment and clears the HttpOnly cookie.
 */
export async function logout(req: AuthRequest, res: Response): Promise<void> {
  try {
    const cookies = parseCookies(req.headers.cookie);
    const cookieToken = cookies[SESSION_COOKIE_NAME];

    if (cookieToken) {
      const csrfHeader = req.headers['x-csrf-token'];
      const headerVal = Array.isArray(csrfHeader) ? csrfHeader[0] : csrfHeader;

      // Verify JWT before enforcing CSRF so expired/invalid cookies can still be cleared cleanly
      let decoded: JwtPayload | null = null;
      try {
        decoded = jwt.verify(cookieToken, getJwtSecret()) as JwtPayload;
      } catch {
        decoded = null;
      }

      if (decoded) {
        if (!verifyCsrfToken(cookieToken, headerVal)) {
          res.status(403).json({ message: 'Invalid or missing CSRF token.' });
          return;
        }
        if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(decoded.id)) {
          await Admin.findByIdAndUpdate(decoded.id, { $inc: { tokenVersion: 1 } });
        }
      }
    } else if (req.headers.authorization?.startsWith('Bearer ')) {
      const bearer = req.headers.authorization.slice(7).trim();
      try {
        const decoded = jwt.verify(bearer, getJwtSecret()) as JwtPayload;
        if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(decoded.id)) {
          await Admin.findByIdAndUpdate(decoded.id, { $inc: { tokenVersion: 1 } });
        }
      } catch {
        /* ignore invalid bearer token on logout */
      }
    }

    clearSessionCookie(res);
    res.status(200).json({ message: 'Signed out successfully.' });
  } catch (err) {
    console.error('Logout error:', err instanceof Error ? err.message : 'Unknown error');
    clearSessionCookie(res);
    res.status(500).json({ message: 'Server error during logout' });
  }
}
