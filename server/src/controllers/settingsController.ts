import { Response } from 'express';
import mongoose from 'mongoose';
import Admin from '../models/Admin';
import { generateToken } from '../middleware/generateToken';
import { buildPayload, AuthRequest, UserRole } from '../utils/tokenPayload';
import { deriveCsrfToken, setSessionCookie } from '../utils/cookies';

/**
 * PUT /api/settings/profile
 * Body: { name, email }
 */
export async function updateProfile(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { name, email } = req.body as { name?: string; email?: string };
    const userId = req.user?.id;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      res.status(401).json({ message: 'Unauthorized. Access token is missing or invalid.' });
      return;
    }

    if (typeof name !== 'string' || typeof email !== 'string') {
      res.status(400).json({ message: 'Name and email are required.' });
      return;
    }

    const newEmail = email.toLowerCase().trim();
    const newName = name.trim();

    if (!newName || !newEmail) {
      res.status(400).json({ message: 'Name and email are required.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      res.status(400).json({ message: 'Please enter a valid email address.' });
      return;
    }

    // Check if email is already taken by another admin
    const existing = await Admin.findOne({
      email: newEmail,
      _id: { $ne: new mongoose.Types.ObjectId(userId) }
    });

    if (existing) {
      res.status(400).json({ message: 'Email address is already in use.' });
      return;
    }

    const updatedAdmin = await Admin.findOneAndUpdate(
      { _id: userId, isActive: true },
      { name: newName, email: newEmail },
      { returnDocument: 'after', runValidators: true }
    );

    if (!updatedAdmin) {
      res.status(404).json({ message: 'Admin not found.' });
      return;
    }

    /* Re-generate JWT payload and rotate HttpOnly session cookie preserving current role & tokenVersion */
    const authoritativeRole: UserRole = updatedAdmin.role || 'admin';
    const payload = buildPayload(
      String(updatedAdmin._id),
      updatedAdmin.email,
      updatedAdmin.name,
      authoritativeRole,
      updatedAdmin.tokenVersion ?? 0
    );
    const token = generateToken(payload);
    const csrfToken = deriveCsrfToken(token);
    setSessionCookie(res, token);

    res.status(200).json({
      message: 'Profile updated successfully',
      role: authoritativeRole,
      email: updatedAdmin.email,
      name: updatedAdmin.name,
      csrfToken,
    });

  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

/**
 * PUT /api/settings/change-password
 * Body: { currentPassword, newPassword }
 */
export async function changePassword(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { currentPassword, newPassword } = req.body as { currentPassword?: string; newPassword?: string };
    const userId = req.user?.id;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      res.status(401).json({ message: 'Unauthorized. Access token is missing or invalid.' });
      return;
    }

    if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || !currentPassword || !newPassword) {
      res.status(400).json({ message: 'Current password and new password are required.' });
      return;
    }

    if (newPassword.length < 8 || !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(newPassword)) {
      res.status(400).json({ message: 'New password must be at least 8 characters long and include uppercase, lowercase, and a number.' });
      return;
    }

    const admin = await Admin.findOne({ _id: userId, isActive: true });
    if (!admin) {
      res.status(404).json({ message: 'Admin not found.' });
      return;
    }

    // Verify current password
    if (!admin.comparePassword(currentPassword)) {
      res.status(400).json({ message: 'Invalid current password.' });
      return;
    }

    // Hash new password and bump tokenVersion so all existing JWT sessions are immediately revoked
    const newHash = (Admin as any).hashPassword(newPassword);
    const nextTokenVersion = (admin.tokenVersion ?? 0) + 1;
    admin.passwordHash = newHash;
    admin.tokenVersion = nextTokenVersion;
    await admin.save();

    // Issue a fresh HttpOnly session cookie & CSRF token for the active session that just changed the password
    const authoritativeRole: UserRole = admin.role || 'admin';
    const payload = buildPayload(
      String(admin._id),
      admin.email,
      admin.name,
      authoritativeRole,
      nextTokenVersion
    );
    const token = generateToken(payload);
    const csrfToken = deriveCsrfToken(token);
    setSessionCookie(res, token);

    res.status(200).json({
      message: 'Password updated successfully. All other sessions have been signed out.',
      role: authoritativeRole,
      email: admin.email,
      name: admin.name,
      csrfToken,
    });
  } catch (err) {
    console.error('Change password error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}
