import crypto from 'crypto';

const EPHEMERAL_DEV_JWT_SECRET = crypto.randomBytes(32).toString('hex');
const EPHEMERAL_DEV_PASSWORD_SALT = crypto.randomBytes(16).toString('hex');
const KNOWN_WEAK_SECRETS = new Set([
  'trs-secret-key-2026-default-key',
  'your_super_secret_64_char_hex_string',
  'your_super_secret_16_char_hex_string',
  'changeme',
  'secret',
]);

/**
 * Return the JWT signing/verification secret from environment configuration.
 * In production, a strong non-default secret is strictly required.
 * In non-production, falls back to a per-process ephemeral secret if unset.
 */
export function getJwtSecret(): string {
  const secret = (process.env.JWT_SECRET || '').trim();
  const isProd = process.env.NODE_ENV === 'production';

  if (secret) {
    if (isProd && (secret.length < 32 || KNOWN_WEAK_SECRETS.has(secret))) {
      throw new Error('Insecure JWT_SECRET configured in production environment.');
    }
    return secret;
  }

  if (isProd) {
    throw new Error('JWT_SECRET environment variable must be set in production.');
  }

  return EPHEMERAL_DEV_JWT_SECRET;
}

/**
 * Return the password hashing salt from environment configuration.
 * In production, a strong non-default salt is strictly required.
 */
export function getPasswordSalt(): string {
  const salt = (process.env.PASSWORD_SALT || '').trim();
  const isProd = process.env.NODE_ENV === 'production';

  if (salt) {
    if (isProd && (salt.length < 16 || KNOWN_WEAK_SECRETS.has(salt))) {
      throw new Error('Insecure PASSWORD_SALT configured in production environment.');
    }
    return salt;
  }

  if (isProd) {
    throw new Error('PASSWORD_SALT environment variable must be set in production.');
  }

  return EPHEMERAL_DEV_PASSWORD_SALT;
}

/**
 * Validate critical environment variables at server startup so misconfigured
 * production deployments fail fast rather than running with weak/missing secrets.
 * Never logs actual secret values.
 */
export function validateStartupEnv(): void {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) return;

  if (!process.env.MONGO_URI || !process.env.MONGO_URI.trim()) {
    throw new Error('MONGO_URI environment variable must be set in production.');
  }
  // Triggers strict length & weak-secret checks for JWT_SECRET and PASSWORD_SALT
  getJwtSecret();
  getPasswordSalt();
}

/**
 * Return detailed error string only outside production so internal DB/stack
 * strings are never leaked to clients in production.
 */
export function safeDevDetail(err: unknown): string | undefined {
  if (process.env.NODE_ENV === 'production') return undefined;
  return err instanceof Error ? err.message : String(err);
}
