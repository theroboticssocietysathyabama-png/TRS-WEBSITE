import { Request, Response } from 'express';
import Gallery from '../models/Gallery';
import GalleryImage from '../models/GalleryImage';
import Event from '../models/Event';
import { safeDevDetail } from '../utils/envConfig';

// Helper to generate unique IDs
const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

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

    // Optional server-side month & year filtering
    if (month || year) {
      galleryData = galleryData.filter(g => {
        if (!g.eventDate) return false;
        const d = new Date(g.eventDate);
        if (isNaN(d.getTime())) return false;
        const matchMonth = month ? (d.getMonth() + 1) === parseInt(String(month), 10) : true;
        const matchYear = year ? d.getFullYear() === parseInt(String(year), 10) : true;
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
    if (!title || typeof title !== 'string') {
      res.status(400).json({ error: 'Title is required' });
      return;
    }

    let finalEventDate = eventDate || '';
    if (!finalEventDate && eventId) {
      const linkedEvent = await Event.findById(eventId).catch(() => null);
      if (linkedEvent?.date) finalEventDate = linkedEvent.date;
    }

    const galleryId = generateId('gal');
    const newGallery = await Gallery.create({
      galleryId,
      title: title.trim(),
      eventDate: finalEventDate || new Date().toISOString().slice(0, 10),
      description: description || '',
      eventId: eventId || '',
      coverImage: coverImage || '',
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

    const gallery = await Gallery.findOneAndUpdate(
      { galleryId: galleryId as string },
      {
        ...(title && { title: title.trim() }),
        ...(eventDate !== undefined && { eventDate }),
        ...(description !== undefined && { description }),
        ...(eventId !== undefined && { eventId }),
        ...(coverImage !== undefined && { coverImage }),
      },
      { new: true }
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

    const invalidIdx = images.findIndex((item: any) => !item || typeof (item.url || item.src) !== 'string' || !(item.url || item.src).trim());
    if (invalidIdx !== -1) {
      res.status(400).json({ error: `Image at index ${invalidIdx} is missing a valid url` });
      return;
    }

    const uploader = (req as any).user?.name || uploadedBy || 'TRS Admin';
    const targetGalleryId = galleryId || generateId('gal');

    // Ensure target gallery exists
    let gallery = await Gallery.findOne({ galleryId: targetGalleryId });
    if (!gallery && galleryId) {
      let resolvedDate = eventDate || '';
      if (!resolvedDate && eventId) {
        const linkedEvent = await Event.findById(eventId).catch(() => null);
        if (linkedEvent?.date) resolvedDate = linkedEvent.date;
      }

      gallery = await Gallery.create({
        galleryId: targetGalleryId,
        title: 'New Event Gallery',
        eventId: eventId || '',
        eventDate: resolvedDate || new Date().toISOString().slice(0, 10),
        createdAt: new Date(),
      });
    }

    const createdImages = [];

    for (let i = 0; i < images.length; i++) {
      const item = images[i];
      const imageId = generateId('img');

      const newImg = await GalleryImage.create({
        imageId,
        galleryId: targetGalleryId,
        eventId: item.eventId || eventId || '',
        title: item.title || `Image ${Date.now()}_${i + 1}`,
        caption: item.caption || '',
        url: item.url || item.src,
        thumbnail: item.thumbnail || item.url || item.src,
        category: item.category || 'Photos',
        tags: Array.isArray(item.tags) ? item.tags : item.tags ? item.tags.split(',').map((t: string) => t.trim()) : [],
        uploadedBy: uploader,
        uploadedAt: new Date(),
        displayOrder: item.displayOrder ?? i,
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

    const image = await GalleryImage.findOneAndUpdate(
      { imageId: id as string },
      {
        ...(title && { title: title.trim() }),
        ...(caption !== undefined && { caption }),
        ...(category && { category }),
        ...(tags !== undefined && { tags: Array.isArray(tags) ? tags : tags.split(',').map((t: string) => t.trim()) }),
        ...(eventId !== undefined && { eventId }),
        ...(galleryId !== undefined && { galleryId }),
        ...(displayOrder !== undefined && { displayOrder }),
        ...(url && { url, thumbnail: url }),
      },
      { new: true }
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
    if (!Array.isArray(imageIds) || imageIds.length === 0) {
      res.status(400).json({ error: 'imageIds array is required' });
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
    if (!Array.isArray(imageIds) || imageIds.length === 0 || !targetGalleryId) {
      res.status(400).json({ error: 'Non-empty imageIds array and targetGalleryId are required' });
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
      { $set: { galleryId: targetGalleryId } }
    );

    if (!targetGallery.coverImage && movedImages[0]) {
      targetGallery.coverImage = movedImages[0].url;
      await targetGallery.save();
    }

    res.json({ message: `${imageIds.length} images moved to gallery ${targetGalleryId}`, imageIds, targetGalleryId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to move images', details: safeDevDetail(error) });
  }
};
