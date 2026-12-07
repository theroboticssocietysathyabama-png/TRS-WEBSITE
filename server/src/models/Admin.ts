import mongoose, { Schema, Document } from 'mongoose';
import crypto from 'crypto';
import { getPasswordSalt } from '../utils/envConfig';

export interface IAdmin extends Document {
  name: string;
  email: string;
  passwordHash: string;
  isActive: boolean;
  lastLogin?: Date;
  comparePassword(plain: string): boolean;
}

const AdminSchema = new Schema<IAdmin>(
  {
    name:         { type: String, required: true, trim: true },
    email:        { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    isActive:     { type: Boolean, default: true },
    lastLogin:    { type: Date },
  },
  { timestamps: true }
);

function hashPassword(plain: string): string {
  const salt = getPasswordSalt();
  return crypto.createHmac('sha256', salt).update(plain).digest('hex');
}

/* Compare incoming plain password against stored hash in constant time */
AdminSchema.methods.comparePassword = function (plain: string): boolean {
  const expectedHex = hashPassword(plain);
  if (typeof this.passwordHash !== 'string' || this.passwordHash.length !== expectedHex.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(this.passwordHash, 'utf8'), Buffer.from(expectedHex, 'utf8'));
};

/* Static helper — create hashed password string */
AdminSchema.statics.hashPassword = hashPassword;

export default mongoose.model<IAdmin>('Admin', AdminSchema);
