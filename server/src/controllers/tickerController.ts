import { Request, Response } from 'express';
import mongoose from 'mongoose';
import TickerItem from '../models/TickerItem';
import SiteData from '../models/SiteData';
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

const ALLOWED_TICKER_TYPES = new Set(['event', 'achievement', 'recruitment', 'announcement', 'performer', 'blog']);

function sanitizeTickerLink(val: unknown): string | null {
  if (val === undefined || val === null) return '';
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  return null;
}

function parseOptionalBoolean(val: unknown, fallback: boolean): boolean {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    const lower = val.trim().toLowerCase();
    if (lower === 'true') return true;
    if (lower === 'false') return false;
  }
  return fallback;
}

function parseStrictExpiryDate(val: unknown): { valid: boolean; value?: Date } {
  if (val === undefined || val === null) {
    return { valid: true, value: undefined };
  }
  if (val instanceof Date) {
    return Number.isNaN(val.getTime()) ? { valid: false } : { valid: true, value: val };
  }
  if (typeof val !== 'string') {
    return { valid: false };
  }
  const trimmed = val.trim();
  if (!trimmed) {
    return { valid: true, value: undefined };
  }
  // Reject bare signed/unsigned numeric strings (e.g. "12345", "-1", "123.45")
  if (/^[+-]?\d+(?:\.\d+)?$/.test(trimmed)) {
    return { valid: false };
  }
  // Reject calendar rollovers for ISO date prefixes (e.g. 2026-02-31 rolling into March)
  const isoDateMatch = /^(\d{4})-(\d{2})-(\d{2})(?:$|T|\s)/.exec(trimmed);
  if (isoDateMatch) {
    const year = Number(isoDateMatch[1]);
    const month = Number(isoDateMatch[2]);
    const day = Number(isoDateMatch[3]);
    const utcCheck = new Date(Date.UTC(year, month - 1, day));
    if (
      utcCheck.getUTCFullYear() !== year ||
      utcCheck.getUTCMonth() !== month - 1 ||
      utcCheck.getUTCDate() !== day
    ) {
      return { valid: false };
    }
  }
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return { valid: false };
  }
  return { valid: true, value: parsed };
}

const DEFAULT_TICKERS_SEED_KEY = 'trs_defaultTickersSeeded';
let defaultTickersPromise: Promise<void> | null = null;
async function ensureDefaultTickers(): Promise<void> {
  if (!defaultTickersPromise) {
    defaultTickersPromise = (async () => {
      const count = await TickerItem.countDocuments();
      if (count > 0) return;

      // Atomic cross-process seed guard using SiteData's unique key index to prevent duplicate seeds / E11000 crashes
      try {
        await SiteData.create({ key: DEFAULT_TICKERS_SEED_KEY, value: true });
      } catch (err) {
        if ((err as { code?: number })?.code === 11000) {
          // Another instance already claimed the one-time default seed lock
          return;
        }
        throw err;
      }

      const recheck = await TickerItem.countDocuments();
      if (recheck === 0) {
        await TickerItem.insertMany(DEFAULT_TICKERS, { ordered: false }).catch((insertErr) => {
          if ((insertErr as { code?: number })?.code !== 11000) {
            throw insertErr;
          }
        });
      }
    })().catch((err) => {
      defaultTickersPromise = null;
      throw err;
    });
  }
  return defaultTickersPromise;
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

    if (typeof title !== 'string' || !title.trim()) {
      res.status(400).json({ message: 'Title is required.' });
      return;
    }

    const resolvedType = typeof type === 'string' && type.trim() ? type.trim() : 'announcement';
    if (!ALLOWED_TICKER_TYPES.has(resolvedType)) {
      res.status(400).json({ message: 'Invalid ticker type.' });
      return;
    }

    const safeLink = sanitizeTickerLink(link);
    if (safeLink === null) {
      res.status(400).json({ message: 'Ticker link must be a relative path (/...) or an http(s):// URL.' });
      return;
    }

    const parsedExpiry = parseStrictExpiryDate(expiry);
    if (!parsedExpiry.valid) {
      res.status(400).json({ message: 'Invalid expiry date format.' });
      return;
    }

    const item = new TickerItem({
      type: resolvedType,
      title: title.trim(),
      priority: parsePriority(priority, 5),
      desc: typeof desc === 'string' ? desc.trim() : '',
      link: safeLink,
      expiry: parsedExpiry.value,
      enabled: parseOptionalBoolean(enabled, true),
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

    if (type !== undefined) {
      if (typeof type !== 'string' || !ALLOWED_TICKER_TYPES.has(type)) {
        res.status(400).json({ message: 'Invalid ticker type.' });
        return;
      }
      item.type = type as typeof item.type;
    }
    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        res.status(400).json({ message: 'Title cannot be empty.' });
        return;
      }
      item.title = title.trim();
    }
    if (priority !== undefined) item.priority = parsePriority(priority, item.priority);
    if (desc !== undefined) item.desc = typeof desc === 'string' ? desc.trim() : '';
    if (link !== undefined) {
      const safeLink = sanitizeTickerLink(link);
      if (safeLink === null) {
        res.status(400).json({ message: 'Ticker link must be a relative path (/...) or an http(s):// URL.' });
        return;
      }
      item.link = safeLink;
    }
    if (expiry !== undefined) {
      const parsedExpiry = parseStrictExpiryDate(expiry);
      if (!parsedExpiry.valid) {
        res.status(400).json({ message: 'Invalid expiry date format.' });
        return;
      }
      item.expiry = parsedExpiry.value;
    }
    if (enabled !== undefined) item.enabled = parseOptionalBoolean(enabled, item.enabled);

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
