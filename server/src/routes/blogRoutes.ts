import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth';
import {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} from '../controllers/blogController';

const router = Router();

// Public routes
router.get('/', getBlogs);
router.get('/:id', getBlogById);

// Protected Admin routes
router.post('/', requireAuth, createBlog);
router.put('/:id', requireAuth, updateBlog);
router.delete('/:id', requireAuth, deleteBlog);

export default router;
