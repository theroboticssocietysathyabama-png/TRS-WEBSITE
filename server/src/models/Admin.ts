import mongoose, { Schema, Document } from 'mongoose';
import crypto from 'crypto';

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
  const salt = process.env.PASSWORD_SALT;
  if (!salt) {
    throw new Error('PASSWORD_SALT environment variable is not defined');
  }
  return crypto.createHmac('sha256', salt).update(plain).digest('hex');
}

/* Compare incoming plain password against stored hash */
AdminSchema.methods.comparePassword = function (plain: string): boolean {
  return this.passwordHash === hashPassword(plain);
};

/* Static helper — create hashed password string */
AdminSchema.statics.hashPassword = hashPassword;

export default mongoose.model<IAdmin>('Admin', AdminSchema);
