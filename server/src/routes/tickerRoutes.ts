import { Router } from 'express';
import {
  getActiveTickers,
  getAllTickers,
  createTicker,
  updateTicker,
  toggleTickerStatus,
  deleteTicker,
} from '../controllers/tickerController';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

router.get('/', getActiveTickers);
router.get('/admin', requireAuth, getAllTickers);
router.post('/', requireAuth, createTicker);
router.put('/:id', requireAuth, updateTicker);
router.put('/:id/toggle', requireAuth, toggleTickerStatus);
router.delete('/:id', requireAuth, deleteTicker);

export default router;
