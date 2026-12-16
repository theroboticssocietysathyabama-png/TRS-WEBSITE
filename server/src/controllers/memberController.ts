import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Member from '../models/Member';
import Badge from '../models/Badge';
import { OFFICIAL_TEAMS, normalizeTeam, tryNormalizeTeam, isValidTeam } from '../constants/teams';
import { safeDevDetail } from '../utils/envConfig';
import { isSafeImageOrDataUrl } from '../utils/fileSignatures';

/* ── GET /api/members ─────────────────────────────────
   Public — returns all active members                 */
export async function getMembers(_req: Request, res: Response): Promise<void> {
  try {
    const members = await Member.find({ isActive: true })
      .select('-__v')
      .sort({ createdAt: -1 })
      .lean();
    
    // Ensure all returned members have both division and team populated
    const normalizedMembers = members.map(m => {
      const canonical = normalizeTeam(m.division || m.team);
      return {
        ...m,
        division: canonical,
        team: canonical,
      };
    });

    res.json(normalizedMembers);
  } catch (err) {
    console.error('getMembers error:', err);
    res.status(500).json({ message: 'Server error', error: safeDevDetail(err) });
  }
}

/* ── GET /api/members/:id ─────────────────────────────
   Public — single member by ID                        */
export async function getMemberById(req: Request, res: Response): Promise<void> {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid member ID format.' });
      return;
    }
    const member = await Member.findOne({ _id: id, isActive: true }).select('-__v').lean();
    if (!member) { res.status(404).json({ message: 'Member not found' }); return; }
    
    const canonical = normalizeTeam(member.division || member.team);
    res.json({
      ...member,
      division: canonical,
      team: canonical,
    });
  } catch (err) {
    console.error('getMemberById error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

function isValidGitHubUrl(val?: string): boolean {
  if (!val || !val.trim()) return true;
  const str = val.trim();
  try {
    const withProto = /^https?:\/\//i.test(str) ? str : `https://${str}`;
    const parsed = new URL(withProto);
    const host = parsed.hostname.toLowerCase();
    if (host !== 'github.com' && host !== 'www.github.com') return false;
    const pathname = parsed.pathname.replace(/^\/+|\/+$/g, '');
    return pathname.length > 0 && /^[a-zA-Z0-9_.-]+(\/[a-zA-Z0-9_.-]+)*$/.test(pathname);
  } catch {
    return false;
  }
}

function normalizeSocialUrl(val?: string): string {
  if (typeof val !== 'string' || !val.trim()) return '';
  const str = val.trim();
  if (/^https?:\/\//i.test(str)) return str;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(str)) return ''; // reject javascript:, data:, etc.
  return `https://${str}`;
}

/* ── POST /api/members ────────────────────────────────
   Admin — create a new member                         */
export async function createMember(req: Request, res: Response): Promise<void> {
  try {
    const { name, dept, year, division, team, skills, photo, role, linkedin, instagram, github } = req.body as {
      name: string; dept: string; year: string; division?: string; team?: string;
      skills?: string[]; photo?: string; role?: string;
      linkedin?: string; instagram?: string; github?: string;
    };

    if (typeof name !== 'string' || !name.trim()) {
      res.status(400).json({ message: 'Full Name is required' });
      return;
    }
    if (typeof dept !== 'string' || !dept.trim()) {
      res.status(400).json({ message: 'Department is required' });
      return;
    }

    const rawTeam = typeof division === 'string' && division.trim()
      ? division.trim()
      : typeof team === 'string'
      ? team.trim()
      : '';
    if (!rawTeam) {
      res.status(400).json({ message: 'Team selection is required' });
      return;
    }

    const canonicalTeam = tryNormalizeTeam(rawTeam);
    if (!canonicalTeam || !isValidTeam(canonicalTeam)) {
      res.status(400).json({ message: `Team must be one of: ${OFFICIAL_TEAMS.join(', ')}` });
      return;
    }

    if (typeof github === 'string' && github.trim() && !isValidGitHubUrl(github)) {
      res.status(400).json({ message: 'GitHub URL is invalid. Please enter a valid GitHub profile URL.' });
      return;
    }
    if (photo !== undefined && !isSafeImageOrDataUrl(photo)) {
      res.status(400).json({ message: 'Invalid member photo. Only safe raster images (JPG, PNG, WEBP, GIF) or valid image URLs are allowed.' });
      return;
    }

    const member = await Member.create({
      name:      name.trim(),
      dept:      dept.trim(),
      year:      typeof year === 'string' ? year.trim() : '',
      division:  canonicalTeam,
      team:      canonicalTeam,
      skills:    Array.isArray(skills) ? skills.filter((s): s is string => typeof s === 'string').map(s => s.trim()).filter(Boolean) : [],
      photo:     typeof photo === 'string' ? photo : '',
      role:      typeof role === 'string' ? role.trim() : '',
      linkedin:  normalizeSocialUrl(linkedin),
      instagram: normalizeSocialUrl(instagram),
      github:    normalizeSocialUrl(github),
    });

    res.status(201).json(member);
  } catch (err) {
    console.error('createMember error:', err);
    res.status(500).json({ message: 'Server error', error: safeDevDetail(err) });
  }
}

/* ── PUT /api/members/:id ─────────────────────────────
   Admin — update an existing member                   */
export async function updateMember(req: Request, res: Response): Promise<void> {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid member ID format.' });
      return;
    }
    const { name, dept, year, division, team, skills, photo, role, isActive, linkedin, instagram, github } = req.body as {
      name?: string; dept?: string; year?: string; division?: string; team?: string;
      skills?: string[]; photo?: string; role?: string;
      isActive?: boolean; linkedin?: string; instagram?: string; github?: string;
    };

    if (github !== undefined && typeof github === 'string' && github.trim() !== '' && !isValidGitHubUrl(github)) {
      res.status(400).json({ message: 'GitHub URL is invalid. Please enter a valid GitHub profile URL.' });
      return;
    }

    const updates: Record<string, unknown> = {};
    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        res.status(400).json({ message: 'Full Name cannot be empty' });
        return;
      }
      updates.name = name.trim();
    }
    if (dept !== undefined) {
      if (typeof dept !== 'string' || !dept.trim()) {
        res.status(400).json({ message: 'Department cannot be empty' });
        return;
      }
      updates.dept = dept.trim();
    }
    if (typeof year === 'string') updates.year = year.trim();
    if (photo !== undefined) {
      if (!isSafeImageOrDataUrl(photo)) {
        res.status(400).json({ message: 'Invalid member photo. Only safe raster images (JPG, PNG, WEBP, GIF) or valid image URLs are allowed.' });
        return;
      }
      if (typeof photo === 'string') updates.photo = photo;
    }
    if (typeof role === 'string') updates.role = role.trim();
    if (linkedin !== undefined) updates.linkedin = normalizeSocialUrl(linkedin);
    if (instagram !== undefined) updates.instagram = normalizeSocialUrl(instagram);
    if (github !== undefined) updates.github = normalizeSocialUrl(github);
    if (typeof isActive === 'boolean') updates.isActive = isActive;
    if (Array.isArray(skills)) {
      updates.skills = skills.filter((s): s is string => typeof s === 'string').map(s => s.trim()).filter(Boolean);
    }

    const rawTeam = division !== undefined ? division : team;
    if (rawTeam !== undefined) {
      if (typeof rawTeam !== 'string' || !rawTeam.trim()) {
        res.status(400).json({ message: 'Team selection cannot be empty' });
        return;
      }
      const canonicalTeam = tryNormalizeTeam(rawTeam);
      if (!canonicalTeam || !isValidTeam(canonicalTeam)) {
        res.status(400).json({ message: `Team must be one of: ${OFFICIAL_TEAMS.join(', ')}` });
        return;
      }
      updates.division = canonicalTeam;
      updates.team     = canonicalTeam;
    }

    const updated = await Member.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { returnDocument: 'after', runValidators: true }
    ).select('-__v');

    if (!updated) { res.status(404).json({ message: 'Member not found' }); return; }
    if (typeof updates.name === 'string' && mongoose.connection.readyState === 1) {
      await Badge.updateMany({ memberId: updated._id }, { $set: { memberName: updated.name } }).catch((syncErr) => {
        console.warn('Badge memberName sync warning (non-fatal):', (syncErr as Error).message);
      });
    }
    res.json(updated);
  } catch (err) {
    console.error('updateMember error:', err);
    res.status(500).json({ message: 'Server error', error: safeDevDetail(err) });
  }
}

/* ── DELETE /api/members/:id ──────────────────────────
   Admin — hard delete                                 */
export async function deleteMember(req: Request, res: Response): Promise<void> {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid member ID format.' });
      return;
    }
    const deleted = await Member.findByIdAndDelete(id);
    if (!deleted) { res.status(404).json({ message: 'Member not found' }); return; }
    if (mongoose.connection.readyState === 1) {
      await Badge.updateMany({ memberId: deleted._id }, { $unset: { memberId: '' } }).catch((unlinkErr) => {
        console.warn('Badge memberId cleanup warning (non-fatal):', (unlinkErr as Error).message);
      });
    }
    res.json({ message: 'Member deleted', id });
  } catch (err) {
    console.error('deleteMember error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

/* ── GET /api/members/division/:division OR /api/members/team/:team ──
   Public — members filtered by division or team                      */
export async function getMembersByDivision(req: Request, res: Response): Promise<void> {
  try {
    const rawVal = req.params.division || req.params.team;
    const rawDivision = typeof rawVal === 'string' ? rawVal : undefined;
    const canonical = tryNormalizeTeam(rawDivision);
    if (!canonical) {
      res.json([]);
      return;
    }
    
    const members = await Member.find({
      $or: [{ division: canonical }, { team: canonical }],
      isActive: true,
    })
      .select('-__v')
      .sort({ createdAt: -1 })
      .lean();
      
    res.json(members);
  } catch (err) {
    console.error('getMembersByDivision error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}


