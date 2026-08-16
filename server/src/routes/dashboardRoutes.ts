import { Router } from 'express';
import { getStats } from '../controllers/dashboardController';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

/** GET /api/dashboard/stats — protected */
router.get('/stats', requireAuth, getStats);

export default router;
