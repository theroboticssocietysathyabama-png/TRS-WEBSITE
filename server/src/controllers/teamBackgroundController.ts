import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Readable } from 'stream';
import TeamBackground from '../models/TeamBackground';
import { safeDevDetail } from '../utils/envConfig';
import { detectSafeImageMime, sanitizeFilename } from '../utils/fileSignatures';

const DEFAULT_CONFIG = {
  page: 'team',
  backgroundImage: {
    url: '/assets/backgrounds/team-bg.png',
    filename: 'team-bg.png',
    publicId: '',
    gridFsFileId: null,
    contentType: 'image/png',
    size: 0,
  },
  imageUrl: '/assets/backgrounds/team-bg.png',
  enabled: true,
  position: 'center 25%',
  positionHorizontal: 'center',
  positionVertical: '25%',
  size: 'cover',
  repeat: 'no-repeat',
  overlayOpacity: 0.15,
  desktopFocalX: 50,
  mobileFocalX: 50,
  desktopHeight: 'normal' as 'compact' | 'normal' | 'large',
  mobileHeight: 'normal' as 'compact' | 'normal' | 'large',
};

function getGridFSBucket(): mongoose.mongo.GridFSBucket {
  if (!mongoose.connection.db) {
    throw new Error('Database connection is not open');
  }
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
    bucketName: 'teamBackgrounds',
  });
}

// Safely delete an existing GridFS file if one was stored
async function deleteOldGridFSFile(fileId?: mongoose.Types.ObjectId | string | null): Promise<void> {
  if (!fileId || !mongoose.Types.ObjectId.isValid(String(fileId)) || !mongoose.connection.db) return;
  try {
    const bucket = getGridFSBucket();
    const objId = new mongoose.Types.ObjectId(String(fileId));
    await bucket.delete(objId);
  } catch (err) {
    console.warn('GridFS delete file warning (ignored):', (err as Error).message);
  }
}

const SAFE_RASTER_MIMES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const MAX_TEAM_BG_BYTES = 15 * 1024 * 1024;
const MAX_TEAM_BG_BASE64_CHARS = 21 * 1024 * 1024; // ~15MB binary encoded in base64

function isGridFsStreamUrl(url: string): boolean {
  return /^\/api\/(team-background|team\/background|team-page-background|teambackground)\/(image|stream)(\?[^#\s]*)?$/i.test(
    url.trim()
  );
}

function isSafeRedirectImageUrl(url: string): boolean {
  const clean = url.trim();
  if (!clean) return false;
  // Never redirect back to any team-background streaming route (prevents infinite 302 loop)
  if (/\/api\/(team-background|team\/background|team-page-background|teambackground)\/(image|stream)/i.test(clean)) {
    return false;
  }
  // Allow GridFS MediaAsset API endpoints (strict 24-hex ObjectId)
  if (/^\/api\/media\/[a-f0-9]{24}$/i.test(clean)) {
    return true;
  }
  // Only permit local bundled assets (block protocol-relative // and path traversal)
  if (clean.startsWith('/assets/') && !clean.includes('..') && !clean.startsWith('//')) {
    return true;
  }
  // Allow HTTPS images hosted strictly on Cloudinary CDN (prevent arbitrary open redirects)
  try {
    const parsed = new URL(clean);
    if (parsed.protocol === 'https:' && parsed.hostname.toLowerCase() === 'res.cloudinary.com') {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function isAllowedStoredImageUrl(url: string): boolean {
  const clean = url.trim();
  if (!clean) return true;
  if (isGridFsStreamUrl(clean)) {
    return true;
  }
  return isSafeRedirectImageUrl(clean);
}

async function ensureTeamBackgroundDoc() {
  try {
    return await TeamBackground.findOneAndUpdate(
      { page: 'team' },
      { $setOnInsert: DEFAULT_CONFIG },
      { upsert: true, returnDocument: 'after', runValidators: true }
    );
  } catch (err) {
    if ((err as { code?: number })?.code === 11000) {
      const existing = await TeamBackground.findOne({ page: 'team' });
      if (existing) return existing;
    }
    throw err;
  }
}

// GET /api/team-background - Public endpoint to retrieve active configuration
export const getTeamBackground = async (_req: Request, res: Response): Promise<void> => {
  try {
    const doc = await ensureTeamBackgroundDoc();
    res.json(doc.toObject ? doc.toObject() : doc);
  } catch (error) {
    console.error('getTeamBackground error:', error);
    res.status(500).json({ error: 'Failed to fetch team background configuration' });
  }
};

// GET /api/team-background/image - Stream the GridFS image binary
export const streamTeamBackgroundImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const doc = await TeamBackground.findOne({ page: 'team' }).select('imageUrl backgroundImage').lean();
    const docImageUrl = typeof doc?.imageUrl === 'string' ? doc.imageUrl.trim() : '';
    const pointsElsewhere = Boolean(docImageUrl && !isGridFsStreamUrl(docImageUrl));
    if (!doc || !doc.backgroundImage?.gridFsFileId || pointsElsewhere) {
      if (docImageUrl && isSafeRedirectImageUrl(docImageUrl)) {
        res.redirect(docImageUrl);
        return;
      }
      res.redirect('/assets/backgrounds/team-bg.png');
      return;
    }

    const bucket = getGridFSBucket();
    const fileId = new mongoose.Types.ObjectId(String(doc.backgroundImage.gridFsFileId));

    const files = await bucket.find({ _id: fileId }).toArray();
    if (!files.length) {
      res.redirect('/assets/backgrounds/team-bg.png');
      return;
    }

    const file = files[0];
    const rawMime = String((file as any).contentType || file.metadata?.contentType || doc.backgroundImage?.contentType || 'image/png').toLowerCase();
    const mimeType = SAFE_RASTER_MIMES.has(rawMime) ? rawMime : 'image/png';
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Length', String(file.length));
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('ETag', `"${String(file._id)}"`);
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const downloadStream = bucket.openDownloadStream(fileId);
    req.on('close', () => {
      if (!res.writableEnded) {
        downloadStream.destroy();
      }
    });
    downloadStream.on('error', (err) => {
      console.error('GridFS download stream error:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Error streaming image file' });
      } else {
        res.destroy(err);
      }
    });

    downloadStream.pipe(res);
  } catch (error) {
    console.error('streamTeamBackgroundImage error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to stream background image', details: safeDevDetail(error) });
    }
  }
};

// POST /api/team-background/upload - Upload new image into MongoDB GridFS (Admin Protected)
export const uploadTeamBackgroundImage = async (req: Request, res: Response): Promise<void> => {
  try {
    let fileBuffer: Buffer | null = null;
    let mimeType = 'image/jpeg';
    let originalName = `team-bg-${Date.now()}.jpg`;
    let fileSize = 0;

    const uploadedFile = req.file || (req.files && Array.isArray(req.files) ? req.files[0] : (req.files ? Object.values(req.files).flat()[0] : undefined));

    if (uploadedFile) {
      const normalizedMime = (uploadedFile.mimetype || '').toLowerCase();
      if (!SAFE_RASTER_MIMES.has(normalizedMime)) {
        res.status(400).json({ error: 'Invalid file type. Allowed: JPG, PNG, WEBP' });
        return;
      }
      if (uploadedFile.size > MAX_TEAM_BG_BYTES) {
        res.status(413).json({ error: 'File too large. Maximum allowed size is 15MB.' });
        return;
      }
      fileBuffer = uploadedFile.buffer;
      mimeType = normalizedMime;
      originalName = sanitizeFilename(uploadedFile.originalname, originalName);
      fileSize = uploadedFile.size;
    } else if (req.body?.image || req.body?.imageUrl || req.body?.file) {
      const rawCandidate = req.body.image ?? req.body.imageUrl ?? req.body.file;
      if (typeof rawCandidate !== 'string') {
        res.status(400).json({ error: 'Invalid image payload.' });
        return;
      }
      if (rawCandidate.length > MAX_TEAM_BG_BASE64_CHARS) {
        res.status(413).json({ error: 'File too large. Maximum allowed size is 15MB.' });
        return;
      }
      const match = rawCandidate.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,(.+)$/i);
      if (!match) {
        res.status(400).json({ error: 'Invalid image format. Only JPG, PNG, and WEBP base64 images are allowed.' });
        return;
      }
      mimeType = match[1].toLowerCase();
      fileBuffer = Buffer.from(match[2], 'base64');
      fileSize = fileBuffer.length;
      if (fileSize === 0 || fileSize > MAX_TEAM_BG_BYTES) {
        res.status(413).json({ error: 'File too large. Maximum allowed size is 15MB.' });
        return;
      }
    }

    if (!fileBuffer) {
      res.status(400).json({ error: 'No valid image file uploaded' });
      return;
    }

    // Verify actual binary magic bytes (blocks spoofed SVG/HTML/XML masquerading as PNG/JPG/WEBP)
    const verifiedMime = detectSafeImageMime(fileBuffer, false);
    if (!verifiedMime) {
      res.status(400).json({ error: 'Invalid or corrupted image binary. Only genuine JPG, PNG, and WEBP files are allowed.' });
      return;
    }
    mimeType = verifiedMime;

    const bucket = getGridFSBucket();
    const doc = await ensureTeamBackgroundDoc();

    const oldGridFsId = doc.backgroundImage?.gridFsFileId;

    const uploadStream = bucket.openUploadStream(originalName, {
      metadata: {
        contentType: mimeType,
        page: 'team',
        uploadedAt: new Date(),
        size: fileSize,
      },
    });

    const readable = Readable.from(fileBuffer);

    await new Promise<void>((resolve, reject) => {
      readable
        .pipe(uploadStream)
        .on('finish', () => resolve())
        .on('error', (err) => reject(err));
    });

    const gridFsFileId = uploadStream.id;
    const cacheBuster = Date.now();
    const servedUrl = `/api/team-background/image?v=${cacheBuster}`;

    doc.backgroundImage = {
      url: servedUrl,
      filename: originalName,
      publicId: String(gridFsFileId),
      gridFsFileId: gridFsFileId as mongoose.Types.ObjectId,
      contentType: mimeType,
      size: fileSize,
    };
    doc.imageUrl = servedUrl;
    doc.enabled = true;
    doc.updatedAt = new Date();

    try {
      await doc.save();
    } catch (saveErr) {
      // Roll back newly uploaded GridFS file if document save fails
      await deleteOldGridFSFile(gridFsFileId as mongoose.Types.ObjectId);
      throw saveErr;
    }

    // Safely delete old GridFS file only AFTER doc.save() succeeded
    if (oldGridFsId && String(oldGridFsId) !== String(gridFsFileId)) {
      await deleteOldGridFSFile(oldGridFsId);
    }

    res.status(200).json({
      message: 'Background image uploaded to MongoDB GridFS successfully',
      config: doc,
    });
  } catch (error) {
    console.error('uploadTeamBackgroundImage error:', error);
    res.status(500).json({ error: 'Failed to upload image into GridFS', details: safeDevDetail(error) });
  }
};

// PUT /api/team-background - Update configuration & settings (Admin Protected)
export const updateTeamBackground = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      enabled,
      imageUrl,
      position,
      positionHorizontal,
      positionVertical,
      size,
      repeat,
      overlayOpacity,
      backgroundImage,
      desktopFocalX,
      mobileFocalX,
      desktopHeight,
      mobileHeight,
    } = req.body;

    if (typeof imageUrl === 'string' && imageUrl.trim() && !isAllowedStoredImageUrl(imageUrl)) {
      res.status(400).json({ error: 'Invalid background imageUrl. Only local assets, internal media URLs, or Cloudinary HTTPS URLs are permitted.' });
      return;
    }
    if (
      backgroundImage &&
      typeof backgroundImage === 'object' &&
      !Array.isArray(backgroundImage) &&
      typeof backgroundImage.url === 'string' &&
      backgroundImage.url.trim() &&
      !isAllowedStoredImageUrl(backgroundImage.url)
    ) {
      res.status(400).json({ error: 'Invalid backgroundImage.url.' });
      return;
    }

    const doc = await ensureTeamBackgroundDoc();
    const existingBg = (doc.backgroundImage as any)?.toObject?.() ?? doc.backgroundImage ?? {};
    const prevGridFsId = existingBg.gridFsFileId ?? null;

    const hasImageUrlField = typeof imageUrl === 'string';
    const trimmedImageUrl = hasImageUrlField ? imageUrl.trim() : '';
    if (typeof enabled === 'boolean') doc.enabled = enabled;
    if (hasImageUrlField) {
      doc.imageUrl = trimmedImageUrl;
    }
    if (typeof position === 'string') doc.position = position;
    if (typeof positionHorizontal === 'string') doc.positionHorizontal = positionHorizontal;
    if (typeof positionVertical === 'string') doc.positionVertical = positionVertical;
    if (typeof size === 'string') doc.size = size;
    if (typeof repeat === 'string') doc.repeat = repeat;
    if (typeof overlayOpacity === 'number' && !Number.isNaN(overlayOpacity)) {
      doc.overlayOpacity = Math.max(0, Math.min(1, overlayOpacity));
    }
    if (typeof desktopFocalX === 'number' && !Number.isNaN(desktopFocalX)) {
      doc.desktopFocalX = Math.max(0, Math.min(100, Math.round(desktopFocalX)));
    }
    if (typeof mobileFocalX === 'number' && !Number.isNaN(mobileFocalX)) {
      doc.mobileFocalX = Math.max(0, Math.min(100, Math.round(mobileFocalX)));
    }
    if (desktopHeight === 'compact' || desktopHeight === 'normal' || desktopHeight === 'large') {
      doc.desktopHeight = desktopHeight;
    }
    if (mobileHeight === 'compact' || mobileHeight === 'normal' || mobileHeight === 'large') {
      doc.mobileHeight = mobileHeight;
    }

    const nextBg: Record<string, unknown> = { ...existingBg };
    const hasBgObject = Boolean(backgroundImage && typeof backgroundImage === 'object' && !Array.isArray(backgroundImage));
    const hasExplicitNonGridFsBgMeta =
      hasBgObject &&
      typeof backgroundImage.filename === 'string' &&
      backgroundImage.filename.trim().length > 0 &&
      (typeof backgroundImage.url !== 'string' || !isGridFsStreamUrl(backgroundImage.url));

    if (hasBgObject) {
      if (typeof backgroundImage.url === 'string') {
        const trimmedBgUrl = backgroundImage.url.trim();
        if (trimmedBgUrl && !isAllowedStoredImageUrl(trimmedBgUrl)) {
          res.status(400).json({ error: 'Invalid backgroundImage.url.' });
          return;
        }
        if (!hasImageUrlField) {
          nextBg.url = trimmedBgUrl;
          doc.imageUrl = trimmedBgUrl;
        }
      }
      if (typeof backgroundImage.filename === 'string') {
        nextBg.filename = backgroundImage.filename.trim();
      }
    }
    if (hasImageUrlField) {
      nextBg.url = trimmedImageUrl;
    }

    const finalUrl = (doc.imageUrl || (typeof nextBg.url === 'string' ? nextBg.url : '') || '').trim();
    const usingGridFs = isGridFsStreamUrl(finalUrl);
    const gridFsIdToDelete = !usingGridFs && prevGridFsId ? prevGridFsId : null;

    if (!usingGridFs) {
      const derivedFilename = finalUrl
        ? sanitizeFilename(finalUrl.split('?')[0].split('/').pop() || 'team-bg.png', 'team-bg.png')
        : '';
      doc.backgroundImage = {
        url: finalUrl,
        filename: hasExplicitNonGridFsBgMeta
          ? sanitizeFilename(backgroundImage.filename, derivedFilename || 'team-bg.png')
          : derivedFilename,
        publicId: '',
        gridFsFileId: null,
        contentType: '',
        size: 0,
      };
    } else {
      doc.backgroundImage = nextBg as any;
    }

    doc.updatedAt = new Date();
    await doc.save();

    if (gridFsIdToDelete) {
      await deleteOldGridFSFile(gridFsIdToDelete);
    }

    res.json(doc);
  } catch (error) {
    console.error('updateTeamBackground error:', error);
    res.status(500).json({ error: 'Failed to update team background configuration', details: safeDevDetail(error) });
  }
};

// POST /api/team-background/restore-default - Restore default configuration (Admin Protected)
export const restoreDefaultTeamBackground = async (_req: Request, res: Response): Promise<void> => {
  try {
    const doc = await TeamBackground.findOne({ page: 'team' });
    if (doc?.backgroundImage?.gridFsFileId) {
      await deleteOldGridFSFile(doc.backgroundImage.gridFsFileId);
    }

    const resetDoc = await TeamBackground.findOneAndUpdate(
      { page: 'team' },
      {
        ...DEFAULT_CONFIG,
        updatedAt: new Date(),
      },
      { upsert: true, returnDocument: 'after', runValidators: true }
    );

    res.json({
      message: 'Restored default Team Page background',
      config: resetDoc,
    });
  } catch (error) {
    console.error('restoreDefaultTeamBackground error:', error);
    res.status(500).json({ error: 'Failed to restore default background', details: safeDevDetail(error) });
  }
};

// DELETE /api/team-background - Disable and remove custom background (Admin Protected)
export const deleteTeamBackground = async (_req: Request, res: Response): Promise<void> => {
  try {
    const doc = await TeamBackground.findOne({ page: 'team' });
    if (doc?.backgroundImage?.gridFsFileId) {
      await deleteOldGridFSFile(doc.backgroundImage.gridFsFileId);
    }

    const updated = await TeamBackground.findOneAndUpdate(
      { page: 'team' },
      {
        enabled: false,
        backgroundImage: {
          url: '',
          filename: '',
          publicId: '',
          gridFsFileId: null,
          contentType: '',
          size: 0,
        },
        imageUrl: '',
        updatedAt: new Date(),
      },
      { returnDocument: 'after', runValidators: true }
    );

    res.json({
      message: 'Custom team background removed and disabled',
      config: updated,
    });
  } catch (error) {
    console.error('deleteTeamBackground error:', error);
    res.status(500).json({ error: 'Failed to remove team background', details: safeDevDetail(error) });
  }
};