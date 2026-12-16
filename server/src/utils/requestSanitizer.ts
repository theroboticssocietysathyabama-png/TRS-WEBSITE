import { Request, Response, NextFunction } from 'express';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_INSPECTION_DEPTH = 20;

/**
 * Recursively inspect values for MongoDB operator keys ($-prefix or [$ notation),
 * prototype-pollution keys, or excessive nesting depth (fails closed above MAX_INSPECTION_DEPTH).
 */
export function containsUnsafeObjectKeys(value: unknown, depth = 0): boolean {
  if (value === null || value === undefined || typeof value !== 'object') return false;
  if (depth > MAX_INSPECTION_DEPTH) return true;
  if (Array.isArray(value)) {
    return value.some((item) => containsUnsafeObjectKeys(item, depth + 1));
  }
  const obj = value as Record<string, unknown>;
  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('[$') || FORBIDDEN_KEYS.has(key)) {
      return true;
    }
    if (containsUnsafeObjectKeys(obj[key], depth + 1)) {
      return true;
    }
  }
  return false;
}

/**
 * Reject unexpected object-like values produced by Multer/append-field bracket notation
 * (for example `email[$ne]=x` or `field[nested]=val`). Only scalar strings (and optional
 * explicitly allowlisted string arrays) are permitted on multipart/form-data bodies.
 */
export function hasUnexpectedMultipartObjects(
  body: unknown,
  allowedStringArrayFields: Set<string> = new Set()
): boolean {
  if (body === null || body === undefined) return false;
  if (typeof body !== 'object' || Array.isArray(body)) return true;

  const record = body as Record<string, unknown>;
  for (const [key, val] of Object.entries(record)) {
    if (val === undefined || val === null || typeof val === 'string') {
      continue;
    }
    if (Array.isArray(val) && allowedStringArrayFields.has(key)) {
      if (val.every((item) => typeof item === 'string')) {
        continue;
      }
      return true;
    }
    return true;
  }
  return false;
}

export interface PayloadValidationOptions {
  allowedStringArrayFields?: string[];
}

/**
 * Express middleware validating req.body and req.query against NoSQL operators / prototype keys
 * and enforcing scalar field integrity after Multer parses multipart/form-data bodies.
 */
export function rejectUnsafePayload(options: PayloadValidationOptions = {}) {
  const allowedArrays = new Set(options.allowedStringArrayFields ?? []);
  return (req: Request, res: Response, next: NextFunction): void => {
    if (req.body === undefined || req.body === null) {
      req.body = {};
    }
    if (containsUnsafeObjectKeys(req.body) || containsUnsafeObjectKeys(req.query)) {
      res.status(400).json({ message: 'Invalid request payload: disallowed operator or property key.' });
      return;
    }
    const contentType = String(req.headers['content-type'] || '').toLowerCase();
    const isMultipart = Boolean(req.is('multipart/form-data')) || contentType.includes('multipart/form-data');
    if (isMultipart && hasUnexpectedMultipartObjects(req.body, allowedArrays)) {
      res.status(400).json({ message: 'Invalid multipart form field: unexpected object value.' });
      return;
    }
    next();
  };
}
