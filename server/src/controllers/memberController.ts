import { Request, Response } from 'express';
import Member from '../models/Member';

/* ── GET /api/members ─────────────────────────────────
   Public — returns all active members                 */
export async function getMembers(_req: Request, res: Response): Promise<void> {
  try {
    const members = await Member.find({ isActive: true })
      .select('-__v')
      .sort({ createdAt: -1 })
      .lean();
    res.json(members);
  } catch (err) {
    console.error('getMembers error:', err);
    console.error('getMembers error stack:', (err as Error).stack);
    res.status(500).json({ message: 'Server error', error: (err as Error).message });
  }
}

/* ── GET /api/members/:id ─────────────────────────────
   Public — single member by ID                        */
export async function getMemberById(req: Request, res: Response): Promise<void> {
  try {
    const member = await Member.findById(req.params.id).select('-__v').lean();
    if (!member) { res.status(404).json({ message: 'Member not found' }); return; }
    res.json(member);
  } catch (err) {
    console.error('getMemberById error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

/* ── POST /api/members ────────────────────────────────
   Admin — create a new member                         */
export async function createMember(req: Request, res: Response): Promise<void> {
  try {
    const { name, dept, year, division, skills, photo, role, linkedin, instagram } = req.body as {
      name: string; dept: string; year: string; division: string;
      skills?: string[]; photo?: string; role?: string;
      linkedin?: string; instagram?: string;
    };

    if (!name?.trim())     { res.status(400).json({ message: 'name is required' });     return; }
    if (!dept?.trim())     { res.status(400).json({ message: 'dept is required' });     return; }
    if (!division?.trim()) { res.status(400).json({ message: 'division is required' }); return; }

    const validDivisions = ['Admin', 'Technical', 'Management', 'Design & Media'];
    let normalizedDivision = division.trim();
    if (normalizedDivision.toLowerCase() === 'design' || normalizedDivision.toLowerCase() === 'media' || normalizedDivision.toLowerCase() === 'design and media') {
      normalizedDivision = 'Design & Media';
    } else if (normalizedDivision.toLowerCase() === 'logistics' || normalizedDivision.toLowerCase() === 'events') {
      normalizedDivision = 'Management';
    } else if (normalizedDivision.toLowerCase() === 'hardware') {
      normalizedDivision = 'Technical';
    }

    if (!validDivisions.includes(normalizedDivision)) {
      res.status(400).json({ message: `division must be one of: ${validDivisions.join(', ')}` });
      return;
    }

    const member = await Member.create({
      name:      name.trim(),
      dept:      dept.trim(),
      year:      year?.trim() ?? '',
      division:  normalizedDivision,
      skills:    Array.isArray(skills) ? skills.map(s => s.trim()).filter(Boolean) : [],
      photo:     photo ?? '',
      role:      role?.trim()      ?? '',
      linkedin:  linkedin?.trim()  ?? '',
      instagram: instagram?.trim() ?? '',
    });

    res.status(201).json(member);
  } catch (err) {
    console.error('createMember error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

/* ── PUT /api/members/:id ─────────────────────────────
   Admin — update an existing member                   */
export async function updateMember(req: Request, res: Response): Promise<void> {
  try {
    const { name, dept, year, division, skills, photo, role, isActive, linkedin, instagram } = req.body as {
      name?: string; dept?: string; year?: string; division?: string;
      skills?: string[]; photo?: string; role?: string;
      isActive?: boolean; linkedin?: string; instagram?: string;
    };

    const validDivisions = ['Admin', 'Technical', 'Management', 'Design & Media'];
    let normalizedDivision = division ? division.trim() : undefined;
    if (normalizedDivision) {
      if (normalizedDivision.toLowerCase() === 'design' || normalizedDivision.toLowerCase() === 'media' || normalizedDivision.toLowerCase() === 'design and media') {
        normalizedDivision = 'Design & Media';
      } else if (normalizedDivision.toLowerCase() === 'logistics' || normalizedDivision.toLowerCase() === 'events') {
        normalizedDivision = 'Management';
      } else if (normalizedDivision.toLowerCase() === 'hardware') {
        normalizedDivision = 'Technical';
      }

      if (!validDivisions.includes(normalizedDivision)) {
        res.status(400).json({ message: `division must be one of: ${validDivisions.join(', ')}` });
        return;
      }
    }

    const updates: Record<string, unknown> = {};
    if (name     !== undefined) updates.name      = name.trim();
    if (dept     !== undefined) updates.dept      = dept.trim();
    if (year     !== undefined) updates.year      = year.trim();
    if (normalizedDivision !== undefined) updates.division  = normalizedDivision;
    if (photo    !== undefined) updates.photo     = photo;
    if (role     !== undefined) updates.role      = role.trim();
    if (linkedin !== undefined) updates.linkedin  = linkedin.trim();
    if (instagram!== undefined) updates.instagram = instagram.trim();
    if (isActive !== undefined) updates.isActive  = isActive;
    if (Array.isArray(skills))  updates.skills    = skills.map(s => s.trim()).filter(Boolean);

    const updated = await Member.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { returnDocument: 'after', runValidators: true }
    ).select('-__v');

    if (!updated) { res.status(404).json({ message: 'Member not found' }); return; }
    res.json(updated);
  } catch (err) {
    console.error('updateMember error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

/* ── DELETE /api/members/:id ──────────────────────────
   Admin — hard delete                                 */
export async function deleteMember(req: Request, res: Response): Promise<void> {
  try {
    const deleted = await Member.findByIdAndDelete(req.params.id);
    if (!deleted) { res.status(404).json({ message: 'Member not found' }); return; }
    res.json({ message: 'Member deleted', id: req.params.id });
  } catch (err) {
    console.error('deleteMember error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

/* ── GET /api/members/division/:division ──────────────
   Public — members filtered by division               */
export async function getMembersByDivision(req: Request, res: Response): Promise<void> {
  try {
    const { division } = req.params;
    const members = await Member.find({
      division: division as 'Technical' | 'Management' | 'Design' | 'Logistics' | 'Media',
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
