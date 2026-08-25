import { Router } from 'express';
import {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
  getMembersByDivision,
} from '../controllers/memberController';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

/* ── Public routes ── */
router.get('/', getMembers);
router.get('/division/:division', getMembersByDivision);
router.get('/team/:team', getMembersByDivision);
router.get('/:id', getMemberById);

/* ── Admin protected routes ── */
router.post('/', requireAuth, createMember);
router.put('/:id', requireAuth, updateMember);
router.delete('/:id', requireAuth, deleteMember);

export default router;
