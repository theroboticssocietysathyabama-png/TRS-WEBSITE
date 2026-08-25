import { Router, Request, Response } from 'express';
import SiteData from '../models/SiteData';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

function isValidKey(key: string): boolean {
  return /^[a-zA-Z0-9_-]{2,80}$/.test(key);
}

function getRouteKey(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? '' : value ?? '';
}

router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const entries = await SiteData.find({}).select('-__v').lean();
    const data = entries.reduce<Record<string, unknown>>((acc, entry) => {
      acc[entry.key] = entry.value;
      return acc;
    }, {});

    res.json(data);
  } catch (err) {
    console.error('getSiteData error:', err);
    res.status(500).json({ message: 'Server error fetching site data' });
  }
});

router.get('/:key', async (req: Request, res: Response): Promise<void> => {
  try {
    const key = getRouteKey(req.params.key);
    if (!isValidKey(key)) {
      res.status(400).json({ message: 'Invalid site data key' });
      return;
    }

    const entry = await SiteData.findOne({ key }).select('-__v').lean();
    if (!entry) {
      res.status(404).json({ message: 'Site data not found' });
      return;
    }

    res.json({ key: entry.key, value: entry.value });
  } catch (err) {
    console.error('getSiteDataByKey error:', err);
    res.status(500).json({ message: 'Server error fetching site data' });
  }
});

router.put('/:key', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const key = getRouteKey(req.params.key);
    if (!isValidKey(key)) {
      res.status(400).json({ message: 'Invalid site data key' });
      return;
    }

    if (!Object.prototype.hasOwnProperty.call(req.body, 'value')) {
      res.status(400).json({ message: 'value is required' });
      return;
    }

    const entry = await SiteData.findOneAndUpdate(
      { key },
      { $set: { value: req.body.value } },
      { new: true, upsert: true, runValidators: true }
    ).select('-__v');

    res.json({ key: entry.key, value: entry.value });
  } catch (err) {
    console.error('putSiteData error:', err);
    res.status(500).json({ message: 'Server error saving site data' });
  }
});

router.post('/:key/append', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const key = getRouteKey(req.params.key);
    if (!isValidKey(key)) {
      res.status(400).json({ message: 'Invalid site data key' });
      return;
    }

    if (!Object.prototype.hasOwnProperty.call(req.body, 'item')) {
      res.status(400).json({ message: 'item is required' });
      return;
    }

    const current = await SiteData.findOne({ key }).lean();
    const currentValue = Array.isArray(current?.value) ? current.value : [];
    const nextValue = [...currentValue, req.body.item];

    const entry = await SiteData.findOneAndUpdate(
      { key },
      { $set: { value: nextValue } },
      { new: true, upsert: true, runValidators: true }
    ).select('-__v');

    res.status(201).json({ key: entry.key, value: entry.value });
  } catch (err) {
    console.error('appendSiteData error:', err);
    res.status(500).json({ message: 'Server error appending site data' });
  }
});

router.delete('/:key', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const key = getRouteKey(req.params.key);
    if (!isValidKey(key)) {
      res.status(400).json({ message: 'Invalid site data key' });
      return;
    }

    await SiteData.deleteOne({ key });
    res.json({ message: 'Site data deleted successfully', key });
  } catch (err) {
    console.error('deleteSiteData error:', err);
    res.status(500).json({ message: 'Server error deleting site data' });
  }
});

export default router;
