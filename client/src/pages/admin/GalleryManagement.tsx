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
  max-width: 520px;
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

import { useEffect, useState, useRef, useCallback } from 'react';
import Loader from '../../components/Loader';
import { fetchEvents } from '../../services/website/websiteService';
import {
  fetchGalleries,
  fetchGalleryByEvent,
  createGallery,
  deleteGallery,
  uploadGalleryImages,
  updateGalleryImage,
  deleteGalleryImage,
  bulkDeleteGalleryImages,
  bulkMoveGalleryImages,
} from '../../services/galleryService';
import type { ClubEvent } from '../../types';
import type { GalleryItem, GalleryImageItem, GalleryStats } from '../../types/gallery';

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

  // Filters & Search
  const [selectedGalleryId, setSelectedGalleryId] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selection for Bulk Actions
  const [selectedImageIds, setSelectedImageIds] = useState<string[]>([]);

  // Modals & Upload State
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [showCreateGalleryModal, setShowCreateGalleryModal] = useState<boolean>(false);
  const [editImageModal, setEditImageModal] = useState<GalleryImageItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Upload Form Inputs
  const [uploadFiles, setUploadFiles] = useState<{ title: string; caption: string; url: string; category: any; tags: string }[]>([]);
  const [uploadTargetGallery, setUploadTargetGallery] = useState<string>('');
  const [uploadTargetEvent, setUploadTargetEvent] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  // Create Gallery Form
  const [newGalleryTitle, setNewGalleryTitle] = useState<string>('');
  const [newGalleryDesc, setNewGalleryDesc] = useState<string>('');
  const [newGalleryEventId, setNewGalleryEventId] = useState<string>('');

  // Drag & Drop
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [galRes, evRes] = await Promise.all([
        fetchGalleries().catch(() => ({ galleries: [], stats: { totalGalleries: 0, totalImages: 0, storageUsedMB: '0', recentlyUploadedCount: 0 } })),
        fetchEvents().catch(() => []),
      ]);

      setGalleries(galRes.galleries || []);
      setStats(galRes.stats);
      setEvents(evRes as ClubEvent[]);

      // Fetch all images across galleries
      const allImgsRes = await Promise.all((galRes.galleries || []).map(g => fetchGalleryByEvent(g.galleryId)));
      const combined = allImgsRes.flatMap(r => r.images || []);
      setImages(combined);
    } catch {
      /* ignore fetch error */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Client-side Canvas Image Compression (max 1600px, 0.78 quality)
  const readFileAsCompressedBase64 = (file: File): Promise<string> => {
    return new Promise(resolve => {
      if (file.type.startsWith('video')) {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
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
            resolve(e.target?.result as string);
          }
        };
        img.onerror = () => resolve(e.target?.result as string);
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  // Process File Upload Compression
  const handleFilesAdded = async (files: FileList | File[]) => {
    const newItems: Array<{
      title: string;
      caption: string;
      url: string;
      category: 'Photos' | 'Posters' | 'Certificates' | 'Videos';
      tags: string;
    }> = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'video/mp4'];
      if (!validTypes.includes(file.type)) continue;

      const base64 = await readFileAsCompressedBase64(file);
      newItems.push({
        title: file.name.replace(/\.[^/.]+$/, ''),
        caption: '',
        url: base64,
        category: file.type.startsWith('video') ? ('Videos' as const) : ('Photos' as const),
        tags: 'TRS, Event',
      });
    }

    setUploadFiles(prev => [...prev, ...newItems]);
  };

  const submitUpload = async () => {
    if (uploadFiles.length === 0) return;
    setUploadProgress(10);

    try {
      const CHUNK_SIZE = 3; // Upload 3 images per request chunk
      for (let i = 0; i < uploadFiles.length; i += CHUNK_SIZE) {
        const chunk = uploadFiles.slice(i, i + CHUNK_SIZE);
        await uploadGalleryImages({
          images: chunk.map(f => ({
            title: f.title,
            caption: f.caption,
            url: f.url,
            category: f.category,
            tags: f.tags.split(',').map(t => t.trim()),
            eventId: uploadTargetEvent,
          })),
          galleryId: uploadTargetGallery || galleries[0]?.galleryId,
          eventId: uploadTargetEvent,
        });

        const pct = Math.round(((i + chunk.length) / uploadFiles.length) * 100);
        setUploadProgress(pct);
      }

      triggerToast('🎉 Images uploaded successfully!');
      setShowUploadModal(false);
      setUploadFiles([]);
      setUploadProgress(0);
      loadData();
    } catch {
      triggerToast('❌ Failed to upload images');
      setUploadProgress(0);
    }
  };

  const handleCreateGallery = async () => {
    if (!newGalleryTitle.trim()) return;
    try {
      await createGallery({
        title: newGalleryTitle.trim(),
        description: newGalleryDesc,
        eventId: newGalleryEventId,
      });
      triggerToast('✨ New Gallery created!');
      setShowCreateGalleryModal(false);
      setNewGalleryTitle('');
      setNewGalleryDesc('');
      setNewGalleryEventId('');
      loadData();
    } catch {
      triggerToast('❌ Failed to create gallery');
    }
  };

  const handleDeleteImage = async (imageId: string) => {
    try {
      await deleteGalleryImage(imageId);
      triggerToast('🗑️ Image deleted');
      setConfirmDeleteId(null);
      loadData();
    } catch {
      triggerToast('Failed to delete image');
    }
  };

  const handleBulkDelete = async () => {
    if (selectedImageIds.length === 0) return;
    try {
      await bulkDeleteGalleryImages(selectedImageIds);
      triggerToast(`${selectedImageIds.length} images deleted`);
      setSelectedImageIds([]);
      loadData();
    } catch {
      triggerToast('Bulk delete failed');
    }
  };

  const handleBulkMove = async (targetGalId: string) => {
    if (selectedImageIds.length === 0 || !targetGalId) return;
    try {
      await bulkMoveGalleryImages(selectedImageIds, targetGalId);
      triggerToast(`Moved ${selectedImageIds.length} images`);
      setSelectedImageIds([]);
      loadData();
    } catch {
      triggerToast('Bulk move failed');
    }
  };

  const handleSaveEditImage = async () => {
    if (!editImageModal) return;
    try {
      await updateGalleryImage(editImageModal.imageId, {
        title: editImageModal.title,
        caption: editImageModal.caption,
        category: editImageModal.category,
        tags: editImageModal.tags,
      });
      triggerToast('Image details updated!');
      setEditImageModal(null);
      loadData();
    } catch {
      triggerToast('Update failed');
    }
  };

  // Filtered List
  const filtered = images.filter(img => {
    if (selectedGalleryId !== 'ALL' && img.galleryId !== selectedGalleryId) return false;
    if (selectedCategory !== 'All' && img.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        img.title?.toLowerCase().includes(q) ||
        img.caption?.toLowerCase().includes(q) ||
        img.tags?.some(t => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="gm-container">
      <style>{css}</style>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="gm-header-title">Gallery Management</h1>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: 2 }}>
            ORGANIZATION & MEDIA ARCHIVE CONTROL PANEL
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="gm-btn gm-btn-ghost" onClick={() => setShowCreateGalleryModal(true)}>
            + Create Gallery
          </button>
          <button className="gm-btn gm-btn-cyan" onClick={() => setShowUploadModal(true)}>
            Upload Images
          </button>
        </div>
      </div>

      {/* Part 3 Dashboard Cards */}
      <div className="gm-stats-grid">
        <div className="gm-stat-card">
          <div className="gm-stat-label">Total Galleries</div>
          <div className="gm-stat-num">{stats.totalGalleries}</div>
        </div>
        <div className="gm-stat-card">
          <div className="gm-stat-label">Total Images</div>
          <div className="gm-stat-num">{stats.totalImages}</div>
        </div>
        <div className="gm-stat-card">
          <div className="gm-stat-label">Storage Used</div>
          <div className="gm-stat-num">{stats.storageUsedMB} MB</div>
        </div>
        <div className="gm-stat-card">
          <div className="gm-stat-label">Uploaded Recently</div>
          <div className="gm-stat-num">{stats.recentlyUploadedCount}</div>
        </div>
      </div>

      {/* Action & Filter Bar */}
      <div className="gm-action-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <select
            value={selectedGalleryId}
            onChange={e => setSelectedGalleryId(e.target.value)}
            className="gm-input"
            style={{ width: '180px' }}
          >
            <option value="ALL">All Galleries</option>
            {galleries.map(g => (
              <option key={g.galleryId} value={g.galleryId}>{g.title}</option>
            ))}
          </select>

          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="gm-input"
            style={{ width: '140px' }}
          >
            <option value="All">All Types</option>
            <option value="Photos">Photos</option>
            <option value="Posters">Posters</option>
            <option value="Certificates">Certificates</option>
            <option value="Videos">Videos</option>
          </select>

          <input
            type="text"
            placeholder="🔍 Search title/tags..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="gm-input"
            style={{ width: '200px' }}
          />
        </div>

        {/* Bulk Action Controls */}
        {selectedImageIds.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)' }}>
              {selectedImageIds.length} SELECTED
            </span>
            <button className="gm-btn gm-btn-danger" onClick={handleBulkDelete}>
              Delete Selected
            </button>
          </div>
        )}
      </div>

      {loading && <Loader fullScreen={false} />}

      {/* Image Roster Grid */}
      {!loading && (
        <div className="gm-img-grid">
          {filtered.map(img => {
            const isSelected = selectedImageIds.includes(img.imageId);
            return (
              <div key={img.imageId} className={`gm-img-card ${isSelected ? 'selected' : ''}`}>
                <div style={{ position: 'relative' }}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={e => {
                      if (e.target.checked) setSelectedImageIds(prev => [...prev, img.imageId]);
                      else setSelectedImageIds(prev => prev.filter(id => id !== img.imageId));
                    }}
                    style={{ position: 'absolute', top: 8, left: 8, zIndex: 10, cursor: 'pointer', width: 18, height: 18 }}
                  />

                  {img.category === 'Videos' ? (
                    <video src={img.url} className="gm-img-thumb" muted />
                  ) : (
                    <img src={img.url} alt={img.title} className="gm-img-thumb" />
                  )}
                </div>

                <div className="gm-img-body">
                  <div className="gm-img-title">{img.title}</div>
                  {(() => {
                    const evtTitle = (img.eventId && events.find(ev => ev._id === img.eventId)?.title) ||
                      (img.galleryId && galleries.find(g => g.galleryId === img.galleryId)?.title);
                    return evtTitle ? (
                      <div className="gm-img-meta" style={{ color: 'var(--accent)', fontWeight: 700, marginTop: 2 }}>
                        📍 {evtTitle}
                      </div>
                    ) : null;
                  })()}
                  <div className="gm-img-meta">{img.category} · {img.uploadedBy}</div>

                  <div className="gm-img-btn-row">
                    <button
                      className="gm-btn gm-btn-ghost"
                      style={{ padding: '4px 8px', fontSize: '0.68rem' }}
                      onClick={() => setEditImageModal(img)}
                    >
                      Edit
                    </button>

                    <button
                      className="gm-btn gm-btn-ghost"
                      style={{ padding: '4px 8px', fontSize: '0.68rem' }}
                      onClick={() => {
                        navigator.clipboard.writeText(img.url);
                        triggerToast('Link copied!');
                      }}
                    >
                      Link
                    </button>

                    <button
                      className="gm-btn gm-btn-danger"
                      style={{ padding: '4px 8px', fontSize: '0.68rem' }}
                      onClick={() => setConfirmDeleteId(img.imageId)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Drag & Drop Upload Modal */}
      {showUploadModal && (
        <div className="gm-modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="gm-modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', marginBottom: '1rem' }}>
              Upload Images to Gallery
            </h3>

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
              <div className="gm-upload-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ color: 'var(--accent)' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1rem', fontWeight: 700 }}>
                Drag & Drop Images or Click to Browse
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: 4 }}>
                Supports JPG, PNG, WEBP, MP4 (Auto-compressed)
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,video/mp4"
                style={{ display: 'none' }}
                onChange={e => e.target.files && handleFilesAdded(e.target.files)}
              />
            </div>

            {uploadProgress > 0 && (
              <div className="gm-progress-outer">
                <div className="gm-progress-inner" style={{ width: `${uploadProgress}%` }} />
              </div>
            )}

            {uploadFiles.length > 0 && (
              <div style={{ marginTop: '1rem', maxHeight: '180px', overflowY: 'auto' }}>
                {uploadFiles.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
                    <img src={f.url} alt="" style={{ width: 36, height: 36, borderRadius: 6, objectFit: 'cover' }} />
                    <input
                      type="text"
                      value={f.title}
                      onChange={e => {
                        const val = e.target.value;
                        setUploadFiles(prev => prev.map((item, idx) => idx === i ? { ...item, title: val } : item));
                      }}
                      className="gm-input"
                      style={{ flex: 1, padding: '4px 8px', fontSize: '0.8rem' }}
                    />
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
              <button className="gm-btn gm-btn-ghost" onClick={() => setShowUploadModal(false)}>
                Cancel
              </button>
              <button className="gm-btn gm-btn-cyan" onClick={submitUpload}>
                Start Upload ({uploadFiles.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Gallery Modal */}
      {showCreateGalleryModal && (
        <div className="gm-modal-overlay" onClick={() => setShowCreateGalleryModal(false)}>
          <div className="gm-modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', marginBottom: '1.2rem' }}>
              ✨ Create New Gallery
            </h3>

            <div className="gm-input-group">
              <label className="gm-input-label">Gallery Title</label>
              <input
                type="text"
                value={newGalleryTitle}
                onChange={e => setNewGalleryTitle(e.target.value)}
                placeholder="e.g. Robocon 2026 Highlights"
                className="gm-input"
              />
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Description</label>
              <textarea
                value={newGalleryDesc}
                onChange={e => setNewGalleryDesc(e.target.value)}
                placeholder="Brief gallery description..."
                className="gm-input"
                rows={3}
              />
            </div>

            <div className="gm-input-group">
              <label className="gm-input-label">Associate Event (Optional)</label>
              <select
                value={newGalleryEventId}
                onChange={e => setNewGalleryEventId(e.target.value)}
                className="gm-input"
              >
                <option value="">-- Select Event --</option>
                {events.map(ev => (
                  <option key={ev._id} value={ev._id}>{ev.title}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button className="gm-btn gm-btn-ghost" onClick={() => setShowCreateGalleryModal(false)}>
                Cancel
              </button>
              <button className="gm-btn gm-btn-cyan" onClick={handleCreateGallery}>
                Create Gallery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Image Modal */}
      {editImageModal && (
        <div className="gm-modal-overlay" onClick={() => setEditImageModal(null)}>
          <div className="gm-modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', marginBottom: '1rem' }}>
              ✏️ Edit Image Metadata
            </h3>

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
              <label className="gm-input-label">Caption</label>
              <textarea
                value={editImageModal.caption || ''}
                onChange={e => setEditImageModal({ ...editImageModal, caption: e.target.value })}
                className="gm-input"
                rows={2}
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

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button className="gm-btn gm-btn-ghost" onClick={() => setEditImageModal(null)}>
                Cancel
              </button>
              <button className="gm-btn gm-btn-cyan" onClick={handleSaveEditImage}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog before Delete */}
      {confirmDeleteId && (
        <div className="gm-modal-overlay" onClick={() => setConfirmDeleteId(null)}>
          <div className="gm-modal-box" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ff6060', marginBottom: '0.5rem' }}>
              ⚠️ Confirm Delete
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>
              Are you sure you want to permanently delete this image? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button className="gm-btn gm-btn-ghost" onClick={() => setConfirmDeleteId(null)}>
                Cancel
              </button>
              <button className="gm-btn gm-btn-danger" onClick={() => handleDeleteImage(confirmDeleteId)}>
                Delete Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && <div className="gm-toast">{toastMsg}</div>}
    </div>
  );
}
