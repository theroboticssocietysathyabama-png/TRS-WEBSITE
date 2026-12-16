import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import {
  submitJoinRequest,
  getJoinRequests,
  getRecruitmentStatus,
  toggleRecruitmentStatus,
} from '../controllers/joinController';
import { requireAuth } from '../middleware/requireAuth';
import { rejectUnsafePayload } from '../utils/requestSanitizer';

const router = Router();

const ALLOWED_RESUME_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
  '',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 }, // 10MB limit
  fileFilter(_req, file, cb) {
    const allowedExt = /\.(pdf|doc|docx)$/i;
    const mime = (file.mimetype || '').toLowerCase();
    if (allowedExt.test(file.originalname) && ALLOWED_RESUME_MIMES.has(mime)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, and DOCX files are allowed for resumes.'));
    }
  },
});

const joinLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Limit each IP to 10 join requests per hour
  message: { message: 'Too many join requests from this IP, please try again after an hour.' },
  standardHeaders: true,
  legacyHeaders: false,
});

/** GET /api/join-requests/status — public */
router.get('/status', getRecruitmentStatus);

/** PUT /api/join-requests/status — protected (admin) */
router.put('/status', requireAuth, toggleRecruitmentStatus);

const uploadResumeMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  upload.single('resume')(req, res, (err: any) => {
    if (!err) {
      next();
      return;
    }
    if (err instanceof multer.MulterError) {
      const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
      res.status(status).json({ message: err.message });
      return;
    }
    res.status(400).json({ message: err?.message || 'Invalid resume file upload' });
  });
};

/** POST /api/join-requests — public */
router.post(
  '/',
  joinLimiter,
  uploadResumeMiddleware,
  rejectUnsafePayload({ allowedStringArrayFields: ['teams', 'teams[]'] }),
  submitJoinRequest
);

/** GET /api/join-requests — protected (admin) */
router.get('/', requireAuth, getJoinRequests);

export default router;
