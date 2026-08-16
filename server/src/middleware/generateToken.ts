import jwt from 'jsonwebtoken';
import { JwtPayload } from '../utils/tokenPayload';

function getSecret(): string {
  return process.env.JWT_SECRET || 'trs-secret-key-2026-default-key';
}

/** Sign and return a JWT string */
export function generateToken(payload: JwtPayload): string {
  return jwt.sign(payload, getSecret(), { expiresIn: '8h' });
}

/** Verify a token and return its payload, or null if invalid */
export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, getSecret()) as JwtPayload;
  } catch {
    return null;
  }
}
