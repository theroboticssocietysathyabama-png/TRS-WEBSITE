import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Readable } from 'stream';
import TeamBackground from '../models/TeamBackground';
import { safeDevDetail } from '../utils/envConfig';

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
  if (!fileId || !mongoose.Types.ObjectId.isValid(String(fileId))) return;
  try {
    const bucket = getGridFSBucket();
    const objId = new mongoose.Types.ObjectId(String(fileId));
    await bucket.delete(objId);
  } catch (err) {
    console.warn('GridFS delete file warning (ignored):', (err as Error).message);
  }
}

// GET /api/team-background - Public endpoint to retrieve active configuration
export const getTeamBackground = async (_req: Request, res: Response): Promise<void> => {
  try {
    let doc = await TeamBackground.findOne({ page: 'team' }).lean();
    if (!doc) {
      const created = await TeamBackground.create(DEFAULT_CONFIG);
      doc = created.toObject();
    }
    res.json(doc);
  } catch (error) {
    console.error('getTeamBackground error:', error);
    res.status(500).json({ error: 'Failed to fetch team background configuration' });
  }
};

// GET /api/team-background/image - Stream the GridFS image binary
export const streamTeamBackgroundImage = async (_req: Request, res: Response): Promise<void> => {
  try {
    const doc = await TeamBackground.findOne({ page: 'team' }).select('imageUrl backgroundImage').lean();
    if (!doc || !doc.backgroundImage?.gridFsFileId) {
      if (doc?.imageUrl && !doc.imageUrl.startsWith('/api/team-background/image')) {
        res.redirect(doc.imageUrl);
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
    const mimeType = (file as any).contentType || file.metadata?.contentType || doc.backgroundImage?.contentType || 'image/png';
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Length', String(file.length));
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('ETag', String(file._id));
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');

    const downloadStream = bucket.openDownloadStream(fileId);
    downloadStream.on('error', (err) => {
      console.error('GridFS download stream error:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Error streaming image file' });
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
      const validMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validMimes.includes(uploadedFile.mimetype)) {
        res.status(400).json({ error: 'Invalid file type. Allowed: JPG, PNG, WEBP' });
        return;
      }
      fileBuffer = uploadedFile.buffer;
      mimeType = uploadedFile.mimetype;
      originalName = uploadedFile.originalname || originalName;
      fileSize = uploadedFile.size;
    } else if (req.body?.image || req.body?.imageUrl || req.body?.file) {
      const rawData = String(req.body.image || req.body.imageUrl || req.body.file);
      const match = rawData.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
      if (match) {
        mimeType = match[1];
        fileBuffer = Buffer.from(match[2], 'base64');
        fileSize = fileBuffer.length;
      }
    }

    if (!fileBuffer) {
      res.status(400).json({ error: 'No valid image file uploaded' });
      return;
    }

    const bucket = getGridFSBucket();
    let doc = await TeamBackground.findOne({ page: 'team' });
    if (!doc) {
      doc = await TeamBackground.create(DEFAULT_CONFIG);
    }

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

    // Safely delete old GridFS file only AFTER successful new stream
    if (oldGridFsId && String(oldGridFsId) !== String(gridFsFileId)) {
      await deleteOldGridFSFile(oldGridFsId);
    }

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

    await doc.save();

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

    let doc = await TeamBackground.findOne({ page: 'team' });
    if (!doc) {
      doc = new TeamBackground({ page: 'team' });
    }

    if (typeof enabled === 'boolean') doc.enabled = enabled;
    if (typeof imageUrl === 'string') doc.imageUrl = imageUrl.trim();
    if (typeof position === 'string') doc.position = position;
    if (typeof positionHorizontal === 'string') doc.positionHorizontal = positionHorizontal;
    if (typeof positionVertical === 'string') doc.positionVertical = positionVertical;
    if (typeof size === 'string') doc.size = size;
    if (typeof repeat === 'string') doc.repeat = repeat;
    if (typeof overlayOpacity === 'number') {
      doc.overlayOpacity = Math.max(0, Math.min(1, overlayOpacity));
    }
    if (typeof desktopFocalX === 'number') {
      doc.desktopFocalX = Math.max(0, Math.min(100, Math.round(desktopFocalX)));
    }
    if (typeof mobileFocalX === 'number') {
      doc.mobileFocalX = Math.max(0, Math.min(100, Math.round(mobileFocalX)));
    }
    if (desktopHeight === 'compact' || desktopHeight === 'normal' || desktopHeight === 'large') {
      doc.desktopHeight = desktopHeight;
    }
    if (mobileHeight === 'compact' || mobileHeight === 'normal' || mobileHeight === 'large') {
      doc.mobileHeight = mobileHeight;
    }
    if (backgroundImage && typeof backgroundImage === 'object') {
      doc.backgroundImage = {
        ...doc.backgroundImage,
        ...backgroundImage,
      };
      if (backgroundImage.url) {
        doc.imageUrl = backgroundImage.url;
      }
    }

    doc.updatedAt = new Date();
    await doc.save();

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
      { upsert: true, returnDocument: 'after' }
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
      { returnDocument: 'after' }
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