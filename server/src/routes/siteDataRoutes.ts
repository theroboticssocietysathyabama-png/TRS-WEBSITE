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

const ALLOWED_SITE_DATA_KEYS = new Set([
  ...PUBLIC_SITE_DATA_KEYS,
  'trs_joinResponses',
  'trs_loginLog',
]);

const APPENDABLE_SITE_DATA_KEYS = new Set([
  'trs_aboutStats',
  'trs_aboutHistory',
  'trs_joinResponses',
  'trs_loginLog',
]);

const ABOUT_CONTENT_ALLOWED_SECTIONS = new Set([
  'hero',
  'mission',
  'values',
  'stats',
  'timeline',
  'faculty',
  'cta',
  'updatedAt',
]);

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function hasDangerousScheme(val: unknown): boolean {
  if (typeof val !== 'string') return false;
  const normalized = val.replace(/[\u0000-\u0020]+/g, '').toLowerCase();
  return (
    normalized.startsWith('javascript:') ||
    normalized.startsWith('vbscript:') ||
    /^data:text\/html([;,]|$)/.test(normalized)
  );
}

function validateAboutContentSchema(value: unknown): string | null {
  if (!isPlainObject(value) || Object.keys(value).length === 0) {
    return 'trs_aboutContent must be a non-empty object.';
  }
  for (const section of Object.keys(value)) {
    if (!ABOUT_CONTENT_ALLOWED_SECTIONS.has(section)) {
      return `Unknown trs_aboutContent section "${section}".`;
    }
  }
  if (value.hero !== undefined) {
    if (!isPlainObject(value.hero)) return 'trs_aboutContent.hero must be an object.';
    if (hasDangerousScheme(value.hero.primaryButtonTo) || hasDangerousScheme(value.hero.secondaryButtonTo)) {
      return 'Unsafe URL protocol in hero buttons.';
    }
    if (value.hero.stats !== undefined && (!Array.isArray(value.hero.stats) || !value.hero.stats.every(isPlainObject))) {
      return 'trs_aboutContent.hero.stats must be an array of stat objects.';
    }
    if (value.hero.media !== undefined) {
      if (!Array.isArray(value.hero.media) || !value.hero.media.every(m => isPlainObject(m) && !hasDangerousScheme(m.src))) {
        return 'trs_aboutContent.hero.media must be an array of valid media objects.';
      }
    }
  }
  if (value.mission !== undefined) {
    if (!isPlainObject(value.mission)) return 'trs_aboutContent.mission must be an object.';
    if (value.mission.paragraphs !== undefined && (!Array.isArray(value.mission.paragraphs) || !value.mission.paragraphs.every(p => typeof p === 'string'))) {
      return 'trs_aboutContent.mission.paragraphs must be an array of strings.';
    }
  }
  if (value.values !== undefined && (!Array.isArray(value.values) || !value.values.every(isPlainObject))) {
    return 'trs_aboutContent.values must be an array of value objects.';
  }
  if (value.stats !== undefined && (!Array.isArray(value.stats) || !value.stats.every(isPlainObject))) {
    return 'trs_aboutContent.stats must be an array of stat objects.';
  }
  if (value.timeline !== undefined) {
    if (!isPlainObject(value.timeline)) return 'trs_aboutContent.timeline must be an object.';
    if (value.timeline.items !== undefined && (!Array.isArray(value.timeline.items) || !value.timeline.items.every(isPlainObject))) {
      return 'trs_aboutContent.timeline.items must be an array of timeline item objects.';
    }
  }
  if (value.faculty !== undefined) {
    if (!isPlainObject(value.faculty)) return 'trs_aboutContent.faculty must be an object.';
    for (const group of ['patrons', 'convenors', 'coordinators', 'members'] as const) {
      const list = value.faculty[group];
      if (list !== undefined && (!Array.isArray(list) || !list.every(m => isPlainObject(m) && !hasDangerousScheme(m.photo) && !hasDangerousScheme(m.linkedin) && !hasDangerousScheme(m.email)))) {
        return `trs_aboutContent.faculty.${group} must be an array of valid member objects.`;
      }
    }
  }
  if (value.cta !== undefined) {
    if (!isPlainObject(value.cta)) return 'trs_aboutContent.cta must be an object.';
    if (hasDangerousScheme(value.cta.buttonTo) || hasDangerousScheme(value.cta.secondaryButtonTo)) {
      return 'Unsafe URL protocol in cta buttons.';
    }
  }
  return null;
}

function validateSiteDataValue(key: string, value: unknown): string | null {
  switch (key) {
    case 'trs_aboutContent':
      return validateAboutContentSchema(value);
    case 'trs_aboutStats':
    case 'trs_aboutHistory':
    case 'trs_joinResponses':
    case 'trs_loginLog':
      if (!Array.isArray(value) || !value.every(isPlainObject)) {
        return `${key} must be an array of objects.`;
      }
      return null;
    case 'trs_teamBackground':
      if (!isPlainObject(value)) return 'trs_teamBackground must be an object.';
      if (value.enabled !== undefined && typeof value.enabled !== 'boolean') {
        return 'trs_teamBackground.enabled must be a boolean.';
      }
      if (hasDangerousScheme(value.imageUrl)) {
        return 'Unsafe imageUrl in trs_teamBackground.';
      }
      if (value.overlayOpacity !== undefined && (typeof value.overlayOpacity !== 'number' || Number.isNaN(value.overlayOpacity) || value.overlayOpacity < 0 || value.overlayOpacity > 1)) {
        return 'trs_teamBackground.overlayOpacity must be between 0 and 1.';
      }
      return null;
    case 'recruitment_status':
    case 'recruitment':
      if (!isPlainObject(value) || typeof value.isOpen !== 'boolean') {
        return `${key} must be an object with a boolean isOpen field.`;
      }
      if (value.fee !== undefined && (typeof value.fee !== 'number' || !Number.isFinite(value.fee) || value.fee < 0)) {
        return `${key}.fee must be a non-negative number.`;
      }
      return null;
    default:
      return 'Unsupported site data key.';
  }
}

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
    if (!ALLOWED_SITE_DATA_KEYS.has(key)) {
      res.status(400).json({ message: 'Unsupported site data key' });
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

    const schemaErr = validateSiteDataValue(key, req.body.value);
    if (schemaErr) {
      res.status(400).json({ message: schemaErr });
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
    if (!APPENDABLE_SITE_DATA_KEYS.has(key)) {
      res.status(400).json({ message: 'Append is only supported on allowed array site data keys' });
      return;
    }

    if (!Object.prototype.hasOwnProperty.call(req.body, 'item') || !isPlainObject(req.body.item)) {
      res.status(400).json({ message: 'item is required and must be an object' });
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
    if (!isValidKey(key) || !ALLOWED_SITE_DATA_KEYS.has(key)) {
      res.status(400).json({ message: 'Unsupported or invalid site data key' });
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
