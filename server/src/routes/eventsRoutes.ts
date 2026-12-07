import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import Event from '../models/Event';
import { requireAuth } from '../middleware/requireAuth';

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

router.post('/', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, type, category, date, time, venue, description, desc, regLink, regClosed, coordinators } = req.body;
    if (!title) { res.status(400).json({ message: 'title is required' }); return; }
    const finalDesc = description !== undefined ? description : desc;
    const item = await Event.create({
      title,
      type,
      category,
      date,
      time,
      venue,
      description: finalDesc,
      regLink,
      regClosed,
      coordinators: Array.isArray(coordinators) ? coordinators : []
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
    if (title !== undefined) updates.title = title;
    if (type !== undefined) updates.type = type;
    if (category !== undefined) updates.category = category;
    if (date !== undefined) updates.date = date;
    if (time !== undefined) updates.time = time;
    if (venue !== undefined) updates.venue = venue;
    if (description !== undefined) updates.description = description;
    else if (desc !== undefined) updates.description = desc;
    if (regLink !== undefined) updates.regLink = regLink;
    if (regClosed !== undefined) updates.regClosed = regClosed;
    if (coordinators !== undefined) updates.coordinators = Array.isArray(coordinators) ? coordinators : [];

    const updated = await Event.findByIdAndUpdate(id, { $set: updates }, { returnDocument: "after" });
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
