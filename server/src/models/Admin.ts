import mongoose, { Schema, Document } from 'mongoose';
import crypto from 'crypto';
import { getPasswordSalt } from '../utils/envConfig';

export type AdminRole = 'superadmin' | 'admin' | 'editor' | 'viewer';

export interface IAdmin extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: AdminRole;
  isActive: boolean;
  tokenVersion: number;
  lastLogin?: Date;
  comparePassword(plain: string): boolean;
}

const AdminSchema = new Schema<IAdmin>(
  {
    name:         { type: String, required: true, trim: true },
    email:        { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    role:         { type: String, enum: ['superadmin', 'admin', 'editor', 'viewer'], default: 'admin', required: true },
    isActive:     { type: Boolean, default: true },
    tokenVersion: { type: Number, default: 0 },
    lastLogin:    { type: Date },
  },
  { timestamps: true }
);

function hashPassword(plain: string): string {
  const saltHex = crypto.randomBytes(16).toString('hex');
  const derivedHex = crypto.scryptSync(plain, saltHex, 64).toString('hex');
  return `scrypt$${saltHex}$${derivedHex}`;
}

function legacyHmacPassword(plain: string): string {
  const salt = getPasswordSalt();
  return crypto.createHmac('sha256', salt).update(plain).digest('hex');
}

/* Compare incoming plain password against stored hash in constant time (supports scrypt + legacy HMAC) */
AdminSchema.methods.comparePassword = function (plain: string): boolean {
  if (typeof plain !== 'string' || typeof this.passwordHash !== 'string' || !this.passwordHash) {
    return false;
  }

  if (this.passwordHash.startsWith('scrypt$')) {
    const parts = this.passwordHash.split('$');
    if (parts.length !== 3 || !parts[1] || !parts[2]) return false;
    const expectedBuf = Buffer.from(parts[2], 'hex');
    if (expectedBuf.length === 0) return false;
    const actualBuf = crypto.scryptSync(plain, parts[1], expectedBuf.length);
    if (actualBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(actualBuf, expectedBuf);
  }

  // Backward compatibility for existing HMAC-SHA256 hashes in MongoDB
  const expectedHex = legacyHmacPassword(plain);
  const storedBuf = Buffer.from(this.passwordHash, 'utf8');
  const expectedBuf = Buffer.from(expectedHex, 'utf8');
  if (storedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(storedBuf, expectedBuf);
};

/* Static helper — create hashed password string */
AdminSchema.statics.hashPassword = hashPassword;

export default mongoose.model<IAdmin>('Admin', AdminSchema);
