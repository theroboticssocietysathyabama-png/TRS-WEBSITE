import { Response } from 'express';
import mongoose from 'mongoose';
import Admin from '../models/Admin';
import { generateToken } from '../middleware/generateToken';
import { buildPayload, AuthRequest } from '../utils/tokenPayload';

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

    if (!name || !email) {
      res.status(400).json({ message: 'Name and email are required.' });
      return;
    }

    const newEmail = email.toLowerCase().trim();
    const newName = name.trim();

    // Check if email is already taken by another active admin
    const existing = await Admin.findOne({
      email: newEmail,
      _id: { $ne: new mongoose.Types.ObjectId(userId) }
    });

    if (existing) {
      res.status(400).json({ message: 'Email address is already in use.' });
      return;
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(
      userId,
      { name: newName, email: newEmail },
      { returnDocument: 'after' }
    );

    if (!updatedAdmin) {
      res.status(404).json({ message: 'Admin not found.' });
      return;
    }

    /* Re-generate JWT payload and sign new token */
    const payload = buildPayload(String(updatedAdmin._id), updatedAdmin.email, updatedAdmin.name, 'admin');
    const token = generateToken(payload);

    res.status(200).json({
      message: 'Profile updated successfully',
      token,
      role: 'admin',
      email: updatedAdmin.email,
      name: updatedAdmin.name,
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

    if (!currentPassword || !newPassword) {
      res.status(400).json({ message: 'Current password and new password are required.' });
      return;
    }

    if (newPassword.length < 8 || !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(newPassword)) {
      res.status(400).json({ message: 'New password must be at least 8 characters long and include uppercase, lowercase, and a number.' });
      return;
    }

    const admin = await Admin.findById(userId);
    if (!admin) {
      res.status(404).json({ message: 'Admin not found.' });
      return;
    }

    // Verify current password
    if (!admin.comparePassword(currentPassword)) {
      res.status(400).json({ message: 'Invalid current password.' });
      return;
    }

    // Hash and save new password
    const newHash = (Admin as any).hashPassword(newPassword);
    admin.passwordHash = newHash;
    await admin.save();

    res.status(200).json({ message: 'Password updated successfully.' });
  } catch (err) {
    console.error('Change password error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}
