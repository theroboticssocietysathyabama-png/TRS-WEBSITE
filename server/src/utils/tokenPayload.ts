import { Request } from 'express';

export type UserRole = 'superadmin' | 'admin' | 'editor' | 'viewer' | 'user';

/* ── JWT payload shape ───────────────────────────────── */
export interface JwtPayload {
  id:    string;
  role:  UserRole;
  email: string;
  name:  string;
  tv?:   number;
  iat?:  number;
  exp?:  number;
}

/* ── Express request with attached user ─────────────── */
export interface AuthRequest extends Request {
  user?: JwtPayload;
  sessionToken?: string;
  authSource?: 'cookie' | 'bearer';
}

/* ── Build a JWT payload object from raw fields ─────── */
export function buildPayload(
  id:           string,
  email:        string,
  name:         string,
  role:         UserRole,
  tokenVersion: number = 0
): JwtPayload {
  return { id, email, name, role, tv: tokenVersion };
}
