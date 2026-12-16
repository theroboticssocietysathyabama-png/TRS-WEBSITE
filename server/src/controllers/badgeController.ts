import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Badge from '../models/Badge';
import Member from '../models/Member';
import { safeDevDetail } from '../utils/envConfig';

const BADGE_LABELS: Record<string, string> = {
  'future-builder': 'Future Builder',
  'event-architect': 'Event Architect',
  'innovation-builder': 'Innovation Builder',
  'top-performer': 'Top Performer',
  'hall-of-innovators': 'Hall of Innovators',
};

// GET /api/badges - Get all assigned badges
export const getBadges = async (_req: Request, res: Response): Promise<void> => {
  try {
    const badges = await Badge.find().sort({ assignedAt: -1 }).lean();
    const sanitized = badges.map(b => {
      const mappedLabel =
        typeof b.badgeType === 'string' && Object.prototype.hasOwnProperty.call(BADGE_LABELS, b.badgeType)
          ? BADGE_LABELS[b.badgeType]
          : undefined;
      return {
        ...b,
        badgeLabel: (mappedLabel || b.badgeLabel || b.badgeType)
          .replace(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|★|⭐/gu, '')
          .trim(),
      };
    });
    res.json(sanitized);
  } catch (error) {
    console.error('getBadges error:', error);
    res.status(500).json({ message: 'Failed to fetch badges', error: safeDevDetail(error) });
  }
};

// POST /api/badges/assign - Assign badge to a member
export const assignBadge = async (req: Request, res: Response): Promise<void> => {
  try {
    const { memberId, memberName, badgeType } = req.body;

    if (typeof badgeType !== 'string' || !Object.prototype.hasOwnProperty.call(BADGE_LABELS, badgeType)) {
      res.status(400).json({ message: 'Invalid badge type.' });
      return;
    }

    let resolvedName = typeof memberName === 'string' ? memberName.trim() : '';
    const validMemberId =
      typeof memberId === 'string' && mongoose.Types.ObjectId.isValid(memberId) ? memberId : undefined;

    if (validMemberId) {
      const member = await Member.findById(validMemberId).select('name').lean();
      if (member) {
        resolvedName = member.name;
      }
    }

    if (!resolvedName) {
      res.status(400).json({ message: 'Member name or valid memberId is required.' });
      return;
    }

    const badge = new Badge({
      memberId: validMemberId,
      memberName: resolvedName,
      badgeType,
      badgeLabel: BADGE_LABELS[badgeType],
      assignedAt: new Date(),
    });

    await badge.save();
    res.status(201).json(badge);
  } catch (error) {
    console.error('assignBadge error:', error);
    res.status(500).json({ message: 'Failed to assign badge', error: safeDevDetail(error) });
  }
};

// DELETE /api/badges/:id - Delete a specific badge assignment
export const deleteBadge = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid badge ID.' });
      return;
    }
    const deleted = await Badge.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Badge assignment not found.' });
      return;
    }
    res.json({ message: 'Badge assignment removed successfully.', id });
  } catch (error) {
    console.error('deleteBadge error:', error);
    res.status(500).json({ message: 'Failed to delete badge', error: safeDevDetail(error) });
  }
};

// DELETE /api/badges - Clear all badges
export const clearAllBadges = async (_req: Request, res: Response): Promise<void> => {
  try {
    await Badge.deleteMany({});
    res.json({ message: 'All badges cleared successfully.' });
  } catch (error) {
    console.error('clearAllBadges error:', error);
    res.status(500).json({ message: 'Failed to clear badges', error: safeDevDetail(error) });
  }
};
