import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Gallery from '../models/Gallery';
import GalleryImage from '../models/GalleryImage';
import Event from '../models/Event';
import { safeDevDetail } from '../utils/envConfig';
import { isSafeImageOrDataUrl } from '../utils/fileSignatures';

// Helper to generate unique IDs
const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

const MAX_GALLERY_URL_CHARS = 10 * 1024 * 1024; // Keep safely below MongoDB 16MB BSON document limit
const MAX_UPLOAD_BATCH_SIZE = 20;
const ALLOWED_CATEGORIES = new Set(['Photos', 'Posters', 'Certificates', 'Videos']);

function isSafeGalleryMediaUrl(val: unknown): val is string {
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed || trimmed.length > MAX_GALLERY_URL_CHARS) return false;
  // Explicitly disallow Base64 video strings in MongoDB GalleryImage documents (use multipart POST /api/media)
  if (/^data:video\//i.test(trimmed)) return false;
  return isSafeImageOrDataUrl(trimmed, 7 * 1024 * 1024);
}

// GET /api/gallery - Fetch all galleries with image count & statistics
export const getGalleries = async (req: Request, res: Response): Promise<void> => {
  try {
    const { month, year } = req.query;
    const [galleries, allImages, allEvents] = await Promise.all([
      Gallery.find().sort({ createdAt: -1 }).lean(),
      GalleryImage.find().select('galleryId url uploadedAt displayOrder').sort({ displayOrder: 1, uploadedAt: -1 }).lean(),
      Event.find().select('_id date').lean(),
    ]);

    const eventDateMap: Record<string, string> = {};
    allEvents.forEach(e => {
      if (e._id) {
        eventDateMap[String(e._id)] = e.date || '';
      }
    });

    const imagesByGallery = new Map<string, typeof allImages>();
    for (const img of allImages) {
      const list = imagesByGallery.get(img.galleryId);
      if (list) list.push(img);
      else imagesByGallery.set(img.galleryId, [img]);
    }

    let galleryData = galleries.map(g => {
      const images = imagesByGallery.get(g.galleryId) || [];
      const computedEventDate = g.eventDate || (g.eventId && eventDateMap[g.eventId] ? eventDateMap[g.eventId] : '') || new Date(g.createdAt).toISOString().slice(0, 10);
      return {
        ...g,
        eventDate: computedEventDate,
        imageCount: images.length,
        coverImage: g.coverImage || (images[0] ? images[0].url : ''),
      };
    });

    // Optional server-side month & year filtering (parse YYYY-MM-DD cleanly without timezone shift)
    if (month || year) {
      galleryData = galleryData.filter(g => {
        if (!g.eventDate) return false;
        const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(g.eventDate.trim());
        let itemYear: number;
        let itemMonth: number;
        if (isoMatch) {
          itemYear = parseInt(isoMatch[1], 10);
          itemMonth = parseInt(isoMatch[2], 10);
        } else {
          const d = new Date(g.eventDate);
          if (isNaN(d.getTime())) return false;
          itemYear = d.getUTCFullYear();
          itemMonth = d.getUTCMonth() + 1;
        }
        const matchMonth = month ? itemMonth === parseInt(String(month), 10) : true;
        const matchYear = year ? itemYear === parseInt(String(year), 10) : true;
        return matchMonth && matchYear;
      });
    }

    const totalStorageBytes = allImages.reduce((acc, img) => acc + (img.url ? img.url.length * 0.75 : 0), 0);

    res.json({
      galleries: galleryData,
      stats: {
        totalGalleries: galleries.length,
        totalImages: allImages.length,
        storageUsedMB: (totalStorageBytes / (1024 * 1024)).toFixed(2),
        recentlyUploadedCount: allImages.filter(i => {
          const diffDays = (Date.now() - new Date(i.uploadedAt).getTime()) / (1000 * 3600 * 24);
          return diffDays <= 7;
        }).length,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch galleries', details: safeDevDetail(error) });
  }
};

// GET /api/gallery/:eventId - Fetch gallery and images for a specific event
export const getGalleryByEvent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { eventId } = req.params;
    let gallery = await Gallery.findOne({ eventId: eventId as string }).lean();

    if (!gallery) {
      // Try searching gallery by galleryId or ID
      gallery = await Gallery.findOne({ galleryId: eventId as string }).lean();
    }

    let resolvedEventDate = gallery?.eventDate || '';
    if (!resolvedEventDate && gallery?.eventId) {
      const linkedEvent = await Event.findById(gallery.eventId).select('date').lean().catch(() => null);
      if (linkedEvent?.date) resolvedEventDate = linkedEvent.date;
    }

    const images = await GalleryImage.find({
      $or: [{ eventId: eventId as string }, { galleryId: gallery?.galleryId || eventId as string }],
    }).sort({ displayOrder: 1, uploadedAt: -1 }).lean();

    res.json({
      gallery: gallery ? {
        ...gallery,
        eventDate: resolvedEventDate || new Date(gallery.createdAt).toISOString().slice(0, 10),
      } : {
        galleryId: eventId,
        eventId,
        title: 'Event Gallery',
        eventDate: new Date().toISOString().slice(0, 10),
        createdAt: new Date(),
      },
      images,
      totalImages: images.length,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch event gallery', details: safeDevDetail(error) });
  }
};

// POST /api/gallery - Create a new gallery
export const createGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, eventDate, description, eventId, coverImage } = req.body;
    if (!title || typeof title !== 'string' || !title.trim()) {
      res.status(400).json({ error: 'Title is required' });
      return;
    }
    if (eventDate !== undefined && typeof eventDate !== 'string') {
      res.status(400).json({ error: 'eventDate must be a string' });
      return;
    }
    if (description !== undefined && typeof description !== 'string') {
      res.status(400).json({ error: 'description must be a string' });
      return;
    }
    if (eventId !== undefined && typeof eventId !== 'string') {
      res.status(400).json({ error: 'eventId must be a string' });
      return;
    }
    if (coverImage !== undefined && coverImage !== '' && !isSafeGalleryMediaUrl(coverImage)) {
      res.status(400).json({ error: 'coverImage must be a valid image URL or base64 raster image under 10MB' });
      return;
    }

    const safeEventId = typeof eventId === 'string' ? eventId.trim() : '';
    let finalEventDate = typeof eventDate === 'string' ? eventDate.trim() : '';
    if (!finalEventDate && safeEventId && mongoose.Types.ObjectId.isValid(safeEventId)) {
      const linkedEvent = await Event.findById(safeEventId).select('date').lean().catch(() => null);
      if (linkedEvent?.date) finalEventDate = linkedEvent.date;
    }

    const galleryId = generateId('gal');
    const newGallery = await Gallery.create({
      galleryId,
      title: title.trim(),
      eventDate: finalEventDate || new Date().toISOString().slice(0, 10),
      description: typeof description === 'string' ? description : '',
      eventId: safeEventId,
      coverImage: typeof coverImage === 'string' ? coverImage.trim() : '',
      createdAt: new Date(),
    });

    res.status(201).json(newGallery);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create gallery', details: safeDevDetail(error) });
  }
};

// PUT /api/gallery/:galleryId - Update gallery details
export const updateGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const { galleryId } = req.params;
    const { title, eventDate, description, eventId, coverImage } = req.body;

    if (coverImage !== undefined && coverImage !== '' && !isSafeGalleryMediaUrl(coverImage)) {
      res.status(400).json({ error: 'coverImage must be a valid image URL or base64 raster image under 10MB' });
      return;
    }

    const gallery = await Gallery.findOneAndUpdate(
      { galleryId: galleryId as string },
      {
        ...(typeof title === 'string' && title.trim() && { title: title.trim() }),
        ...(typeof eventDate === 'string' && { eventDate }),
        ...(typeof description === 'string' && { description }),
        ...(typeof eventId === 'string' && { eventId }),
        ...(typeof coverImage === 'string' && { coverImage: coverImage.trim() }),
      },
      { returnDocument: 'after', runValidators: true }
    );

    if (!gallery) {
      res.status(404).json({ error: 'Gallery not found' });
      return;
    }

    res.json(gallery);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update gallery', details: safeDevDetail(error) });
  }
};

// DELETE /api/gallery/:galleryId - Delete gallery and associated images
export const deleteGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const { galleryId } = req.params;

    const gallery = await Gallery.findOneAndDelete({ galleryId: galleryId as string });
    if (!gallery) {
      res.status(404).json({ error: 'Gallery not found' });
      return;
    }

    // Delete associated images
    await GalleryImage.deleteMany({ galleryId: galleryId as string });

    res.json({ message: 'Gallery and images deleted successfully', galleryId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete gallery', details: safeDevDetail(error) });
  }
};

// POST /api/gallery/upload - Upload single or multiple images
export const uploadImages = async (req: Request, res: Response): Promise<void> => {
  try {
    const { images, galleryId, eventId, eventDate, uploadedBy } = req.body;

    if (!Array.isArray(images) || images.length === 0) {
      res.status(400).json({ error: 'At least one image is required' });
      return;
    }
    if (images.length > MAX_UPLOAD_BATCH_SIZE) {
      res.status(400).json({ error: `A maximum of ${MAX_UPLOAD_BATCH_SIZE} items may be uploaded per request` });
      return;
    }
    if (galleryId !== undefined && typeof galleryId !== 'string') {
      res.status(400).json({ error: 'galleryId must be a string' });
      return;
    }
    if (eventId !== undefined && typeof eventId !== 'string') {
      res.status(400).json({ error: 'eventId must be a string' });
      return;
    }
    if (eventDate !== undefined && typeof eventDate !== 'string') {
      res.status(400).json({ error: 'eventDate must be a string' });
      return;
    }

    for (let i = 0; i < images.length; i++) {
      const item = images[i];
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        res.status(400).json({ error: `Image at index ${i} must be an object` });
        return;
      }
      const candidateUrl = item.url ?? item.src;
      if (!isSafeGalleryMediaUrl(candidateUrl)) {
        res.status(400).json({
          error: `Image at index ${i} has an invalid or oversized media URL (max 10MB encoded; use multipart /api/media for videos)`,
        });
        return;
      }
      if (item.thumbnail !== undefined && item.thumbnail !== '' && !isSafeGalleryMediaUrl(item.thumbnail)) {
        res.status(400).json({ error: `Image at index ${i} has an invalid thumbnail URL` });
        return;
      }
      if (item.category !== undefined && (typeof item.category !== 'string' || !ALLOWED_CATEGORIES.has(item.category))) {
        res.status(400).json({ error: `Image at index ${i} has an invalid category` });
        return;
      }
    }

    const uploader = (req as any).user?.name || (typeof uploadedBy === 'string' && uploadedBy.trim()) || 'TRS Admin';
    const targetGalleryId = (typeof galleryId === 'string' && galleryId.trim()) ? galleryId.trim() : generateId('gal');
    const safeEventId = typeof eventId === 'string' ? eventId.trim() : '';

    // Ensure target gallery exists (even when galleryId was auto-generated)
    let gallery = await Gallery.findOne({ galleryId: targetGalleryId });
    if (!gallery) {
      let resolvedDate = typeof eventDate === 'string' ? eventDate.trim() : '';
      if (!resolvedDate && safeEventId && mongoose.Types.ObjectId.isValid(safeEventId)) {
        const linkedEvent = await Event.findById(safeEventId).select('date').lean().catch(() => null);
        if (linkedEvent?.date) resolvedDate = linkedEvent.date;
      }

      gallery = await Gallery.create({
        galleryId: targetGalleryId,
        title: 'New Event Gallery',
        eventId: safeEventId,
        eventDate: resolvedDate || new Date().toISOString().slice(0, 10),
        createdAt: new Date(),
      });
    }

    const createdImages = [];

    for (let i = 0; i < images.length; i++) {
      const item = images[i];
      const imageId = generateId('img');
      const itemUrl = (item.url || item.src).trim();
      const itemThumb = typeof item.thumbnail === 'string' ? item.thumbnail.trim() : '';
      const parsedTags = Array.isArray(item.tags)
        ? item.tags.filter((t: unknown) => typeof t === 'string').map((t: string) => t.trim()).filter(Boolean)
        : typeof item.tags === 'string'
        ? item.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
        : [];
      const itemEventId = typeof item.eventId === 'string' && item.eventId.trim()
        ? item.eventId.trim()
        : gallery.eventId || safeEventId;

      const newImg = await GalleryImage.create({
        imageId,
        galleryId: targetGalleryId,
        eventId: itemEventId,
        title: typeof item.title === 'string' && item.title.trim() ? item.title.trim() : `Image ${Date.now()}_${i + 1}`,
        caption: typeof item.caption === 'string' ? item.caption : '',
        url: itemUrl,
        thumbnail: itemThumb,
        category: typeof item.category === 'string' && ALLOWED_CATEGORIES.has(item.category) ? item.category : 'Photos',
        tags: parsedTags,
        uploadedBy: uploader,
        uploadedAt: new Date(),
        displayOrder: typeof item.displayOrder === 'number' && Number.isFinite(item.displayOrder) ? item.displayOrder : i,
      });

      createdImages.push(newImg);
    }

    // Update gallery cover image if empty
    if (gallery && !gallery.coverImage && createdImages[0]) {
      gallery.coverImage = createdImages[0].url;
      await gallery.save();
    }

    res.status(201).json({
      message: `${createdImages.length} images uploaded successfully`,
      images: createdImages,
      galleryId: targetGalleryId,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload images', details: safeDevDetail(error) });
  }
};

// PUT /api/gallery/image/:id - Edit image details
export const updateImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, caption, category, tags, eventId, galleryId, displayOrder, url } = req.body;

    if (category !== undefined && (typeof category !== 'string' || !ALLOWED_CATEGORIES.has(category))) {
      res.status(400).json({ error: 'Invalid image category' });
      return;
    }
    if (url !== undefined && !isSafeGalleryMediaUrl(url)) {
      res.status(400).json({ error: 'Invalid or oversized image URL' });
      return;
    }

    const parsedUpdateTags = Array.isArray(tags)
      ? tags.filter((t: unknown) => typeof t === 'string').map((t: string) => t.trim()).filter(Boolean)
      : typeof tags === 'string'
      ? tags.split(',').map((t: string) => t.trim()).filter(Boolean)
      : undefined;

    const image = await GalleryImage.findOneAndUpdate(
      { imageId: id as string },
      {
        ...(typeof title === 'string' && title.trim() && { title: title.trim() }),
        ...(typeof caption === 'string' && { caption }),
        ...(typeof category === 'string' && category && { category }),
        ...(parsedUpdateTags !== undefined && { tags: parsedUpdateTags }),
        ...(typeof eventId === 'string' && { eventId }),
        ...(typeof galleryId === 'string' && { galleryId }),
        ...(typeof displayOrder === 'number' && Number.isFinite(displayOrder) && { displayOrder }),
        ...(typeof url === 'string' && url.trim() && { url: url.trim() }),
      },
      { returnDocument: 'after', runValidators: true }
    );

    if (!image) {
      res.status(404).json({ error: 'Image not found' });
      return;
    }

    res.json(image);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update image', details: safeDevDetail(error) });
  }
};

// DELETE /api/gallery/image/:id - Delete single image
export const deleteImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const image = await GalleryImage.findOneAndDelete({ imageId: id as string });
    if (!image) {
      res.status(404).json({ error: 'Image not found' });
      return;
    }

    if (image.galleryId) {
      const gallery = await Gallery.findOne({ galleryId: image.galleryId });
      if (gallery && gallery.coverImage === image.url) {
        const nextImg = await GalleryImage.findOne({ galleryId: image.galleryId }).sort({ displayOrder: 1, uploadedAt: -1 });
        gallery.coverImage = nextImg ? nextImg.url : '';
        await gallery.save();
      }
    }

    res.json({ message: 'Image deleted successfully', imageId: id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete image', details: safeDevDetail(error) });
  }
};

// POST /api/gallery/bulk-delete - Delete multiple images
export const bulkDeleteImages = async (req: Request, res: Response): Promise<void> => {
  try {
    const { imageIds } = req.body;
    if (!Array.isArray(imageIds) || imageIds.length === 0 || !imageIds.every(id => typeof id === 'string' && id.trim().length > 0)) {
      res.status(400).json({ error: 'imageIds must be a non-empty array of string IDs' });
      return;
    }

    const imagesToDelete = await GalleryImage.find({ imageId: { $in: imageIds } }).lean();
    await GalleryImage.deleteMany({ imageId: { $in: imageIds } });

    const affectedGalleryIds = Array.from(new Set(imagesToDelete.map(img => img.galleryId).filter(Boolean)));
    const deletedUrls = new Set(imagesToDelete.map(img => img.url));
    for (const galId of affectedGalleryIds) {
      const gallery = await Gallery.findOne({ galleryId: galId });
      if (gallery && gallery.coverImage && deletedUrls.has(gallery.coverImage)) {
        const nextImg = await GalleryImage.findOne({ galleryId: galId }).sort({ displayOrder: 1, uploadedAt: -1 });
        gallery.coverImage = nextImg ? nextImg.url : '';
        await gallery.save();
      }
    }

    res.json({ message: `${imageIds.length} images deleted successfully`, imageIds });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete selected images', details: safeDevDetail(error) });
  }
};

// POST /api/gallery/bulk-move - Move multiple images to a target gallery
export const bulkMoveImages = async (req: Request, res: Response): Promise<void> => {
  try {
    const { imageIds, targetGalleryId } = req.body;
    if (
      !Array.isArray(imageIds) ||
      imageIds.length === 0 ||
      !imageIds.every(id => typeof id === 'string' && id.trim().length > 0) ||
      typeof targetGalleryId !== 'string' ||
      !targetGalleryId.trim()
    ) {
      res.status(400).json({ error: 'Non-empty string imageIds array and string targetGalleryId are required' });
      return;
    }

    const targetGallery = await Gallery.findOne({ galleryId: targetGalleryId });
    if (!targetGallery) {
      res.status(404).json({ error: 'Target gallery not found' });
      return;
    }

    const movedImages = await GalleryImage.find({ imageId: { $in: imageIds } }).lean();
    await GalleryImage.updateMany(
      { imageId: { $in: imageIds } },
      { $set: { galleryId: targetGalleryId, eventId: targetGallery.eventId || '' } },
      { runValidators: true }
    );

    // Refresh coverImage on affected source galleries if their cover was moved out
    const sourceGalleryIds = Array.from(
      new Set(movedImages.map(img => img.galleryId).filter(id => id && id !== targetGalleryId))
    );
    const movedUrls = new Set(movedImages.map(img => img.url));
    for (const srcGalId of sourceGalleryIds) {
      const srcGal = await Gallery.findOne({ galleryId: srcGalId });
      if (srcGal && srcGal.coverImage && movedUrls.has(srcGal.coverImage)) {
        const nextImg = await GalleryImage.findOne({ galleryId: srcGalId }).sort({ displayOrder: 1, uploadedAt: -1 });
        srcGal.coverImage = nextImg ? nextImg.url : '';
        await srcGal.save();
      }
    }

    if (!targetGallery.coverImage && movedImages[0]) {
      targetGallery.coverImage = movedImages[0].url;
      await targetGallery.save();
    }

    res.json({ message: `${imageIds.length} images moved to gallery ${targetGalleryId}`, imageIds, targetGalleryId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to move images', details: safeDevDetail(error) });
  }
};
