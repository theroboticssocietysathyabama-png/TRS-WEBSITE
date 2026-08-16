import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { submitJoinRequest, getJoinRequests } from '../controllers/joinController';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

const joinLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // Limit each IP to 3 join requests per `window`
  message: { message: 'Too many join requests from this IP, please try again after an hour' },
  standardHeaders: true,
  legacyHeaders: false,
});

/** POST /api/join-requests — public */
router.post('/', joinLimiter, submitJoinRequest);

/** GET /api/join-requests — protected */
router.get('/', requireAuth, getJoinRequests);

export default router;
