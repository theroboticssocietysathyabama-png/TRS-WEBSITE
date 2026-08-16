import { Router } from 'express';
import { updateProfile, changePassword } from '../controllers/settingsController';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

/** PUT /api/settings/profile — protected */
router.put('/profile', requireAuth, updateProfile);

/** PUT /api/settings/change-password — protected */
router.put('/change-password', requireAuth, changePassword);

export default router;
