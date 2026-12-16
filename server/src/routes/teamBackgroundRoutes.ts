import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { requireAuth } from '../middleware/requireAuth';
import { rejectUnsafePayload } from '../utils/requestSanitizer';
import {
  getTeamBackground,
  streamTeamBackgroundImage,
  uploadTeamBackgroundImage,
  updateTeamBackground,
  restoreDefaultTeamBackground,
  deleteTeamBackground,
} from '../controllers/teamBackgroundController';

const router = Router();

const multerInstance = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024, files: 1 },
  fileFilter(_req, file, cb) {
    if (/^image\/(jpeg|jpg|png|webp)$/i.test(file.mimetype)) {
      cb(null, true);
      return;
    }
    cb(new Error('Only image files (JPG, PNG, WEBP) are allowed.'));
  },
});

const uploadMiddleware = (req: Request, res: Response, next: NextFunction) => {
  multerInstance.any()(req, res, (err: any) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          res.status(413).json({ error: 'File too large. Maximum allowed size is 15MB.' });
          return;
        }
        res.status(400).json({ error: `Upload error: ${err.message}` });
        return;
      }
      res.status(400).json({ error: err.message || 'Invalid upload' });
      return;
    }
    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
      req.file = req.files[0];
    }
    next();
  });
};

// Dispatcher for POST /: if file is attached, upload image; otherwise update settings
const handlePostOrUpload = (req: Request, res: Response): Promise<void> => {
  if (req.file || (req.files && Array.isArray(req.files) && req.files.length > 0) || req.body?.image || req.body?.file) {
    return uploadTeamBackgroundImage(req, res);
  }
  return updateTeamBackground(req, res);
};

// Public Endpoints
router.get('/', getTeamBackground);
router.get('/image', streamTeamBackgroundImage);
router.get('/stream', streamTeamBackgroundImage);

// Admin-Protected Mutation Endpoints
router.post('/upload', requireAuth, uploadMiddleware, rejectUnsafePayload(), uploadTeamBackgroundImage);
router.put('/upload', requireAuth, uploadMiddleware, rejectUnsafePayload(), uploadTeamBackgroundImage);
router.post('/', requireAuth, uploadMiddleware, rejectUnsafePayload(), handlePostOrUpload);
router.put('/', requireAuth, uploadMiddleware, rejectUnsafePayload(), updateTeamBackground);
router.post('/restore-default', requireAuth, restoreDefaultTeamBackground);
router.post('/restore', requireAuth, restoreDefaultTeamBackground);
router.delete('/', requireAuth, deleteTeamBackground);
router.post('/remove', requireAuth, deleteTeamBackground);
router.post('/delete', requireAuth, deleteTeamBackground);

export default router;