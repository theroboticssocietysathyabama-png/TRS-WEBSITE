import { Request } from 'express';

/* ── JWT payload shape ───────────────────────────────── */
export interface JwtPayload {
  id:    string;
  role:  'admin' | 'user';
  email: string;
  name:  string;
  iat?:  number;
  exp?:  number;
}

/* ── Express request with attached user ─────────────── */
export interface AuthRequest extends Request {
  user?: JwtPayload;
}

/* ── Build a JWT payload object from raw fields ─────── */
export function buildPayload(
  id:    string,
  email: string,
  name:  string,
  role:  'admin' | 'user'
): JwtPayload {
  return { id, email, name, role };
}
