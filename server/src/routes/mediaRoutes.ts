import { Router, Request, Response } from 'express';
import multer from 'multer';
import mongoose from 'mongoose';
import MediaAsset from '../models/MediaAsset';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    if (/^(image|video)\//.test(file.mimetype)) {
      cb(null, true);
      return;
    }
    cb(new Error('Only image and video uploads are allowed.'));
  },
});

function getId(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? '' : value ?? '';
}

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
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

    res.setHeader('Content-Type', asset.contentType);
    res.setHeader('Content-Length', String(asset.size));
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    const data = Buffer.isBuffer(asset.data)
      ? asset.data
      : Buffer.from((asset.data as { buffer?: Buffer }).buffer ?? asset.data);
    res.end(data);
  } catch (err) {
    console.error('getMedia error:', err);
    res.status(500).json({ message: 'Server error fetching media' });
  }
});

router.post('/', requireAuth, upload.array('files', 12), async (req: Request, res: Response): Promise<void> => {
  try {
    const files = req.files as Express.Multer.File[] | undefined;
    if (!files?.length) {
      res.status(400).json({ message: 'Upload at least one image or video file.' });
      return;
    }

    const created = await MediaAsset.insertMany(files.map(file => ({
      originalName: file.originalname,
      contentType: file.mimetype,
      size: file.size,
      data: file.buffer,
    })));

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
    res.status(500).json({ message: (err as Error).message || 'Server error uploading media' });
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
