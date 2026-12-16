import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import Event from '../models/Event';
import Member from '../models/Member';
import { requireAuth } from '../middleware/requireAuth';
import { isSafeImageOrDataUrl } from '../utils/fileSignatures';

const router = Router();

router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const items = await Event.find({}).sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching events' });
  }
});

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid event ID' });
      return;
    }
    const item = await Event.findById(id).lean();
    if (!item) {
      res.status(404).json({ message: 'Event not found' });
      return;
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching event' });
  }
});

function sanitizeHttpUrl(val: unknown): string | null {
  if (val === undefined || val === null) return '';
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  if (!trimmed) return '';
  return /^https?:\/\/.+$/i.test(trimmed) ? trimmed : null;
}

function isSafePhotoRef(val: unknown): boolean {
  return isSafeImageOrDataUrl(val, 5 * 1024 * 1024);
}

interface SanitizedCoordinator {
  memberId?: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photo: string;
  division: string;
  team: string;
}

function extractCoordinatorMemberId(rawMemberId: unknown): { valid: boolean; memberId?: string } {
  if (rawMemberId === undefined || rawMemberId === null || rawMemberId === '') {
    return { valid: true };
  }
  let candidate: unknown = rawMemberId;
  if (typeof rawMemberId === 'object' && !Array.isArray(rawMemberId) && '_id' in rawMemberId) {
    candidate = (rawMemberId as { _id?: unknown })._id;
  }
  if (candidate instanceof mongoose.Types.ObjectId) {
    return { valid: true, memberId: candidate.toString() };
  }
  if (typeof candidate !== 'string') {
    return { valid: false };
  }
  const trimmed = candidate.trim();
  if (!trimmed) return { valid: true };
  if (!mongoose.Types.ObjectId.isValid(trimmed)) {
    return { valid: false };
  }
  return { valid: true, memberId: trimmed };
}

function asOptionalTrimmedString(val: unknown): string | null {
  if (val === undefined || val === null) return '';
  if (typeof val !== 'string') return null;
  return val.trim();
}

function sanitizeCoordinators(raw: unknown): { error?: string; coordinators?: SanitizedCoordinator[] } {
  if (raw === undefined) return { coordinators: [] };
  if (!Array.isArray(raw)) return { error: 'Invalid coordinators payload' };

  const out: SanitizedCoordinator[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return { error: 'Invalid coordinators payload' };
    }
    const c = item as Record<string, unknown>;
    const memberRef = extractCoordinatorMemberId(c.memberId);
    if (!memberRef.valid) {
      return { error: 'Invalid coordinator memberId' };
    }
    if (!isSafePhotoRef(c.photo)) {
      return { error: 'Invalid coordinator photo URL' };
    }

    const name = asOptionalTrimmedString(c.name);
    const role = asOptionalTrimmedString(c.role);
    const phone = asOptionalTrimmedString(c.phone);
    const email = asOptionalTrimmedString(c.email);
    const photo = asOptionalTrimmedString(c.photo);
    const division = asOptionalTrimmedString(c.division);
    const team = asOptionalTrimmedString(c.team);

    if (
      name === null ||
      role === null ||
      phone === null ||
      email === null ||
      photo === null ||
      division === null ||
      team === null
    ) {
      return { error: 'Coordinator fields must be strings' };
    }

    out.push({
      ...(memberRef.memberId ? { memberId: memberRef.memberId } : {}),
      name,
      role,
      phone,
      email,
      photo,
      division,
      team,
    });
  }
  return { coordinators: out };
}

async function resolveAndValidateCoordinators(
  coordinators: SanitizedCoordinator[]
): Promise<{ status?: number; error?: string; coordinators?: SanitizedCoordinator[] }> {
  const memberIds = Array.from(
    new Set(coordinators.map(c => c.memberId).filter((id): id is string => Boolean(id)))
  );
  if (memberIds.length === 0) {
    return { coordinators };
  }

  if (mongoose.connection.readyState !== 1) {
    return { status: 503, error: 'Database unavailable to validate coordinator members' };
  }

  const members = await Member.find({ _id: { $in: memberIds }, isActive: true })
    .select('_id name role photo division team')
    .lean();
  const memberMap = new Map(members.map(m => [String(m._id), m]));

  const hydrated: SanitizedCoordinator[] = [];
  for (const c of coordinators) {
    if (!c.memberId) {
      hydrated.push(c);
      continue;
    }
    const member = memberMap.get(c.memberId);
    if (!member) {
      return { status: 400, error: `Referenced coordinator member does not exist or is inactive: ${c.memberId}` };
    }
    hydrated.push({
      memberId: String(member._id),
      name: c.name || member.name || '',
      role: c.role || member.role || '',
      phone: c.phone,
      email: c.email,
      photo: c.photo || member.photo || '',
      division: c.division || member.division || member.team || '',
      team: c.team || member.team || member.division || '',
    });
  }

  return { coordinators: hydrated };
}

router.post('/', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, type, category, date, time, venue, description, desc, regLink, regClosed, coordinators } = req.body;
    if (typeof title !== 'string' || !title.trim()) {
      res.status(400).json({ message: 'Event title is required' });
      return;
    }
    const safeRegLink = sanitizeHttpUrl(regLink);
    if (safeRegLink === null) {
      res.status(400).json({ message: 'Registration link must start with http:// or https://' });
      return;
    }
    const sanitized = sanitizeCoordinators(coordinators);
    if (sanitized.error || !sanitized.coordinators) {
      res.status(400).json({ message: sanitized.error || 'Invalid coordinators payload' });
      return;
    }
    const resolved = await resolveAndValidateCoordinators(sanitized.coordinators);
    if (resolved.error || !resolved.coordinators) {
      res.status(resolved.status || 400).json({ message: resolved.error || 'Invalid coordinators payload' });
      return;
    }
    const finalDesc = description !== undefined ? description : desc;
    const item = await Event.create({
      title: title.trim(),
      type: typeof type === 'string' ? type.trim() : '',
      category: typeof category === 'string' ? category.trim() : '',
      date: typeof date === 'string' ? date.trim() : '',
      time: typeof time === 'string' ? time.trim() : '',
      venue: typeof venue === 'string' ? venue.trim() : '',
      description: typeof finalDesc === 'string' ? finalDesc : '',
      regLink: safeRegLink,
      regClosed: Boolean(regClosed),
      coordinators: resolved.coordinators
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error creating event' });
  }
});

router.put('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid event ID' });
      return;
    }
    const { title, type, category, date, time, venue, description, desc, regLink, regClosed, coordinators } = req.body;
    
    // Only set fields that are provided
    const updates: Record<string, any> = {};
    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        res.status(400).json({ message: 'Event title cannot be empty' });
        return;
      }
      updates.title = title.trim();
    }
    if (typeof type === 'string') updates.type = type.trim();
    if (typeof category === 'string') updates.category = category.trim();
    if (typeof date === 'string') updates.date = date.trim();
    if (typeof time === 'string') updates.time = time.trim();
    if (typeof venue === 'string') updates.venue = venue.trim();
    if (typeof description === 'string') updates.description = description;
    else if (typeof desc === 'string') updates.description = desc;
    if (regLink !== undefined) {
      const safeRegLink = sanitizeHttpUrl(regLink);
      if (safeRegLink === null) {
        res.status(400).json({ message: 'Registration link must start with http:// or https://' });
        return;
      }
      updates.regLink = safeRegLink;
    }
    if (regClosed !== undefined) updates.regClosed = Boolean(regClosed);
    if (coordinators !== undefined) {
      const sanitized = sanitizeCoordinators(coordinators);
      if (sanitized.error || !sanitized.coordinators) {
        res.status(400).json({ message: sanitized.error || 'Invalid coordinators payload' });
        return;
      }
      const resolved = await resolveAndValidateCoordinators(sanitized.coordinators);
      if (resolved.error || !resolved.coordinators) {
        res.status(resolved.status || 400).json({ message: resolved.error || 'Invalid coordinators payload' });
        return;
      }
      updates.coordinators = resolved.coordinators;
    }

    const updated = await Event.findByIdAndUpdate(id, { $set: updates }, { returnDocument: 'after', runValidators: true });
    if (!updated) { res.status(404).json({ message: 'not found' }); return; }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error updating event' });
  }
});

router.delete('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid event ID' });
      return;
    }
    const deleted = await Event.findByIdAndDelete(id);
    if (!deleted) { res.status(404).json({ message: 'not found' }); return; }
    res.json({ message: 'deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error deleting event' });
  }
});

export default router;
