import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest, JwtPayload } from '../utils/tokenPayload';

function getJwtSecret(): string {
  return process.env.JWT_SECRET || 'trs-secret-key-2026-default-key';
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  const auth  = req.headers.authorization || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    if (process.env.ALLOW_DEV_AUTH_BYPASS === 'true' && process.env.NODE_ENV === 'development') {
      req.user = { id: 'admin-dev', email: 'admin@trs.org', name: 'TRS Admin', role: 'admin' };
      next();
      return;
    }
    res.status(401).json({ message: 'Missing Authorization Bearer token' });
    return;
  }

  try {
    req.user = jwt.verify(match[1], getJwtSecret()) as JwtPayload;
    next();
  } catch {
    if (process.env.ALLOW_DEV_AUTH_BYPASS === 'true' && process.env.NODE_ENV === 'development') {
      req.user = { id: 'admin-dev', email: 'admin@trs.org', name: 'TRS Admin', role: 'admin' };
      next();
      return;
    }
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}

export function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction): void {
  const auth  = req.headers.authorization || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (match) {
    try { req.user = jwt.verify(match[1], getJwtSecret()) as JwtPayload; }
    catch { /* ignore */ }
  }
  next();
}
