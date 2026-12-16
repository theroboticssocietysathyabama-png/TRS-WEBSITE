import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { login, getCurrentSession, logout } from '../controllers/authController';
import { authenticate, requireRole } from '../middleware/requireAuth';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: () => (process.env.NODE_ENV === 'production' ? 20 : 60),
  message: { message: 'Too many login attempts, please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test' && process.env.ENABLE_TEST_RATE_LIMIT !== 'true',
});

/** POST /api/auth/login — public (sets HttpOnly cookie + CSRF token) */
router.post('/login', loginLimiter, login);

/** GET /api/auth/me — protected (verifies HttpOnly cookie + DB active/role/revocation) */
router.get('/me', authenticate, requireRole('admin', 'superadmin'), getCurrentSession);

/** POST /api/auth/logout — revokes session server-side & clears HttpOnly cookie */
router.post('/logout', logout);

export default router;
