import { Router } from 'express';
import { requireAuth, optionalAuth } from '../middleware/requireAuth';
import {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} from '../controllers/blogController';

const router = Router();

// Public routes (optionalAuth allows verified admin queries such as drafts)
router.get('/', optionalAuth, getBlogs);
router.get('/:id', optionalAuth, getBlogById);

// Protected Admin routes
router.post('/', requireAuth, createBlog);
router.put('/:id', requireAuth, updateBlog);
router.delete('/:id', requireAuth, deleteBlog);

export default router;
