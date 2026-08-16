import { Router, Request, Response } from 'express';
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
    const item = await Event.findById(req.params.id).lean();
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
    const { title, type, category, date, time, venue, description, regLink, regClosed } = req.body;
    if (!title) { res.status(400).json({ message: 'title is required' }); return; }
    const item = await Event.create({ title, type, category, date, time, venue, description, regLink, regClosed });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error creating event' });
  }
});

router.put('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, type, category, date, time, venue, description, regLink, regClosed } = req.body;
    
    // Only set fields that are provided
    const updates: Record<string, any> = {};
    if (title !== undefined) updates.title = title;
    if (type !== undefined) updates.type = type;
    if (category !== undefined) updates.category = category;
    if (date !== undefined) updates.date = date;
    if (time !== undefined) updates.time = time;
    if (venue !== undefined) updates.venue = venue;
    if (description !== undefined) updates.description = description;
    if (regLink !== undefined) updates.regLink = regLink;
    if (regClosed !== undefined) updates.regClosed = regClosed;

    const updated = await Event.findByIdAndUpdate(req.params.id, { $set: updates }, { returnDocument: "after" });
    if (!updated) { res.status(404).json({ message: 'not found' }); return; }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error updating event' });
  }
});

router.delete('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted) { res.status(404).json({ message: 'not found' }); return; }
    res.json({ message: 'deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error deleting event' });
  }
});

export default router;
