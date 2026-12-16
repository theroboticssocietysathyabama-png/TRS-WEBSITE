import crypto from 'crypto';
import { Response } from 'express';
import { getJwtSecret } from './envConfig';

export const SESSION_COOKIE_NAME = 'trs_session';
export const SESSION_MAX_AGE_SECONDS = 8 * 60 * 60; // 8 hours (matches JWT exp)

/**
 * Parse a raw HTTP Cookie header into a null-prototype key/value map.
 */
export function parseCookies(cookieHeader?: string): Record<string, string> {
  const out: Record<string, string> = Object.create(null);
  if (typeof cookieHeader !== 'string' || !cookieHeader) return out;

  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const eqIdx = pair.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = pair.slice(0, eqIdx).trim();
    if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    let val = pair.slice(eqIdx + 1).trim();
    if (val.startsWith('"') && val.endsWith('"') && val.length >= 2) {
      val = val.slice(1, -1);
    }
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

/**
 * Derive a stateless, cryptographically bound CSRF token tied to the exact HttpOnly session JWT.
 * Cannot be forged without the server's JWT_SECRET + exact session cookie value.
 */
export function deriveCsrfToken(sessionToken: string): string {
  return crypto
    .createHmac('sha256', getJwtSecret())
    .update(`trs-csrf:${sessionToken}`)
    .digest('hex');
}

/**
 * Constant-time verification of X-CSRF-Token against the active HttpOnly session token.
 */
export function verifyCsrfToken(sessionToken: string, candidate?: unknown): boolean {
  if (typeof sessionToken !== 'string' || !sessionToken || typeof candidate !== 'string' || !candidate) {
    return false;
  }
  const expected = deriveCsrfToken(sessionToken);
  const expectedBuf = Buffer.from(expected, 'utf8');
  const candidateBuf = Buffer.from(candidate.trim(), 'utf8');
  if (expectedBuf.length !== candidateBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, candidateBuf);
}

function buildSessionCookieString(value: string, maxAgeSeconds: number): string {
  const isProd = process.env.NODE_ENV === 'production';
  const useCrossSiteCookie = isProd && process.env.COOKIE_SAMESITE?.trim().toLowerCase() === 'none';
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    `Max-Age=${maxAgeSeconds}`,
    // Same-origin '/api' routing (Vercel rewrites in prod, Vite proxy in dev) allows SameSite=Lax
    // everywhere so strict browsers (Safari ITP, Brave, Incognito) accept first-party session cookies.
    useCrossSiteCookie ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (isProd) {
    parts.push('Secure');
  }
  if (maxAgeSeconds <= 0) {
    parts.push('Expires=Thu, 01 Jan 1970 00:00:00 GMT');
  }
  return parts.join('; ');
}

export function setSessionCookie(res: Response, sessionToken: string): void {
  res.append('Set-Cookie', buildSessionCookieString(sessionToken, SESSION_MAX_AGE_SECONDS));
}

export function clearSessionCookie(res: Response): void {
  res.append('Set-Cookie', buildSessionCookieString('', 0));
}
