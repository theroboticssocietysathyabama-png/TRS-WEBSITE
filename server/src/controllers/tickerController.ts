import { Request, Response } from 'express';
import mongoose from 'mongoose';
import TickerItem from '../models/TickerItem';
import { safeDevDetail } from '../utils/envConfig';

const DEFAULT_TICKERS = [
  {
    type: 'event',
    title: 'ROBO-STORM 2026',
    desc: 'Annual Autonomous Robotics Championship — Registrations open now!',
    priority: 1,
    enabled: true,
  },
  {
    type: 'achievement',
    title: 'NATIONAL CHAMPIONS',
    desc: 'TRS Team secures 1st position at TechFest 2026',
    priority: 2,
    enabled: true,
  },
  {
    type: 'recruitment',
    title: 'JOIN TRS 2026',
    desc: 'Recruitment forms open for Technical & Management teams',
    priority: 3,
    enabled: true,
  },
  {
    type: 'performer',
    title: 'TOP PERFORMER',
    desc: 'Karthik V. awarded Innovation Builder of the Month',
    priority: 4,
    enabled: true,
  },
];

const parseExpiryDate = (val: unknown): Date | undefined => {
  if (!val) return undefined;
  const d = new Date(String(val));
  return isNaN(d.getTime()) ? undefined : d;
};

let defaultTickersChecked = false;
async function ensureDefaultTickers(): Promise<void> {
  if (defaultTickersChecked) return;
  const count = await TickerItem.countDocuments();
  if (count === 0) {
    await TickerItem.insertMany(DEFAULT_TICKERS);
  }
  defaultTickersChecked = true;
}

// GET /api/tickers - Active non-expired tickers for client UI
export const getActiveTickers = async (_req: Request, res: Response): Promise<void> => {
  try {
    await ensureDefaultTickers();

    const now = new Date();
    const tickers = await TickerItem.find({
      enabled: true,
      $or: [{ expiry: { $exists: false } }, { expiry: null }, { expiry: { $gt: now } }],
    }).sort({ priority: 1, createdAt: -1 }).lean();

    res.json(tickers);
  } catch (error) {
    console.error('getActiveTickers error:', error);
    res.status(500).json({ message: 'Failed to fetch active tickers', error: safeDevDetail(error) });
  }
};

// GET /api/tickers/admin - All tickers for admin panel
export const getAllTickers = async (_req: Request, res: Response): Promise<void> => {
  try {
    await ensureDefaultTickers();

    const tickers = await TickerItem.find().sort({ priority: 1, createdAt: -1 }).lean();
    res.json(tickers);
  } catch (error) {
    console.error('getAllTickers error:', error);
    res.status(500).json({ message: 'Failed to fetch all tickers', error: safeDevDetail(error) });
  }
};

const parsePriority = (value: unknown, fallback = 5): number => {
  if (value === undefined || value === null || value === '') return fallback;
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(10, Math.max(1, Math.round(num)));
};

// POST /api/tickers - Create ticker item
export const createTicker = async (req: Request, res: Response): Promise<void> => {
  try {
    const { type, title, priority, desc, link, expiry, enabled } = req.body;

    if (!title || !title.trim()) {
      res.status(400).json({ message: 'Title is required.' });
      return;
    }

    const item = new TickerItem({
      type: type || 'announcement',
      title: title.trim(),
      priority: parsePriority(priority, 5),
      desc: desc ? desc.trim() : '',
      link: link ? link.trim() : '',
      expiry: parseExpiryDate(expiry),
      enabled: enabled !== undefined ? Boolean(enabled) : true,
    });

    await item.save();
    res.status(201).json(item);
  } catch (error) {
    console.error('createTicker error:', error);
    res.status(500).json({ message: 'Failed to create ticker item', error: safeDevDetail(error) });
  }
};

// PUT /api/tickers/:id - Update ticker item
export const updateTicker = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid ticker ID.' });
      return;
    }

    const { type, title, priority, desc, link, expiry, enabled } = req.body;

    const item = await TickerItem.findById(id);
    if (!item) {
      res.status(404).json({ message: 'Ticker item not found.' });
      return;
    }

    if (type !== undefined) item.type = type;
    if (title !== undefined) item.title = title.trim();
    if (priority !== undefined) item.priority = parsePriority(priority, item.priority);
    if (desc !== undefined) item.desc = desc.trim();
    if (link !== undefined) item.link = link.trim();
    if (expiry !== undefined) item.expiry = parseExpiryDate(expiry);
    if (enabled !== undefined) item.enabled = Boolean(enabled);

    await item.save();
    res.json(item);
  } catch (error) {
    console.error('updateTicker error:', error);
    res.status(500).json({ message: 'Failed to update ticker item', error: safeDevDetail(error) });
  }
};

// PUT /api/tickers/:id/toggle - Fast toggle status
export const toggleTickerStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid ticker ID.' });
      return;
    }

    const item = await TickerItem.findById(id);
    if (!item) {
      res.status(404).json({ message: 'Ticker item not found.' });
      return;
    }

    item.enabled = !item.enabled;
    await item.save();
    res.json(item);
  } catch (error) {
    console.error('toggleTickerStatus error:', error);
    res.status(500).json({ message: 'Failed to toggle ticker status', error: safeDevDetail(error) });
  }
};

// DELETE /api/tickers/:id - Delete ticker item
export const deleteTicker = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid ticker ID.' });
      return;
    }

    const deleted = await TickerItem.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Ticker item not found.' });
      return;
    }
    res.json({ message: 'Ticker item deleted successfully.', id });
  } catch (error) {
    console.error('deleteTicker error:', error);
    res.status(500).json({ message: 'Failed to delete ticker item', error: safeDevDetail(error) });
  }
};
