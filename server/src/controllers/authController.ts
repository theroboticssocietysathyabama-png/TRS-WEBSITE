import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Admin from '../models/Admin';
import { generateToken } from '../middleware/generateToken';
import { buildPayload } from '../utils/tokenPayload';

/**
 * POST /api/v1/auth/login
 * Body: { email, password }
 */
export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body as { email?: string; password?: string };

    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required.' });
      return;
    }

    const loginEmail = email.toLowerCase().trim();

    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({ message: 'Database is not connected. Please check MongoDB connection and try again.' });
      return;
    }

    /* ── 1. Look up admin in MongoDB ── */
    const admin = await Admin.findOne({ email: loginEmail, isActive: true });

    if (!admin) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    if (!admin.comparePassword(password)) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    /* ── 2. Update last login timestamp ── */
    await Admin.findByIdAndUpdate(admin._id, { lastLogin: new Date() });

    /* ── 3. Build JWT payload and sign token ── */
    const payload = buildPayload(String(admin._id), admin.email, admin.name, 'admin');
    const token = generateToken(payload);

    res.status(200).json({
      message: 'Login successful',
      token,
      role: 'admin',
      email: admin.email,
      name: admin.name,
    });

  } catch (err) {
    console.error('Login error:', err);
    if ((err as Error).message.includes('buffering timed out')) {
      res.status(503).json({ message: 'Database request timed out. Please check MongoDB connection.' });
      return;
    }
    res.status(500).json({ message: 'Server error during login' });
  }
}


