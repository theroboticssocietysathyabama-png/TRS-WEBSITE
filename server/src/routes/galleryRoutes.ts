import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth';
import {
  getGalleries,
  getGalleryByEvent,
  createGallery,
  updateGallery,
  deleteGallery,
  uploadImages,
  updateImage,
  deleteImage,
  bulkDeleteImages,
  bulkMoveImages,
} from '../controllers/galleryController';

const router = Router();

// Public View Routes
router.get('/', getGalleries);
router.get('/:eventId', getGalleryByEvent);

// Protected Admin Operations
router.post('/', requireAuth, createGallery);
router.put('/:galleryId', requireAuth, updateGallery);
router.delete('/:galleryId', requireAuth, deleteGallery);

router.post('/upload', requireAuth, uploadImages);
router.put('/image/:id', requireAuth, updateImage);
router.delete('/image/:id', requireAuth, deleteImage);
router.post('/bulk-delete', requireAuth, bulkDeleteImages);
router.post('/bulk-move', requireAuth, bulkMoveImages);

export default router;
