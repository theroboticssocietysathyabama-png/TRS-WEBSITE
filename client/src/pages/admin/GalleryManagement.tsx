const css = `
.gm-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Header & Stat Cards */
.gm-header-title {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.05em;
}

.gm-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.25rem;
}

.gm-stat-card {
  background: rgba(3, 8, 28, 0.78);
  border: 1px solid rgba(0, 212, 255, 0.18);
  border-radius: 14px;
  padding: 1.25rem 1.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.gm-stat-num {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 900;
  color: var(--accent);
  margin-top: 4px;
}

.gm-stat-label {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.1em;
  color: var(--text-dim);
  text-transform: uppercase;
}

/* Control Bar & Actions */
.gm-action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  background: rgba(2, 5, 20, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.15);
  border-radius: 14px;
  padding: 1rem 1.25rem;
}

.gm-btn {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 8px 18px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.22s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.gm-btn-cyan {
  background: var(--accent);
  color: #010208;
  border-color: var(--accent);
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.35);
}
.gm-btn-cyan:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.6);
}

.gm-btn-ghost {
  background: rgba(0, 212, 255, 0.08);
  color: var(--accent);
  border-color: rgba(0, 212, 255, 0.25);
}
.gm-btn-ghost:hover {
  background: rgba(0, 212, 255, 0.2);
  border-color: var(--accent);
}

.gm-btn-danger {
  background: rgba(255, 80, 80, 0.15);
  color: #ff6060;
  border-color: rgba(255, 80, 80, 0.35);
}
.gm-btn-danger:hover {
  background: #ff5050;
  color: #ffffff;
}

/* Month Filter Tabs */
.gm-month-tabs {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  padding: 0.5rem 0;
}

.gm-month-btn {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 20px;
  background: rgba(3, 8, 28, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.2);
  color: rgba(232, 240, 255, 0.75);
  cursor: pointer;
  transition: all 0.2s ease;
}
.gm-month-btn:hover {
  color: #ffffff;
  border-color: rgba(0, 212, 255, 0.5);
}
.gm-month-btn.active {
  color: #010208;
  background: var(--accent);
  border-color: var(--accent);
}

/* Event Gallery Cards Grid */
.gm-galleries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 1.5rem;
}

.gm-gal-card {
  background: rgba(3, 8, 28, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
}
.gm-gal-card:hover {
  border-color: rgba(0, 212, 255, 0.6);
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
}

.gm-gal-cover-wrap {
  width: 100%;
  height: 160px;
  background: #060e22;
  position: relative;
  overflow: hidden;
}

.gm-gal-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.gm-gal-cover-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 900;
  color: rgba(0, 212, 255, 0.3);
  background: radial-gradient(circle at center, #091530 0%, #02050e 100%);
}

.gm-gal-body {
  padding: 1.25rem 1.25rem 1rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.gm-gal-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.gm-gal-date {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 0.06em;
}

.gm-gal-count {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: rgba(232, 240, 255, 0.65);
  background: rgba(255, 255, 255, 0.08);
  padding: 2px 8px;
  border-radius: 10px;
}

.gm-gal-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 0.4rem 0;
  line-height: 1.3;
}

.gm-gal-desc {
  font-size: 0.82rem;
  color: rgba(232, 240, 255, 0.65);
  line-height: 1.5;
  margin: 0 0 1rem 0;
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.gm-gal-btn-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  padding-top: 0.8rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

/* Drag & Drop Upload Zone */
.gm-upload-zone {
  border: 2px dashed rgba(0, 212, 255, 0.35);
  background: rgba(0, 212, 255, 0.03);
  border-radius: 16px;
  padding: 2.5rem 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.25s ease;
}
.gm-upload-zone.dragging, .gm-upload-zone:hover {
  border-color: var(--accent);
  background: rgba(0, 212, 255, 0.08);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.2);
}

.gm-upload-icon {
  font-size: 2.8rem;
  color: var(--accent);
  margin-bottom: 0.5rem;
}

/* Progress Bar */
.gm-progress-outer {
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  margin-top: 1rem;
}
.gm-progress-inner {
  height: 100%;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
  transition: width 0.3s ease;
}

/* Image Grid in Admin */
.gm-img-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.25rem;
}

.gm-img-card {
  background: rgba(3, 8, 28, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.18);
  border-radius: 14px;
  overflow: hidden;
  position: relative;
  transition: all 0.25s ease;
}
.gm-img-card.selected {
  border-color: var(--accent);
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.4);
}

.gm-img-thumb {
  width: 100%;
  height: 150px;
  object-fit: cover;
  display: block;
}

.gm-img-body {
  padding: 0.9rem 1rem;
}

.gm-img-title {
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gm-img-meta {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--text-dim);
  margin-top: 2px;
}

.gm-img-btn-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.75rem;
  padding-top: 0.6rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

/* Modal Popup */
.gm-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.gm-modal-box {
  background: rgba(3, 8, 28, 0.95);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 16px;
  padding: 1.75rem;
  width: 100%;
  max-width: 540px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.9);
}

.gm-input-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 1rem;
}

.gm-input-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.gm-input {
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: #ffffff;
  background: rgba(1, 4, 15, 0.8);
  border: 1px solid rgba(0, 212, 255, 0.25);
  padding: 8px 12px;
  border-radius: 8px;
  outline: none;
}
.gm-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
}

.gm-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 10005;
  background: var(--accent);
  color: #010208;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 800;
  padding: 10px 20px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}
`;

import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import Loader from '../../components/Loader';
import {
  IconPlus,
  IconEdit,
  IconTrash,
  IconEye,
  IconUpload,
  IconCalendar,
  IconFolder,
  IconClose,
  IconArrowLeft,
} from '../../components/admin/AdminIcons';
import { fetchEvents } from '../../services/website/websiteService';
import { resolveMediaUrl } from '../../services/mediaUrl';
import {
  fetchGalleries,
  fetchGalleryByEvent,
  createGallery,
  updateGallery,
  deleteGallery,
  uploadGalleryImages,
  updateGalleryImage,
  deleteGalleryImage,
  bulkDeleteGalleryImages,
  bulkMoveGalleryImages,
} from '../../services/galleryService';
import { uploadMediaFiles } from '../../services/admin/mediaService';
import type { ClubEvent } from '../../types';
import type { GalleryItem, GalleryImageItem, GalleryStats } from '../../types/gallery';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function GalleryManagement() {
  const [stats, setStats] = useState<GalleryStats>({
    totalGalleries: 0,
    totalImages: 0,
    storageUsedMB: '0.00',
    recentlyUploadedCount: 0,
  });

  const [galleries, setGalleries] = useState<GalleryItem[]>([]);
  const [images, setImages] = useState<GalleryImageItem[]>([]);
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Active view: 'LIST' or 'EVENT_PHOTOS'
  const [viewingGallery, setViewingGallery] = useState<GalleryItem | null>(null);

  // Month Filtering in Admin
  const [selectedMonth, setSelectedMonth] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selection for Bulk Actions
  const [selectedImageIds, setSelectedImageIds] = useState<string[]>([]);

  // Modals
  const [showCreateGalleryModal, setShowCreateGalleryModal] = useState<boolean>(false);
  const [editGalleryModal, setEditGalleryModal] = useState<GalleryItem | null>(null);
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [editImageModal, setEditImageModal] = useState<GalleryImageItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Create Gallery Form
  const [newGalleryTitle, setNewGalleryTitle] = useState<string>('');
  const [newGalleryDate, setNewGalleryDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [newGalleryDesc, setNewGalleryDesc] = useState<string>('');
  const [newGalleryEventId, setNewGalleryEventId] = useState<string>('');

  // Edit Gallery Form
  const [editTitle, setEditTitle] = useState<string>('');
  const [editDate, setEditDate] = useState<string>('');
  const [editDesc, setEditDesc] = useState<string>('');

  // Upload Form Inputs
  const [uploadFiles, setUploadFiles] = useState<{ title: string; caption: string; url: string; rawFile?: File; category: 'Photos' | 'Posters' | 'Certificates' | 'Videos'; tags: string }[]>([]);
  const [uploadTargetGallery, setUploadTargetGallery] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [mutating, setMutating] = useState<boolean>(false);

  // Drag & Drop
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const viewingGalleryRef = useRef<GalleryItem | null>(null);
  viewingGalleryRef.current = viewingGallery;

  // Helper to format date string to "Month Year" (e.g. "July 2026")
  const getMonthYearKey = (dateStr?: string): string => {
    if (!dateStr) return 'General Archive';
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
    }
    for (let i = 0; i < MONTH_NAMES.length; i++) {
      if (dateStr.toLowerCase().includes(MONTH_NAMES[i].toLowerCase())) {
        const yearMatch = dateStr.match(/\d{4}/);
        return `${MONTH_NAMES[i]} ${yearMatch ? yearMatch[0] : new Date().getFullYear()}`;
      }
    }
    return 'General Archive';
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [galRes, evRes] = await Promise.all([
        fetchGalleries().catch(() => ({ galleries: [], stats: { totalGalleries: 0, totalImages: 0, storageUsedMB: '0', recentlyUploadedCount: 0 } })),
        fetchEvents().catch(() => []),
      ]);

      const fetchedGalleries = galRes.galleries || [];
      setGalleries(fetchedGalleries);
      setStats(galRes.stats);
      setEvents(evRes as ClubEvent[]);

      const activeGal = viewingGalleryRef.current;
      if (activeGal) {
        const res = await fetchGalleryByEvent(activeGal.galleryId);
        setImages(res.images || []);
      }
    } catch {
      /* ignore fetch error */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    setSelectedImageIds([]);
    if (!viewingGallery) {
      setImages([]);
      return;
    }
    let cancelled = false;
    fetchGalleryByEvent(viewingGallery.galleryId)
      .then(res => {
        if (!cancelled) setImages(res.images || []);
      })
      .catch(() => {
        if (!cancelled) setImages([]);
      });
    return () => { cancelled = true; };
  }, [viewingGallery?.galleryId]);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Image compression helper
  const readFileAsCompressedBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (file.type.startsWith('video')) {
        const reader = new FileReader();
        reader.onload = e => resolve((e.target?.result as string) || '');
        reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
      reader.onload = e => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1600;
          const MAX_HEIGHT = 1600;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height = Math.round((height * MAX_WIDTH) / width);
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = Math.round((width * MAX_HEIGHT) / height);
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', 0.78));
          } else {
            resolve((e.target?.result as string) || '');
          }
        };
        img.onerror = () => resolve((e.target?.result as string) || '');
        img.src = (e.target?.result as string) || '';
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFilesAdded = async (files: FileList | File[]) => {
    const newItems: Array<{
      title: string;
      caption: string;
      url: string;
      rawFile?: File;
      category: 'Photos' | 'Posters' | 'Certificates' | 'Videos';
      tags: string;
    }> = [];
    let skippedCount = 0;
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'video/mp4', 'video/webm', 'video/quicktime'];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!validTypes.includes(file.type)) {
        skippedCount++;
        continue;
      }
      const isVideo = file.type.startsWith('video');
      const maxBytes = 12 * 1024 * 1024;
      if (file.size > maxBytes) {
        skippedCount++;
        continue;
      }

      if (isVideo) {
        // Upload videos via multipart /api/media on submit (avoids large base64 JSON payloads)
        newItems.push({
          title: file.name.replace(/\.[^/.]+$/, ''),
          caption: '',
          url: '',
          rawFile: file,
          category: 'Videos',
          tags: 'TRS, Event',
        });
        continue;
      }

      try {
        const base64 = await readFileAsCompressedBase64(file);
        if (!base64) {
          skippedCount++;
          continue;
        }
        newItems.push({
          title: file.name.replace(/\.[^/.]+$/, ''),
          caption: '',
          url: base64,
          category: 'Photos',
          tags: 'TRS, Event',
        });
      } catch {
        skippedCount++;
      }
    }

    if (skippedCount > 0) {
      triggerToast(`${skippedCount} file(s) skipped (unsupported format or size exceeds 12MB limit).`);
    }

    setUploadFiles(prev => [...prev, ...newItems]);
  };

  const submitUpload = async () => {
    if (uploadFiles.length === 0 || uploadProgress > 0 || mutating) return;
    const targetGalId = uploadTargetGallery || viewingGallery?.galleryId || galleries[0]?.galleryId;
    if (!targetGalId) {
      triggerToast('Please select or create an event gallery first.');
      return;
    }

    setMutating(true);
    try {
      setUploadProgress(15);

      // Step 1: Upload raw video files via multipart /api/media (batches of <= 4) so no base64 video hits JSON/BSON limits
      const resolvedItems: Array<{ title: string; caption: string; url: string; category: 'Photos' | 'Posters' | 'Certificates' | 'Videos'; tags: string[] }> = [];
      const videoQueue = uploadFiles.filter(f => f.rawFile);
      const videoUrlMap = new Map<File, string>();

      for (let i = 0; i < videoQueue.length; i += 4) {
        const batchFiles = videoQueue.slice(i, i + 4).map(item => item.rawFile!);
        const uploaded = await uploadMediaFiles(batchFiles);
        batchFiles.forEach((file, idx) => {
          if (uploaded[idx]?.src) {
            videoUrlMap.set(file, uploaded[idx].src);
          }
        });
      }

      for (const f of uploadFiles) {
        const finalUrl = f.rawFile ? videoUrlMap.get(f.rawFile) || '' : f.url;
        if (!finalUrl) continue;
        resolvedItems.push({
          title: f.title,
          caption: f.caption,
          url: finalUrl,
          category: f.category,
          tags: f.tags ? f.tags.split(',').map(t => t.trim()).filter(Boolean) : ['TRS', 'Event'],
        });
      }

      if (resolvedItems.length === 0) {
        throw new Error('No valid files could be prepared for upload.');
      }

      // Step 2: Persist gallery records in safe batches (<= 4 items per JSON request)
      const CHUNK_SIZE = 4;
      for (let i = 0; i < resolvedItems.length; i += CHUNK_SIZE) {
        const chunk = resolvedItems.slice(i, i + CHUNK_SIZE);
        setUploadProgress(30 + Math.round(((i + chunk.length) / resolvedItems.length) * 65));
        await uploadGalleryImages({
          images: chunk,
          galleryId: targetGalId,
        });
      }
      setUploadProgress(100);

      triggerToast(`Successfully uploaded ${resolvedItems.length} item(s)!`);
      setUploadFiles([]);
      setShowUploadModal(false);
      setUploadProgress(0);
      loadData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to upload media. Please check file sizes and try again.';
      triggerToast(msg);
      setUploadProgress(0);
    } finally {
      setMutating(false);
    }
  };

  const handleCreateGallery = async () => {
    if (mutating) return;
    if (!newGalleryTitle.trim()) {
      triggerToast('Please enter an event name');
      return;
    }

    setMutating(true);
    try {
      await createGallery({
        title: newGalleryTitle.trim(),
        eventDate: newGalleryDate || new Date().toISOString().slice(0, 10),
        description: newGalleryDesc,
        eventId: newGalleryEventId,
      });

      triggerToast('New Event Gallery created!');
      setShowCreateGalleryModal(false);
      setNewGalleryTitle('');
      setNewGalleryDate(new Date().toISOString().slice(0, 10));
      setNewGalleryDesc('');
      setNewGalleryEventId('');
      loadData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to create event gallery.';
      triggerToast(msg);
    } finally {
      setMutating(false);
    }
  };

  const handleUpdateGallery = async () => {
    if (!editGalleryModal || mutating) return;
    setMutating(true);
    try {
      await updateGallery(editGalleryModal.galleryId, {
        title: editTitle.trim() || editGalleryModal.title,
        eventDate: editDate || editGalleryModal.eventDate,
        description: editDesc,
      });
      triggerToast('Event gallery details updated!');
      setEditGalleryModal(null);
      loadData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to update gallery.';
      triggerToast(msg);
    } finally {
      setMutating(false);
    }
  };

  const handleDeleteGallery = async (galleryId: string) => {
    if (mutating) return;
    if (!confirm('Are you sure you want to delete this Event Gallery and all its photos?')) return;
    setMutating(true);
    try {
      await deleteGallery(galleryId);
      triggerToast('Event gallery deleted successfully');
      if (viewingGallery?.galleryId === galleryId) {
        setViewingGallery(null);
      }
      loadData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to delete gallery.';
      triggerToast(msg);
    } finally {
      setMutating(false);
    }
  };

  const handleDeleteImage = async (imageId: string) => {
    if (mutating) return;
    setMutating(true);
    try {
      await deleteGalleryImage(imageId);
      triggerToast('Photo deleted');
      setConfirmDeleteId(null);
      loadData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to delete photo.';
      triggerToast(msg);
    } finally {
      setMutating(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedImageIds.length === 0 || mutating) return;
    if (!confirm(`Delete ${selectedImageIds.length} selected photos?`)) return;
    setMutating(true);
    try {
      await bulkDeleteGalleryImages(selectedImageIds);
      triggerToast(`${selectedImageIds.length} photos deleted`);
      setSelectedImageIds([]);
      loadData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Bulk delete failed.';
      triggerToast(msg);
    } finally {
      setMutating(false);
    }
  };

  const handleBulkMove = async (targetGalleryId: string) => {
    if (selectedImageIds.length === 0 || !targetGalleryId || mutating) return;
    setMutating(true);
    try {
      await bulkMoveGalleryImages(selectedImageIds, targetGalleryId);
      triggerToast(`Moved ${selectedImageIds.length} photos!`);
      setSelectedImageIds([]);
      loadData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to move photos.';
      triggerToast(msg);
    } finally {
      setMutating(false);
    }
  };

  const availableMonths = useMemo(() => {
    const monthsSet = new Set<string>();
    galleries.forEach(g => {
      const my = getMonthYearKey(g.eventDate);
      if (my) monthsSet.add(my);
    });

    const arr = Array.from(monthsSet);
    arr.sort((a, b) => {
      if (a === 'General Archive') return 1;
      if (b === 'General Archive') return -1;
      const tA = new Date(`1 ${a}`).getTime();
      const tB = new Date(`1 ${b}`).getTime();
      if (Number.isNaN(tA) && Number.isNaN(tB)) return a.localeCompare(b);
      if (Number.isNaN(tA)) return 1;
      if (Number.isNaN(tB)) return -1;
      return tB - tA;
    });
    return arr;
  }, [galleries]);

  const filteredGalleries = useMemo(() => {
    return galleries.filter(g => {
      if (selectedMonth !== 'ALL' && getMonthYearKey(g.eventDate) !== selectedMonth) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return g.title.toLowerCase().includes(q) || (g.description && g.description.toLowerCase().includes(q));
      }
      return true;
    }).sort((a, b) => {
      const timeA = new Date(a.eventDate || a.createdAt).getTime();
      const timeB = new Date(b.eventDate || b.createdAt).getTime();
      return timeB - timeA;
    });
  }, [galleries, selectedMonth, searchQuery]);

  return (
    <div className="gm-container">
      <style>{css}</style>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="gm-header-title">Gallery Management</h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '4px' }}>
            Event-wise and Month-wise Gallery Asset Management
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="gm-btn gm-btn-cyan"
            onClick={() => setShowCreateGalleryModal(true)}
          >
            + Create Event Gallery
          </button>
          <button
            type="button"
            className="gm-btn gm-btn-ghost"
            onClick={() => {
              setUploadTargetGallery(viewingGallery?.galleryId || galleries[0]?.galleryId || '');
              setShowUploadModal(true);
            }}
          >
            <IconUpload size={14} /> Upload Photos
          </button>
        </div>
      </div>

      {/* Statistics Row */}
      <div className="gm-stats-grid">
        <div className="gm-stat-card">
          <div className="gm-stat-label">Total Event Galleries</div>
          <div className="gm-stat-num">{stats.totalGalleries || galleries.length}</div>
        </div>
        <div className="gm-stat-card">
          <div className="gm-stat-label">Total Photos & Media</div>
          <div className="gm-stat-num">{stats.totalImages || images.length}</div>
        </div>
        <div className="gm-stat-card">
          <div className="gm-stat-label">Storage Used</div>
          <div className="gm-stat-num">{stats.storageUsedMB || '0.00'} MB</div>
        </div>
        <div className="gm-stat-card">
          <div className="gm-stat-label">Recent Uploads (7 Days)</div>
          <div className="gm-stat-num">{stats.recentlyUploadedCount || 0}</div>
        </div>
      </div>

      {loading ? (
        <Loader fullScreen={false} />
      ) : viewingGallery ? (
        /* ═════════════════════════════════════════════════════════════ */
        /* VIEW: PHOTOS OF SELECTED EVENT GALLERY                      */
        /* ═════════════════════════════════════════════════════════════ */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="gm-action-bar">
            <button
              type="button"
              className="gm-btn gm-btn-ghost"
              onClick={() => setViewingGallery(null)}
            >
              <IconArrowLeft size={14} /> Back to All Event Galleries
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)' }}>
                {viewingGallery.title} · {viewingGallery.eventDate || 'No Date'} ({images.length} photos)
              </span>

              <button
                type="button"
                className="gm-btn gm-btn-cyan"
                onClick={() => {
                  setUploadTargetGallery(viewingGallery.galleryId);
                  setShowUploadModal(true);
                }}
              >
                <IconPlus size={14} /> Add Photos to this Event
              </button>
            </div>
          </div>

          {/* Bulk Action Controls */}
          {selectedImageIds.length > 0 && (
            <div className="gm-action-bar" style={{ background: 'rgba(0, 212, 255, 0.08)', borderColor: 'var(--accent)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#ffffff' }}>
                {selectedImageIds.length} photos selected
              </span>

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button type="button" className="gm-btn gm-btn-danger" onClick={handleBulkDelete}>
                  <IconTrash size={14} /> Delete Selected
                </button>
                <select
                  className="gm-input"
                  style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                  onChange={e => {
                    if (e.target.value) handleBulkMove(e.target.value);
                  }}
                  value=""
                >
                  <option value="" disabled>Move to another event...</option>
                  {galleries.filter(g => g.galleryId !== viewingGallery.galleryId).map(g => (
                    <option key={g.galleryId} value={g.galleryId}>{g.title}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {images.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', background: 'rgba(2, 5, 20, 0.5)', borderRadius: '14px', border: '1px dashed rgba(0, 212, 255, 0.2)' }}>
              <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                No photos in this event gallery yet. Click "Upload Photos" above to add some!
              </p>
            </div>
          ) : (
            <div className="gm-img-grid">
              {images.map(img => {
                const isSelected = selectedImageIds.includes(img.imageId);
                return (
                  <div
                    key={img.imageId}
                    className={`gm-img-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedImageIds(prev =>
                        prev.includes(img.imageId) ? prev.filter(id => id !== img.imageId) : [...prev, img.imageId]
                      );
                    }}
                  >
                    {img.category === 'Videos' || (img.url && /^data:video\//i.test(img.url)) ? (
                      <video
                        src={resolveMediaUrl(img.url)}
                        className="gm-img-thumb"
                        muted
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img src={resolveMediaUrl(img.thumbnail || img.url)} alt={img.title} className="gm-img-thumb" loading="lazy" />
                    )}
                    <div className="gm-img-body">
                      <div className="gm-img-title">{img.title}</div>
                      <div className="gm-img-meta">{img.category} · {new Date(img.uploadedAt).toLocaleDateString()}</div>
                      <div className="gm-img-btn-row" onClick={e => e.stopPropagation()}>
                        <button
                          type="button"
                          className="gm-btn gm-btn-ghost"
                          style={{ padding: '3px 8px', fontSize: '0.68rem' }}
                          onClick={() => setEditImageModal(img)}
                        >
                          <IconEdit size={13} /> Edit
                        </button>
                        <button
                          type="button"
                          className="gm-btn gm-btn-danger"
                          style={{ padding: '3px 8px', fontSize: '0.68rem' }}
                          onClick={() => setConfirmDeleteId(img.imageId)}
                        >
                          <IconTrash size={13} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* ═════════════════════════════════════════════════════════════ */
        /* VIEW: EVENT GALLERIES LIST (ORGANIZED BY MONTH)             */
        /* ═════════════════════════════════════════════════════════════ */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Month Filter Tabs */}
          <div className="gm-month-tabs">
            <button
              type="button"
              className={`gm-month-btn ${selectedMonth === 'ALL' ? 'active' : ''}`}
              onClick={() => setSelectedMonth('ALL')}
            >
              All Months ({galleries.length})
            </button>
            {availableMonths.map(m => {
              const count = galleries.filter(g => getMonthYearKey(g.eventDate) === m).length;
              return (
                <button
                  key={m}
                  type="button"
                  className={`gm-month-btn ${selectedMonth === m ? 'active' : ''}`}
                  onClick={() => setSelectedMonth(m)}
                >
                  {m} ({count})
                </button>
              );
            })}
          </div>

          {/* Search bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Search event galleries..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="gm-input"
              style={{ width: '280px' }}
            />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
              Showing {filteredGalleries.length} event galleries
            </span>
          </div>

          {/* Event Galleries Cards Grid */}
          {filteredGalleries.length === 0 ? (
            <div style={{ padding: '4rem', textAlign: 'center', background: 'rgba(2, 5, 20, 0.5)', borderRadius: '14px', border: '1px dashed rgba(0, 212, 255, 0.2)' }}>
              <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                No event galleries found. Click "+ Create Event Gallery" to add one.
              </p>
            </div>
          ) : (
            <div className="gm-galleries-grid">
              {filteredGalleries.map(gallery => {
                const initials = gallery.title.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
                return (
                  <div key={gallery.galleryId} className="gm-gal-card">
                    <div className="gm-gal-cover-wrap">
                      {gallery.coverImage ? (
                        <img src={resolveMediaUrl(gallery.coverImage)} alt={gallery.title} className="gm-gal-cover" loading="lazy" />
                      ) : (
                        <div className="gm-gal-cover-fallback">{initials || 'TRS'}</div>
                      )}
                    </div>

                    <div className="gm-gal-body">
                      <div className="gm-gal-meta-row">
                        <span className="gm-gal-date" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <IconCalendar size={13} /> {gallery.eventDate || 'No Date'}
                        </span>
                        <span className="gm-gal-count">{gallery.imageCount || 0} Photos</span>
                      </div>

                      <h3 className="gm-gal-title">{gallery.title}</h3>
                      <p className="gm-gal-desc">{gallery.description || 'Event photo gallery'}</p>

                      <div className="gm-gal-btn-grid">
                        <button
                          type="button"
                          className="gm-btn gm-btn-cyan"
                          style={{ padding: '6px 10px', fontSize: '0.72rem', justifyContent: 'center' }}
                          onClick={() => setViewingGallery(gallery)}
                        >
                          <IconEye size={13} /> View / Manage
                        </button>
                        <button
                          type="button"
                          className="gm-btn gm-btn-ghost"
                          style={{ padding: '6px 10px', fontSize: '0.72rem', justifyContent: 'center' }}
                          onClick={() => {
                            setUploadTargetGallery(gallery.galleryId);
                            setShowUploadModal(true);
                          }}
                        >
                          <IconUpload size={13} /> Add Photos
                        </button>
                        <button
                          type="button"
                          className="gm-btn gm-btn-ghost"
                          style={{ padding: '6px 10px', fontSize: '0.72rem', justifyContent: 'center' }}
                          onClick={() => {
                            setEditGalleryModal(gallery);
                            setEditTitle(gallery.title);
                            setEditDate(gallery.eventDate || '');
                            setEditDesc(gallery.description || '');
                          }}
                        >
                          <IconEdit size={13} /> Edit
                        </button>
                        <button
                          type="button"
                          className="gm-btn gm-btn-danger"
                          style={{ padding: '6px 10px', fontSize: '0.72rem', justifyContent: 'center' }}
                          onClick={() => handleDeleteGallery(gallery.galleryId)}
                        >
                          <IconTrash size={13} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════ */}
      {/* MODAL: CREATE EVENT GALLERY                                  */}
      {/* ═════════════════════════════════════════════════════════════ */}
      {showCreateGalleryModal && (
        <div className="gm-modal-overlay" onClick={() => setShowCreateGalleryModal(false)}>
          <div className="gm-modal-box" onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '1.2rem' }}>
              Create Event Gallery
            </h2>

            <div className="gm-input-group">
              <label className="gm-input-label">Event Name / Gallery Title *</label>
              <input
                type="text"
                placeholder="e.g. AI Unlocked, Robotics Core Workshop"
                value={newGalleryTitle}
                onChange={e => setNewGalleryTitle(e.target.value)}
                className="gm-input"
              />
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Event Date * (Used for Month-wise organization)</label>
              <input
                type="date"
                value={newGalleryDate}
                onChange={e => setNewGalleryDate(e.target.value)}
                className="gm-input"
              />
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Link with Existing Club Event (Optional)</label>
              <select
                value={newGalleryEventId}
                onChange={e => {
                  setNewGalleryEventId(e.target.value);
                  const ev = events.find(item => item._id === e.target.value);
                  if (ev) {
                    if (!newGalleryTitle) setNewGalleryTitle(ev.title);
                    if (ev.date) setNewGalleryDate(ev.date);
                    if (ev.description && !newGalleryDesc) setNewGalleryDesc(ev.description);
                  }
                }}
                className="gm-input"
              >
                <option value="">-- None / Standalone Event --</option>
                {events.map(ev => (
                  <option key={ev._id} value={ev._id}>{ev.title} ({ev.date || 'No Date'})</option>
                ))}
              </select>
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Description (Optional)</label>
              <textarea
                placeholder="Brief summary of this event's photos..."
                value={newGalleryDesc}
                onChange={e => setNewGalleryDesc(e.target.value)}
                className="gm-input"
                rows={3}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1.5rem' }}>
              <button type="button" className="gm-btn gm-btn-ghost" onClick={() => setShowCreateGalleryModal(false)}>
                Cancel
              </button>
              <button type="button" className="gm-btn gm-btn-cyan" onClick={handleCreateGallery}>
                Save & Create Gallery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════ */}
      {/* MODAL: EDIT EVENT GALLERY                                    */}
      {/* ═════════════════════════════════════════════════════════════ */}
      {editGalleryModal && (
        <div className="gm-modal-overlay" onClick={() => setEditGalleryModal(null)}>
          <div className="gm-modal-box" onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '1.2rem' }}>
              Edit Event Gallery
            </h2>

            <div className="gm-input-group">
              <label className="gm-input-label">Event Name / Gallery Title</label>
              <input
                type="text"
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
                className="gm-input"
              />
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Event Date</label>
              <input
                type="date"
                value={editDate}
                onChange={e => setEditDate(e.target.value)}
                className="gm-input"
              />
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Description</label>
              <textarea
                value={editDesc}
                onChange={e => setEditDesc(e.target.value)}
                className="gm-input"
                rows={3}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1.5rem' }}>
              <button type="button" className="gm-btn gm-btn-ghost" onClick={() => setEditGalleryModal(null)}>
                Cancel
              </button>
              <button type="button" className="gm-btn gm-btn-cyan" onClick={handleUpdateGallery}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════ */}
      {/* MODAL: UPLOAD PHOTOS                                         */}
      {/* ═════════════════════════════════════════════════════════════ */}
      {showUploadModal && (
        <div className="gm-modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="gm-modal-box" style={{ maxWidth: '640px' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '1.2rem' }}>
              Upload Event Photos
            </h2>

            <div className="gm-input-group">
              <label className="gm-input-label">Target Event Gallery *</label>
              <select
                value={uploadTargetGallery}
                onChange={e => setUploadTargetGallery(e.target.value)}
                className="gm-input"
              >
                {galleries.map(g => (
                  <option key={g.galleryId} value={g.galleryId}>
                    {g.title} ({g.eventDate || 'No Date'})
                  </option>
                ))}
              </select>
            </div>

            {/* Drag & Drop Upload Zone */}
            <div
              className={`gm-upload-zone ${isDragging ? 'dragging' : ''}`}
              onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={e => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files) handleFilesAdded(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="gm-upload-icon"><IconFolder size={36} /></div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: '#ffffff', margin: '0 0 4px 0' }}>
                Drag & Drop photos or click to browse
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                Supports multiple JPG, PNG, WEBP, and MP4 videos (Auto-compressed on client)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,video/mp4"
                style={{ display: 'none' }}
                onChange={e => {
                  if (e.target.files) handleFilesAdded(e.target.files);
                  e.target.value = '';
                }}
              />
            </div>

            {/* Selected Files List Preview */}
            {uploadFiles.length > 0 && (
              <div style={{ marginTop: '1.2rem', maxHeight: '200px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)' }}>
                  {uploadFiles.length} photos ready for upload:
                </span>
                {uploadFiles.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(1, 4, 15, 0.7)', padding: '6px 12px', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.8rem', color: '#ffffff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '350px' }}>
                      {f.title}
                    </span>
                    <button
                      type="button"
                      style={{ background: 'transparent', border: 'none', color: '#ff6060', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                      onClick={() => setUploadFiles(prev => prev.filter((_, idx) => idx !== i))}
                    >
                      <IconClose size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {uploadProgress > 0 && (
              <div className="gm-progress-outer">
                <div className="gm-progress-inner" style={{ width: `${uploadProgress}%` }} />
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1.5rem' }}>
              <button type="button" className="gm-btn gm-btn-ghost" onClick={() => setShowUploadModal(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="gm-btn gm-btn-cyan"
                disabled={uploadFiles.length === 0 || uploadProgress > 0 || mutating}
                onClick={submitUpload}
              >
                {uploadProgress > 0 ? 'Uploading...' : `Upload ${uploadFiles.length} ${uploadFiles.length === 1 ? 'Item' : 'Items'}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════ */}
      {/* MODAL: EDIT IMAGE DETAILS                                    */}
      {/* ═════════════════════════════════════════════════════════════ */}
      {editImageModal && (
        <div className="gm-modal-overlay" onClick={() => setEditImageModal(null)}>
          <div className="gm-modal-box" onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '1.2rem' }}>
              Edit Photo Details
            </h2>

            <div className="gm-input-group">
              <label className="gm-input-label">Title</label>
              <input
                type="text"
                value={editImageModal.title}
                onChange={e => setEditImageModal({ ...editImageModal, title: e.target.value })}
                className="gm-input"
              />
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Caption / Description</label>
              <textarea
                value={editImageModal.caption || ''}
                onChange={e => setEditImageModal({ ...editImageModal, caption: e.target.value })}
                className="gm-input"
                rows={3}
              />
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Category</label>
              <select
                value={editImageModal.category}
                onChange={e => setEditImageModal({ ...editImageModal, category: e.target.value as any })}
                className="gm-input"
              >
                <option value="Photos">Photos</option>
                <option value="Posters">Posters</option>
                <option value="Certificates">Certificates</option>
                <option value="Videos">Videos</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1.5rem' }}>
              <button type="button" className="gm-btn gm-btn-ghost" onClick={() => setEditImageModal(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="gm-btn gm-btn-cyan"
                disabled={mutating}
                onClick={async () => {
                  if (mutating) return;
                  setMutating(true);
                  try {
                    await updateGalleryImage(editImageModal.imageId, {
                      title: editImageModal.title,
                      caption: editImageModal.caption,
                      category: editImageModal.category,
                    });
                    triggerToast('Photo details updated!');
                    setEditImageModal(null);
                    loadData();
                  } catch (err: any) {
                    triggerToast(err?.message || 'Failed to update photo.');
                  } finally {
                    setMutating(false);
                  }
                }}
              >
                {mutating ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Image Delete Modal */}
      {confirmDeleteId && (
        <div className="gm-modal-overlay" onClick={() => setConfirmDeleteId(null)}>
          <div className="gm-modal-box" style={{ maxWidth: '420px' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#ff6b6b', marginBottom: '0.75rem' }}>
              Delete Photo?
            </h2>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Are you sure you want to permanently remove this photo from the gallery?
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button type="button" className="gm-btn gm-btn-ghost" onClick={() => setConfirmDeleteId(null)}>
                Cancel
              </button>
              <button type="button" className="gm-btn gm-btn-danger" onClick={() => handleDeleteImage(confirmDeleteId)}>
                Delete Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toastMsg && <div className="gm-toast">{toastMsg}</div>}
    </div>
  );
}
