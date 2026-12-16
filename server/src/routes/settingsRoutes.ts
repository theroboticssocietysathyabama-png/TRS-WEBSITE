import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { updateProfile, changePassword } from '../controllers/settingsController';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

const settingsMutationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: () => (process.env.NODE_ENV === 'production' ? 15 : 50),
  message: { message: 'Too many account security updates. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test' && process.env.ENABLE_TEST_RATE_LIMIT !== 'true',
});

/** PUT /api/settings/profile — protected */
router.put('/profile', requireAuth, settingsMutationLimiter, updateProfile);

/** PUT /api/settings/change-password — protected */
router.put('/change-password', requireAuth, settingsMutationLimiter, changePassword);

export default router;
