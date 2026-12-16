import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Gallery from '../models/Gallery';
import GalleryImage from '../models/GalleryImage';
import Event from '../models/Event';
import MediaAsset from '../models/MediaAsset';
import Blog from '../models/Blog';
import Member from '../models/Member';
import SiteData from '../models/SiteData';
import TeamBackground from '../models/TeamBackground';
import JoinRequest from '../models/JoinRequest';
import { safeDevDetail } from '../utils/envConfig';
import { isSafeImageOrDataUrl } from '../utils/fileSignatures';

// Helper to generate unique IDs
const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

const MAX_GALLERY_URL_CHARS = 10 * 1024 * 1024; // Keep safely below MongoDB 16MB BSON document limit
const MAX_UPLOAD_BATCH_SIZE = 20;
const ALLOWED_CATEGORIES = new Set(['Photos', 'Posters', 'Certificates', 'Videos']);
const MEDIA_ASSET_PATH_REGEX = /\/api\/media\/([a-f0-9]{24})(?=[^a-f0-9]|$)/i;

function extractMediaAssetIdsFromValue(value: unknown, out: Set<string>): void {
  if (typeof value !== 'string' || !value.includes('/api/media/')) return;
  const regex = new RegExp(MEDIA_ASSET_PATH_REGEX.source, 'gi');
  for (const match of value.matchAll(regex)) {
    const id = match[1]?.toLowerCase();
    if (id && mongoose.Types.ObjectId.isValid(id)) {
      out.add(id);
    }
  }
}

function extractMediaAssetIds(urls: Array<unknown>): string[] {
  const ids = new Set<string>();
  for (const url of urls) {
    extractMediaAssetIdsFromValue(url, ids);
  }
  return Array.from(ids);
}

function getInlineDataUrlBytes(val?: string | null): number {
  if (typeof val !== 'string' || !val.startsWith('data:')) return 0;
  const base64MarkerIndex = val.indexOf('base64,');
  if (base64MarkerIndex !== -1) {
    const b64 = val.slice(base64MarkerIndex + 7).replace(/\s+/g, '');
    if (!b64) return 0;
    const padding = b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0;
    return Math.max(0, Math.floor((b64.length * 3) / 4) - padding);
  }
  return Buffer.byteLength(val, 'utf8');
}

/**
 * Find which candidate MediaAsset ObjectIds are still referenced anywhere in the database.
 * Never swallows query failures so a transient read error cannot misclassify a live asset as unreferenced.
 */
async function collectReferencedMediaAssetIds(candidateIds: string[]): Promise<Set<string>> {
  const referenced = new Set<string>();
  if (candidateIds.length === 0) return referenced;

  const candidateSet = new Set(candidateIds.map((id) => id.toLowerCase()));
  const escapedIds = candidateIds.map((id) => id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const refRegex = new RegExp(`/api/media/(?:${escapedIds.join('|')})(?=[^a-f0-9]|$)`, 'i');

  const [galleryImages, galleries, blogs, members, events, backgrounds, joinRequests, siteDataDocs] =
    await Promise.all([
      GalleryImage.find({ $or: [{ url: refRegex }, { thumbnail: refRegex }] })
        .select('url thumbnail')
        .lean(),
      Gallery.find({ coverImage: refRegex }).select('coverImage').lean(),
      Blog.find({
        $or: [{ featuredImage: refRegex }, { authorPhoto: refRegex }, { 'authors.authorPhoto': refRegex }],
      })
        .select('featuredImage authorPhoto authors.authorPhoto')
        .lean(),
      Member.find({ photo: refRegex }).select('photo').lean(),
      Event.find({ 'coordinators.photo': refRegex }).select('coordinators.photo').lean(),
      TeamBackground.find({ $or: [{ imageUrl: refRegex }, { 'backgroundImage.url': refRegex }] })
        .select('imageUrl backgroundImage.url')
        .lean(),
      JoinRequest.find({ resumeUrl: refRegex }).select('resumeUrl').lean(),
      SiteData.find().select('value').lean(),
    ]);

  const found = new Set<string>();
  for (const img of galleryImages || []) {
    extractMediaAssetIdsFromValue(img?.url, found);
    extractMediaAssetIdsFromValue(img?.thumbnail, found);
  }
  for (const gal of galleries || []) {
    extractMediaAssetIdsFromValue(gal?.coverImage, found);
  }
  for (const blog of blogs || []) {
    extractMediaAssetIdsFromValue(blog?.featuredImage, found);
    extractMediaAssetIdsFromValue(blog?.authorPhoto, found);
    if (Array.isArray(blog?.authors)) {
      for (const author of blog.authors) {
        extractMediaAssetIdsFromValue(author?.authorPhoto, found);
      }
    }
  }
  for (const member of members || []) {
    extractMediaAssetIdsFromValue(member?.photo, found);
  }
  for (const ev of events || []) {
    if (Array.isArray(ev?.coordinators)) {
      for (const coord of ev.coordinators) {
        extractMediaAssetIdsFromValue(coord?.photo, found);
      }
    }
  }
  for (const bg of backgrounds || []) {
    extractMediaAssetIdsFromValue(bg?.imageUrl, found);
    extractMediaAssetIdsFromValue(bg?.backgroundImage?.url, found);
  }
  for (const reqDoc of joinRequests || []) {
    extractMediaAssetIdsFromValue(reqDoc?.resumeUrl, found);
  }
  for (const siteDoc of siteDataDocs || []) {
    if (siteDoc?.value !== undefined) {
      extractMediaAssetIdsFromValue(
        typeof siteDoc.value === 'string' ? siteDoc.value : JSON.stringify(siteDoc.value),
        found
      );
    }
  }

  for (const id of found) {
    if (candidateSet.has(id)) {
      referenced.add(id);
    }
  }
  return referenced;
}

/**
 * Delete MediaAsset documents referenced by the provided URLs only when zero remaining DB documents point to them.
 */
async function deleteUnreferencedMediaAssets(urls: Array<unknown>): Promise<string[]> {
  const candidateIds = extractMediaAssetIds(urls);
  if (candidateIds.length === 0) return [];

  try {
    const referencedIds = await collectReferencedMediaAssetIds(candidateIds);
    const unreferencedIds = candidateIds.filter((id) => !referencedIds.has(id));
    if (unreferencedIds.length === 0) return [];

    await MediaAsset.deleteMany({
      _id: { $in: unreferencedIds.map((id) => new mongoose.Types.ObjectId(id)) },
      isPrivate: { $ne: true },
    });
    return unreferencedIds;
  } catch (err) {
    console.error('[Gallery] Preserved candidate MediaAssets because reference verification failed:', err);
    return [];
  }
}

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
      GalleryImage.find().select('galleryId url thumbnail uploadedAt displayOrder').sort({ displayOrder: 1, uploadedAt: -1 }).lean(),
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

    const inlineImgUrlSet = new Set<string>();
    let inlineMediaBytes = 0;
    for (const img of allImages) {
      const urlBytes = getInlineDataUrlBytes(img.url);
      inlineMediaBytes += urlBytes;
      if (typeof img.url === 'string' && urlBytes > 0) {
        inlineImgUrlSet.add(img.url);
      }
      if (typeof img.thumbnail === 'string' && img.thumbnail !== img.url) {
        const thumbBytes = getInlineDataUrlBytes(img.thumbnail);
        inlineMediaBytes += thumbBytes;
        if (thumbBytes > 0) {
          inlineImgUrlSet.add(img.thumbnail);
        }
      }
    }
    for (const g of galleries) {
      if (typeof g.coverImage === 'string' && !inlineImgUrlSet.has(g.coverImage)) {
        const coverBytes = getInlineDataUrlBytes(g.coverImage);
        if (coverBytes > 0) {
          inlineMediaBytes += coverBytes;
          inlineImgUrlSet.add(g.coverImage);
        }
      }
    }
    const referencedMediaIds = extractMediaAssetIds([
      ...allImages.flatMap((img) => [img.url, img.thumbnail]),
      ...galleries.map((g) => g.coverImage),
    ]);
    let storedAssetBytes = 0;
    if (referencedMediaIds.length > 0) {
      const assets = await MediaAsset.find({
        _id: { $in: referencedMediaIds.map((id) => new mongoose.Types.ObjectId(id)) },
      })
        .select('size')
        .lean();
      storedAssetBytes = (assets || []).reduce(
        (acc, asset) => acc + (typeof asset?.size === 'number' && asset.size > 0 ? asset.size : 0),
        0
      );
    }
    const totalStorageBytes = inlineMediaBytes + storedAssetBytes;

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

// GET /api/gallery/:eventId - Fetch gallery and images for a specific event or galleryId
export const getGalleryByEvent = async (req: Request, res: Response): Promise<void> => {
  try {
    const rawId = typeof req.params.eventId === 'string' ? req.params.eventId.trim() : '';
    if (!rawId) {
      res.status(400).json({ error: 'Gallery or event identifier is required' });
      return;
    }

    let gallery = await Gallery.findOne({ eventId: rawId }).lean();

    if (!gallery) {
      gallery = await Gallery.findOne({ galleryId: rawId }).lean();
    }

    if (!gallery && mongoose.Types.ObjectId.isValid(rawId)) {
      gallery = await Gallery.findOne({ _id: rawId }).lean();
    }

    const imageFilter = gallery
      ? { $or: [{ eventId: rawId }, { galleryId: gallery.galleryId }] }
      : { $or: [{ eventId: rawId }, { galleryId: rawId }] };

    const images = await GalleryImage.find(imageFilter)
      .sort({ displayOrder: 1, uploadedAt: -1 })
      .lean();

    if (!gallery && images.length === 0) {
      res.status(404).json({ error: 'Gallery not found', galleryId: rawId });
      return;
    }

    let resolvedEventDate = gallery?.eventDate || '';
    if (!resolvedEventDate && gallery?.eventId && mongoose.Types.ObjectId.isValid(gallery.eventId)) {
      const linkedEvent = await Event.findById(gallery.eventId).select('date').lean().catch(() => null);
      if (linkedEvent?.date) resolvedEventDate = linkedEvent.date;
    }

    res.json({
      gallery: gallery ? {
        ...gallery,
        eventDate: resolvedEventDate || new Date(gallery.createdAt).toISOString().slice(0, 10),
      } : {
        galleryId: rawId,
        eventId: rawId,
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

    const existingGallery = await Gallery.findOne({ galleryId: galleryId as string }).select('coverImage').lean();
    if (!existingGallery) {
      res.status(404).json({ error: 'Gallery not found' });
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

    if (typeof coverImage === 'string' && existingGallery.coverImage && coverImage.trim() !== existingGallery.coverImage) {
      await deleteUnreferencedMediaAssets([existingGallery.coverImage]);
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

    const galleryImages = await GalleryImage.find({ galleryId: galleryId as string })
      .select('url thumbnail')
      .lean();

    const gallery = await Gallery.findOneAndDelete({ galleryId: galleryId as string });
    if (!gallery) {
      res.status(404).json({ error: 'Gallery not found' });
      return;
    }

    // Delete associated images before checking remaining references to MediaAssets
    const imgDelResult = await GalleryImage.deleteMany({ galleryId: galleryId as string });
    const deletedImagesCount =
      typeof imgDelResult?.deletedCount === 'number' ? imgDelResult.deletedCount : galleryImages.length;

    const candidateUrls = [
      gallery.coverImage,
      ...galleryImages.flatMap((img) => [img.url, img.thumbnail]),
    ];
    await deleteUnreferencedMediaAssets(candidateUrls);

    res.json({ message: 'Gallery and images deleted successfully', galleryId, deletedImagesCount });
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
    let createdNewGallery = false;
    const attemptedImageIds: string[] = [];
    const createdImages = [];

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
      createdNewGallery = true;
    }

    const previousCoverImage = gallery.coverImage || '';
    let coverUpdated = false;

    try {
      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const imageId = generateId('img');
        attemptedImageIds.push(imageId);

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
        coverUpdated = true;
        await gallery.save();
      }
    } catch (batchError) {
      // Roll back partial batch writes so failed uploads leave zero orphan records
      if (attemptedImageIds.length > 0) {
        await GalleryImage.deleteMany({ imageId: { $in: attemptedImageIds } }).catch((rollbackErr) =>
          console.error('[Gallery] Upload rollback failed for GalleryImage:', rollbackErr)
        );
      }
      if (createdNewGallery) {
        await Gallery.deleteOne({ galleryId: targetGalleryId }).catch((rollbackErr) =>
          console.error('[Gallery] Upload rollback failed for Gallery:', rollbackErr)
        );
      } else if (coverUpdated) {
        await Gallery.updateOne(
          { galleryId: targetGalleryId },
          { $set: { coverImage: previousCoverImage } }
        ).catch((rollbackErr) =>
          console.error('[Gallery] Upload rollback failed restoring coverImage:', rollbackErr)
        );
      }
      throw batchError;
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

    if (galleryId !== undefined && (typeof galleryId !== 'string' || !galleryId.trim())) {
      res.status(400).json({ error: 'galleryId must be a non-empty string' });
      return;
    }

    const parsedUpdateTags = Array.isArray(tags)
      ? tags.filter((t: unknown) => typeof t === 'string').map((t: string) => t.trim()).filter(Boolean)
      : typeof tags === 'string'
      ? tags.split(',').map((t: string) => t.trim()).filter(Boolean)
      : undefined;

    const existingImage = await GalleryImage.findOne({ imageId: id as string }).lean();
    if (!existingImage) {
      res.status(404).json({ error: 'Image not found' });
      return;
    }

    if (typeof galleryId === 'string' && galleryId.trim() && galleryId.trim() !== existingImage.galleryId) {
      const targetGal = await Gallery.findOne({ galleryId: galleryId.trim() }).select('galleryId').lean();
      if (!targetGal) {
        res.status(404).json({ error: 'Target gallery not found' });
        return;
      }
    }

    const image = await GalleryImage.findOneAndUpdate(
      { imageId: id as string },
      {
        ...(typeof title === 'string' && title.trim() && { title: title.trim() }),
        ...(typeof caption === 'string' && { caption }),
        ...(typeof category === 'string' && category && { category }),
        ...(parsedUpdateTags !== undefined && { tags: parsedUpdateTags }),
        ...(typeof eventId === 'string' && { eventId }),
        ...(typeof galleryId === 'string' && galleryId.trim() && { galleryId: galleryId.trim() }),
        ...(typeof displayOrder === 'number' && Number.isFinite(displayOrder) && { displayOrder }),
        ...(typeof url === 'string' && url.trim() && { url: url.trim() }),
      },
      { returnDocument: 'after', runValidators: true }
    );

    if (!image) {
      res.status(404).json({ error: 'Image not found' });
      return;
    }

    if (typeof url === 'string' && url.trim() && existingImage.url && url.trim() !== existingImage.url) {
      if (image.galleryId) {
        const gallery = await Gallery.findOne({ galleryId: image.galleryId });
        if (gallery && gallery.coverImage === existingImage.url) {
          gallery.coverImage = image.url;
          await gallery.save();
        }
      }
      await deleteUnreferencedMediaAssets([existingImage.url]);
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

    await deleteUnreferencedMediaAssets([image.url, image.thumbnail]);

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

    const uniqueImageIds = Array.from(new Set(imageIds.map((id: string) => id.trim())));
    const imagesToDelete = await GalleryImage.find({ imageId: { $in: uniqueImageIds } }).lean();
    if (imagesToDelete.length === 0) {
      res.status(404).json({ error: 'No matching images found' });
      return;
    }

    const foundIds = imagesToDelete.map((img) => img.imageId);
    const foundIdSet = new Set(foundIds);
    const missingImageIds = uniqueImageIds.filter((id) => !foundIdSet.has(id));
    const affectedGalleryIds = Array.from(new Set(imagesToDelete.map(img => img.galleryId).filter(Boolean)));
    const deletedUrls = new Set(imagesToDelete.map(img => img.url));
    const affectedGalleries = affectedGalleryIds.length > 0
      ? await Gallery.find({ galleryId: { $in: affectedGalleryIds } })
      : [];
    const originalCoverMap = new Map<string, string>(
      affectedGalleries.map((gal) => [gal.galleryId, gal.coverImage || ''])
    );

    let deletedFromCollection = false;
    let actualDeletedCount = foundIds.length;
    try {
      const delResult = await GalleryImage.deleteMany({ imageId: { $in: foundIds } });
      if (typeof delResult?.deletedCount === 'number') {
        actualDeletedCount = delResult.deletedCount;
      }
      if (actualDeletedCount === 0) {
        res.status(404).json({ error: 'No matching images found' });
        return;
      }
      deletedFromCollection = true;

      for (const gallery of affectedGalleries) {
        if (gallery.coverImage && deletedUrls.has(gallery.coverImage)) {
          const nextImg = await GalleryImage.findOne({ galleryId: gallery.galleryId }).sort({ displayOrder: 1, uploadedAt: -1 });
          gallery.coverImage = nextImg ? nextImg.url : '';
          await gallery.save();
        }
      }
    } catch (bulkErr) {
      if (deletedFromCollection && imagesToDelete.length > 0) {
        await GalleryImage.insertMany(imagesToDelete).catch((rollbackErr) =>
          console.error('[Gallery] Bulk delete rollback failed restoring GalleryImage:', rollbackErr)
        );
      }
      for (const [galId, prevCover] of originalCoverMap.entries()) {
        await Gallery.updateOne({ galleryId: galId }, { $set: { coverImage: prevCover } }).catch((rollbackErr) =>
          console.error('[Gallery] Bulk delete rollback failed restoring coverImage:', rollbackErr)
        );
      }
      throw bulkErr;
    }

    await deleteUnreferencedMediaAssets(
      imagesToDelete.flatMap((img) => [img.url, img.thumbnail])
    );

    res.json({
      message: `${actualDeletedCount} images deleted successfully`,
      deletedCount: actualDeletedCount,
      imageIds: foundIds,
      ...(missingImageIds.length > 0 ? { missingImageIds } : {}),
    });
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

    const trimmedTargetId = targetGalleryId.trim();
    const targetGallery = await Gallery.findOne({ galleryId: trimmedTargetId });
    if (!targetGallery) {
      res.status(404).json({ error: 'Target gallery not found' });
      return;
    }

    const uniqueImageIds = Array.from(new Set(imageIds.map((id: string) => id.trim())));
    const movedImages = await GalleryImage.find({ imageId: { $in: uniqueImageIds } }).lean();
    if (movedImages.length === 0) {
      res.status(404).json({ error: 'No matching images found' });
      return;
    }
    if (movedImages.length < uniqueImageIds.length) {
      const foundSet = new Set(movedImages.map((img) => img.imageId));
      const missingImageIds = uniqueImageIds.filter((id) => !foundSet.has(id));
      res.status(404).json({ error: 'One or more images were not found', missingImageIds });
      return;
    }

    const sourceGalleryIds = Array.from(
      new Set(movedImages.map(img => img.galleryId).filter(id => id && id !== trimmedTargetId))
    );
    const sourceGalleries = sourceGalleryIds.length > 0
      ? await Gallery.find({ galleryId: { $in: sourceGalleryIds } })
      : [];
    const originalCoverMap = new Map<string, string>([
      [targetGallery.galleryId, targetGallery.coverImage || ''],
      ...sourceGalleries.map((gal): [string, string] => [gal.galleryId, gal.coverImage || '']),
    ]);

    let updatedImages = false;
    try {
      await GalleryImage.updateMany(
        { imageId: { $in: uniqueImageIds } },
        { $set: { galleryId: trimmedTargetId, eventId: targetGallery.eventId || '' } },
        { runValidators: true }
      );
      updatedImages = true;

      // Refresh coverImage on affected source galleries if their cover was moved out
      const movedUrls = new Set(movedImages.map(img => img.url));
      for (const srcGal of sourceGalleries) {
        if (srcGal.coverImage && movedUrls.has(srcGal.coverImage)) {
          const nextImg = await GalleryImage.findOne({ galleryId: srcGal.galleryId }).sort({ displayOrder: 1, uploadedAt: -1 });
          srcGal.coverImage = nextImg ? nextImg.url : '';
          await srcGal.save();
        }
      }

      if (!targetGallery.coverImage && movedImages[0]) {
        targetGallery.coverImage = movedImages[0].url;
        await targetGallery.save();
      }
    } catch (moveErr) {
      if (updatedImages) {
        const groupedByOrigin = new Map<string, { galleryId: string; eventId: string; imageIds: string[] }>();
        for (const orig of movedImages) {
          const key = `${orig.galleryId}\0${orig.eventId || ''}`;
          const existingGroup = groupedByOrigin.get(key);
          if (existingGroup) {
            existingGroup.imageIds.push(orig.imageId);
          } else {
            groupedByOrigin.set(key, {
              galleryId: orig.galleryId,
              eventId: orig.eventId || '',
              imageIds: [orig.imageId],
            });
          }
        }
        for (const group of groupedByOrigin.values()) {
          await GalleryImage.updateMany(
            { imageId: { $in: group.imageIds } },
            { $set: { galleryId: group.galleryId, eventId: group.eventId } }
          ).catch((rollbackErr) =>
            console.error('[Gallery] Bulk move rollback failed restoring GalleryImage:', rollbackErr)
          );
        }
      }
      for (const [galId, prevCover] of originalCoverMap.entries()) {
        await Gallery.updateOne({ galleryId: galId }, { $set: { coverImage: prevCover } }).catch((rollbackErr) =>
          console.error('[Gallery] Bulk move rollback failed restoring coverImage:', rollbackErr)
        );
      }
      throw moveErr;
    }

    res.json({
      message: `${uniqueImageIds.length} images moved to gallery ${trimmedTargetId}`,
      imageIds: uniqueImageIds,
      targetGalleryId: trimmedTargetId,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to move images', details: safeDevDetail(error) });
  }
};
