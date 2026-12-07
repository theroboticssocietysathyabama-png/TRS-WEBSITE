import jwt from 'jsonwebtoken';
import { JwtPayload } from '../utils/tokenPayload';
import { getJwtSecret } from '../utils/envConfig';

/** Sign and return a JWT string */
export function generateToken(payload: JwtPayload): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: '8h' });
}

/** Verify a token and return its payload, or null if invalid */
export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, getJwtSecret()) as JwtPayload;
  } catch {
    return null;
  }
}
