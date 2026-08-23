import { Router } from 'express';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import {
  submitJoinRequest,
  getJoinRequests,
  getRecruitmentStatus,
  toggleRecruitmentStatus,
} from '../controllers/joinController';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter(_req, file, cb) {
    const allowedExt = /\.(pdf|doc|docx)$/i;
    if (allowedExt.test(file.originalname)) {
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

/** POST /api/join-requests — public */
router.post('/', joinLimiter, upload.single('resume'), submitJoinRequest);

/** GET /api/join-requests — protected (admin) */
router.get('/', requireAuth, getJoinRequests);

export default router;
