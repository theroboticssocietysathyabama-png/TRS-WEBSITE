import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import mongoose from 'mongoose';
import MediaAsset from '../models/MediaAsset';
import { requireAuth, optionalAuth, isPrivilegedAdminRole } from '../middleware/requireAuth';
import { AuthRequest } from '../utils/tokenPayload';
import { safeDevDetail } from '../utils/envConfig';
import { detectSafeMediaMime, sanitizeFilename } from '../utils/fileSignatures';
import { rejectUnsafePayload } from '../utils/requestSanitizer';

const router = Router();

const SAFE_INLINE_MIME = /^(image\/(jpeg|jpg|png|webp|gif)|video\/(mp4|webm|quicktime|ogg)|application\/pdf)$/i;
const MAX_MEDIA_ASSET_BYTES = 12 * 1024 * 1024; // Keep safely below MongoDB 16MB BSON document limit

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_MEDIA_ASSET_BYTES, files: 4 },
  fileFilter(_req, file, cb) {
    if (/^(image\/(jpeg|jpg|png|webp|gif)|video\/(mp4|webm|quicktime|ogg))$/i.test(file.mimetype)) {
      cb(null, true);
      return;
    }
    cb(new Error('Only safe raster images (JPEG, PNG, WEBP, GIF) and MP4/WebM/MOV/OGG videos are allowed.'));
  },
});

function getId(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? '' : value ?? '';
}

router.get('/:id', optionalAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = getId(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid media id' });
      return;
    }

    const asset = await MediaAsset.findById(id).lean();
    if (!asset) {
      res.status(404).json({ message: 'Media not found' });
      return;
    }

    if (asset.isPrivate) {
      res.vary('Cookie');
      res.vary('Authorization');
      res.setHeader('Cache-Control', 'no-store');
      if (!isPrivilegedAdminRole(req.user?.role)) {
        res.status(401).json({ message: 'Authentication required to access this file' });
        return;
      }
    }

    const data = Buffer.isBuffer(asset.data)
      ? asset.data
      : Buffer.from((asset.data as { buffer?: Buffer }).buffer ?? asset.data);
    const totalLength = data.length;
    const isSafeInline = SAFE_INLINE_MIME.test(asset.contentType);
    res.setHeader('Content-Type', isSafeInline ? asset.contentType : 'application/octet-stream');
    if (!isSafeInline || asset.isPrivate) {
      const safeName = (asset.originalName || 'download').replace(/[^a-zA-Z0-9._-]/g, '_');
      const disposition = asset.isPrivate && asset.contentType === 'application/pdf' ? 'inline' : 'attachment';
      res.setHeader('Content-Disposition', `${disposition}; filename="${safeName}"`);
    }
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', asset.isPrivate ? 'no-store' : 'public, max-age=31536000, immutable');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const rangeHeader = req.headers.range;
    if (rangeHeader && totalLength > 0) {
      const rangeMatch = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (rangeMatch) {
        const start = rangeMatch[1] ? parseInt(rangeMatch[1], 10) : Math.max(0, totalLength - parseInt(rangeMatch[2] || '0', 10));
        const end = rangeMatch[1] && rangeMatch[2]
          ? Math.min(parseInt(rangeMatch[2], 10), totalLength - 1)
          : totalLength - 1;

        if (Number.isNaN(start) || Number.isNaN(end) || start < 0 || start >= totalLength || end < start) {
          res.setHeader('Content-Range', `bytes */${totalLength}`);
          res.status(416).end();
          return;
        }

        const chunk = data.subarray(start, end + 1);
        res.status(206);
        res.setHeader('Content-Range', `bytes ${start}-${end}/${totalLength}`);
        res.setHeader('Content-Length', String(chunk.length));
        res.end(chunk);
        return;
      }
    }

    res.setHeader('Content-Length', String(totalLength));
    res.end(data);
  } catch (err) {
    console.error('getMedia error:', err);
    res.status(500).json({ message: 'Server error fetching media' });
  }
});

const uploadMediaMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  upload.array('files', 4)(req, res, (err: any) => {
    if (!err) {
      next();
      return;
    }
    if (err instanceof multer.MulterError) {
      const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
      res.status(status).json({ message: err.message });
      return;
    }
    res.status(400).json({ message: err?.message || 'Invalid file upload' });
  });
};

router.post('/', requireAuth, uploadMediaMiddleware, rejectUnsafePayload(), async (req: Request, res: Response): Promise<void> => {
  try {
    const files = req.files as Express.Multer.File[] | undefined;
    if (!files?.length) {
      res.status(400).json({ message: 'Upload at least one image or video file.' });
      return;
    }

    // Validate binary magic-byte signatures on every uploaded file (never trust client MIME headers alone)
    const verifiedFiles: Array<{ originalName: string; contentType: string; size: number; data: Buffer }> = [];
    for (const file of files) {
      const verifiedMime = detectSafeMediaMime(file.buffer);
      if (!verifiedMime) {
        res.status(400).json({
          message: `Unsupported or corrupted binary content in "${file.originalname}". Only genuine JPG, PNG, WEBP, GIF, MP4, MOV, WebM, and OGG files are allowed.`,
        });
        return;
      }
      verifiedFiles.push({
        originalName: sanitizeFilename(file.originalname, 'media.bin'),
        contentType: verifiedMime,
        size: file.size,
        data: file.buffer,
      });
    }

    const created = await MediaAsset.insertMany(verifiedFiles);

    res.status(201).json({
      media: created.map(asset => ({
        id: String(asset._id),
        url: `/api/media/${asset._id}`,
        type: asset.contentType.startsWith('video/') ? 'video' : 'image',
        title: asset.originalName.replace(/\.[^.]+$/, ''),
      })),
    });
  } catch (err) {
    console.error('uploadMedia error:', err);
    res.status(500).json({ message: safeDevDetail(err) || 'Server error uploading media' });
  }
});

router.delete('/:id', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const id = getId(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid media id' });
      return;
    }

    const deleted = await MediaAsset.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Media not found' });
      return;
    }

    res.json({ message: 'Media deleted' });
  } catch (err) {
    console.error('deleteMedia error:', err);
    res.status(500).json({ message: 'Server error deleting media' });
  }
});

export default router;
