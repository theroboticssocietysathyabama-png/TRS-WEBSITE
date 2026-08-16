import { Router } from 'express';
import { getBadges, assignBadge, deleteBadge, clearAllBadges } from '../controllers/badgeController';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

router.get('/', getBadges);
router.post('/assign', requireAuth, assignBadge);
router.delete('/clear', requireAuth, clearAllBadges);
router.delete('/:id', requireAuth, deleteBadge);

export default router;
