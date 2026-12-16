import { Router, Request, Response } from 'express';
import SiteData from '../models/SiteData';
import { requireAuth, optionalAuth, isPrivilegedAdminRole } from '../middleware/requireAuth';
import { AuthRequest } from '../utils/tokenPayload';

const router = Router();

// Explicit allowlist of SiteData keys safe to expose to unauthenticated public visitors.
// Legacy PII or internal keys (e.g. trs_joinResponses, trs_loginLog, trs_defaultTickersSeeded)
// are strictly restricted to authenticated admins.
const PUBLIC_SITE_DATA_KEYS = new Set([
  'trs_aboutContent',
  'trs_aboutStats',
  'trs_aboutHistory',
  'trs_teamBackground',
  'recruitment_status',
  'recruitment',
]);

const RESERVED_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
  'toString',
  'valueOf',
  'hasOwnProperty',
]);

function isValidKey(key: string): boolean {
  return typeof key === 'string' && /^[a-zA-Z0-9_-]{2,80}$/.test(key) && !RESERVED_KEYS.has(key);
}

function getRouteKey(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? '' : value ?? '';
}

router.get('/', optionalAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    res.vary('Cookie');
    res.vary('Authorization');
    const isAdmin = isPrivilegedAdminRole(req.user?.role);
    if (isAdmin) {
      res.setHeader('Cache-Control', 'no-store');
    }
    const query = isAdmin ? {} : { key: { $in: Array.from(PUBLIC_SITE_DATA_KEYS) } };
    const entries = await SiteData.find(query).select('-__v').lean();
    const data = entries.reduce<Record<string, unknown>>((acc, entry) => {
      if (isValidKey(entry.key) && (isAdmin || PUBLIC_SITE_DATA_KEYS.has(entry.key))) {
        acc[entry.key] = entry.value;
      }
      return acc;
    }, Object.create(null) as Record<string, unknown>);

    res.json(data);
  } catch (err) {
    console.error('getSiteData error:', err);
    res.status(500).json({ message: 'Server error fetching site data' });
  }
});

router.get('/:key', optionalAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    res.vary('Cookie');
    res.vary('Authorization');
    const key = getRouteKey(req.params.key);
    if (!isValidKey(key)) {
      res.status(400).json({ message: 'Invalid site data key' });
      return;
    }

    const isPublicKey = PUBLIC_SITE_DATA_KEYS.has(key);
    if (!isPublicKey || isPrivilegedAdminRole(req.user?.role)) {
      res.setHeader('Cache-Control', 'no-store');
    }

    if (!isPublicKey && !isPrivilegedAdminRole(req.user?.role)) {
      res.status(401).json({ message: 'Admin authentication required to access this key' });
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

    if (
      !Object.prototype.hasOwnProperty.call(req.body, 'value') ||
      req.body.value === undefined ||
      req.body.value === null
    ) {
      res.status(400).json({ message: 'value is required and cannot be null' });
      return;
    }

    const entry = await SiteData.findOneAndUpdate(
      { key },
      { $set: { value: req.body.value } },
      { returnDocument: 'after', upsert: true, runValidators: true }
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

    if (!Object.prototype.hasOwnProperty.call(req.body, 'item') || req.body.item === undefined) {
      res.status(400).json({ message: 'item is required' });
      return;
    }

    // Attempt atomic push onto an existing array entry first
    let entry = await SiteData.findOneAndUpdate(
      { key, value: { $type: 'array' } },
      { $push: { value: req.body.item } },
      { returnDocument: 'after', runValidators: true }
    ).select('-__v');

    if (!entry) {
      const existing = await SiteData.findOne({ key }).select('value').lean();
      if (existing && !Array.isArray(existing.value)) {
        res.status(409).json({ message: 'Site data key does not hold an array value' });
        return;
      }

      try {
        const created = await SiteData.create({ key, value: [req.body.item] });
        entry = created;
      } catch (createErr) {
        if ((createErr as { code?: number })?.code === 11000) {
          // Concurrent creation won the race; atomically push onto the newly created array
          entry = await SiteData.findOneAndUpdate(
            { key, value: { $type: 'array' } },
            { $push: { value: req.body.item } },
            { returnDocument: 'after', runValidators: true }
          ).select('-__v');
          if (!entry) {
            res.status(409).json({ message: 'Site data key does not hold an array value' });
            return;
          }
        } else {
          throw createErr;
        }
      }
    }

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
