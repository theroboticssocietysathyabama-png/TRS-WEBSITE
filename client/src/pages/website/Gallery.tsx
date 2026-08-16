const css = `
.ga-page { padding-top: 70px; min-height: 100vh; }
.ga-hero { padding: 4.5rem 0 3.5rem; background: var(--bg1); border-bottom: 1px solid var(--border); position: relative; overflow: hidden; }
.ga-heroDesc { font-size: 1.05rem; color: rgba(232,240,255,0.72); max-width: 580px; line-height: 1.85; margin-top: 0.85rem; }

/* ── Top Header Controls ── */
.ga-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2.2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.12);
}

.ga-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--cyan);
  background: rgba(0, 212, 255, 0.08);
  border: 1px solid rgba(0, 212, 255, 0.25);
  padding: 8px 18px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.25s ease;
  text-decoration: none;
}
.ga-back-btn:hover {
  background: rgba(0, 212, 255, 0.2);
  border-color: var(--cyan);
  transform: translateX(-3px);
}

.ga-event-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.ga-badge-count {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--cyan);
  background: rgba(0, 212, 255, 0.12);
  border: 1px solid rgba(0, 212, 255, 0.3);
  padding: 5px 14px;
  border-radius: 20px;
}

/* ── Search & Filter Control Bar ── */
.ga-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.2rem;
  margin-bottom: 2rem;
}

.ga-filter-tabs {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.ga-filter-btn {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 7px 16px;
  border-radius: 20px;
  background: rgba(3, 8, 28, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.2);
  color: rgba(232, 240, 255, 0.75);
  cursor: pointer;
  transition: all 0.25s ease;
}

.ga-filter-btn:hover {
  color: #ffffff;
  border-color: rgba(0, 212, 255, 0.5);
  background: rgba(0, 212, 255, 0.1);
}

.ga-filter-btn.active {
  color: #010208;
  background: var(--cyan);
  border-color: var(--cyan);
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.4);
}

.ga-search-wrap {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.ga-search-input {
  font-family: var(--font-body);
  font-size: 0.88rem;
  color: #ffffff;
  background: rgba(3, 8, 28, 0.8);
  border: 1px solid rgba(0, 212, 255, 0.25);
  padding: 7px 14px;
  border-radius: 20px;
  outline: none;
  width: 220px;
  transition: all 0.25s ease;
}

.ga-search-input:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.25);
}

.ga-select-sort {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: #ffffff;
  background: rgba(3, 8, 28, 0.8);
  border: 1px solid rgba(0, 212, 255, 0.25);
  padding: 7px 14px;
  border-radius: 20px;
  outline: none;
  cursor: pointer;
}

/* ── Masonry Grid Layout ── */
.ga-masonry-grid {
  column-count: 4;
  column-gap: 1.25rem;
}

@media (max-width: 1100px) { .ga-masonry-grid { column-count: 3; } }
@media (max-width: 768px) { .ga-masonry-grid { column-count: 2; } }
@media (max-width: 480px) { .ga-masonry-grid { column-count: 1; } }

.ga-card {
  break-inside: avoid;
  margin-bottom: 1.25rem;
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(3, 8, 28, 0.75);
  border: 1px solid rgba(0, 212, 255, 0.18);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: pointer;
}

.ga-card:hover {
  transform: translateY(-5px);
  border-color: rgba(0, 212, 255, 0.6);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.8), 0 0 24px rgba(0, 212, 255, 0.25);
}

.ga-event-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 10;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #ffffff;
  background: rgba(1, 4, 15, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 212, 255, 0.4);
  padding: 4px 10px;
  border-radius: 20px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
}

.ga-media-wrap {
  width: 100%;
  position: relative;
  overflow: hidden;
  background: #020512;
}

.ga-media-wrap img, .ga-media-wrap video {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.ga-card:hover .ga-media-wrap img, .ga-card:hover .ga-media-wrap video {
  transform: scale(1.05);
}

.ga-card-info {
  position: absolute;
  inset-x: 0;
  bottom: 0;
  padding: 2.5rem 1rem 0.9rem;
  background: linear-gradient(to top, rgba(1, 4, 14, 0.95) 0%, rgba(1, 4, 14, 0.7) 60%, transparent 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  opacity: 0.92;
  transition: opacity 0.3s ease;
}

.ga-card:hover .ga-card-info { opacity: 1; }

.ga-card-event-name {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--cyan);
  margin-bottom: 2px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.ga-card-title {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 2px;
  line-height: 1.3;
}

.ga-card-caption {
  font-size: 0.78rem;
  color: rgba(232, 240, 255, 0.7);
  margin-bottom: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Skeleton Loading State */
.ga-skeleton {
  width: 100%;
  height: 220px;
  border-radius: 16px;
  background: linear-gradient(90deg, rgba(3, 8, 28, 0.8) 25%, rgba(0, 212, 255, 0.08) 50%, rgba(3, 8, 28, 0.8) 75%);
  background-size: 200% 100%;
  animation: ga-skeleton-glow 1.5s infinite;
}

@keyframes ga-skeleton-glow {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ── Fullscreen Lightbox Modal ── */
.ga-lb-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(1, 3, 10, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 1.5rem;
}

.ga-lb-top-bar {
  position: absolute;
  top: 20px;
  left: 24px;
  right: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 10002;
}

.ga-lb-counter {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--cyan);
  background: rgba(0, 212, 255, 0.12);
  border: 1px solid rgba(0, 212, 255, 0.3);
  padding: 6px 16px;
  border-radius: 20px;
}

.ga-lb-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.ga-lb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.22);
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.22s ease;
  text-decoration: none;
}

.ga-lb-btn:hover {
  background: var(--cyan);
  border-color: var(--cyan);
  color: #000000;
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.4);
}

.ga-lb-close-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 80, 80, 0.15);
  border: 1px solid rgba(255, 80, 80, 0.35);
  color: #ff6060;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.22s ease;
}
.ga-lb-close-btn:hover {
  background: #ff5050;
  color: #ffffff;
  box-shadow: 0 0 16px rgba(255, 80, 80, 0.5);
}

.ga-lb-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(0, 212, 255, 0.12);
  border: 1px solid rgba(0, 212, 255, 0.35);
  color: var(--cyan);
  font-size: 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s ease;
  z-index: 10001;
}
.ga-lb-nav-btn:hover {
  background: var(--cyan);
  color: #010208;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}
.ga-lb-prev { left: 24px; }
.ga-lb-next { right: 24px; }

.ga-lb-content {
  max-width: 90vw;
  max-height: 75vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.3s ease;
}

.ga-lb-content img, .ga-lb-content video {
  max-width: 100%;
  max-height: 75vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.9);
}

.ga-lb-footer {
  margin-top: 1.25rem;
  text-align: center;
  max-width: 600px;
}

.ga-lb-event {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--cyan);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.ga-lb-title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 4px;
}

.ga-lb-caption {
  font-family: var(--font-body);
  font-size: 0.88rem;
  color: rgba(232, 240, 255, 0.7);
}

/* Toast Message */
.ga-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 10005;
  background: rgba(0, 212, 255, 0.95);
  color: #010208;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 800;
  padding: 10px 20px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}
`;

import { useEffect, useState, useCallback, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { fetchGalleries, fetchGalleryByEvent } from '../../services/galleryService';
import { fetchEvents } from '../../services/website/websiteService';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
import type { ClubEvent } from '../../types';
import type { GalleryItem, GalleryImageItem } from '../../types/gallery';

export default function Gallery() {
  const [searchParams] = useSearchParams();
  const eventIdParam = searchParams.get('eventId');

  const [galleries, setGalleries] = useState<GalleryItem[]>([]);
  const [currentGallery, setCurrentGallery] = useState<GalleryItem | null>(null);
  const [images, setImages] = useState<GalleryImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const pageRef = useRef<HTMLDivElement>(null);

  // Maps for Event Name Lookup
  const [eventMap, setEventMap] = useState<Record<string, string>>({});
  const [galleryMap, setGalleryMap] = useState<Record<string, string>>({});

  // Filters & Controls
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Touch Swipe Handling for Mobile Lightbox
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const loadGalleryData = useCallback(async () => {
    setLoading(true);
    try {
      const [galRes, evRes] = await Promise.all([
        fetchGalleries().catch(() => ({ galleries: [], stats: { totalGalleries: 0, totalImages: 0, storageUsedMB: '0', recentlyUploadedCount: 0 } })),
        fetchEvents().catch(() => []),
      ]);

      const eMap: Record<string, string> = {};
      (evRes as ClubEvent[]).forEach(e => {
        if (e._id) eMap[e._id] = e.title;
      });
      setEventMap(eMap);

      const gMap: Record<string, string> = {};
      (galRes.galleries || []).forEach(g => {
        gMap[g.galleryId] = g.title;
        if (g.eventId && eMap[g.eventId]) {
          gMap[g.galleryId] = eMap[g.eventId];
        }
      });
      setGalleryMap(gMap);

      if (eventIdParam) {
        const res = await fetchGalleryByEvent(eventIdParam);
        setCurrentGallery(res.gallery);
        setImages(res.images);
      } else {
        setGalleries(galRes.galleries || []);
        const allImgsRes = await Promise.all((galRes.galleries || []).map(g => fetchGalleryByEvent(g.galleryId)));
        const allImgs = allImgsRes.flatMap(r => r.images || []);
        setImages(allImgs);
      }
    } catch {
      /* ignore fetch error */
    } finally {
      setLoading(false);
    }
  }, [eventIdParam]);

  useEffect(() => {
    loadGalleryData();
  }, [loadGalleryData]);

  // Helper to determine the Event/Gallery Title for any photo
  const getEventName = (img: GalleryImageItem) => {
    if (img.eventId && eventMap[img.eventId]) return eventMap[img.eventId];
    if (img.galleryId && galleryMap[img.galleryId]) return galleryMap[img.galleryId];
    if (currentGallery?.title) return currentGallery.title;
    return 'TRS Event';
  };

  // Filter & Sort Images
  const filteredImages = images
    .filter(img => {
      if (selectedCategory !== 'All' && img.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const eventName = getEventName(img).toLowerCase();
        const titleMatch = img.title?.toLowerCase().includes(q);
        const captionMatch = img.caption?.toLowerCase().includes(q);
        const tagMatch = img.tags?.some(t => t.toLowerCase().includes(q));
        const eventMatch = eventName.includes(q);
        return titleMatch || captionMatch || tagMatch || eventMatch;
      }
      return true;
    })
    .sort((a, b) => {
      const timeA = new Date(a.uploadedAt || 0).getTime();
      const timeB = new Date(b.uploadedAt || 0).getTime();
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });

  // Lightbox Navigation
  const activeImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  const handleNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setIsZoomed(false);
    setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
  }, [lightboxIndex, filteredImages.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setIsZoomed(false);
    setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
  }, [lightboxIndex, filteredImages.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  // Touch Swipe Listeners for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || lightboxIndex === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = (img: GalleryImageItem) => {
    navigator.clipboard.writeText(img.url);
    showToast('🔗 Image link copied to clipboard!');
  };

  const handleDownload = (img: GalleryImageItem) => {
    const a = document.createElement('a');
    a.href = img.url;
    a.download = `${img.title || 'gallery-image'}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('💾 Download started!');
  };

  useScrollAnimations(pageRef, [filteredImages.length, selectedCategory, sortOrder]);

  return (
    <div className={"ga-page"} ref={pageRef}>
      <style>{css}</style>

      {/* Hero Header */}
      <section className={"ga-hero"}>
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up">
            <p className="section-label">Visual Archive</p>
            <h1 className="section-title">
              {currentGallery ? currentGallery.title : <>Gallery <span className="accent">Archive</span></>}
            </h1>
            <p className={"ga-heroDesc"}>
              {currentGallery?.description || 'Explore captured moments from workshops, robotics competitions, and club milestones.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="section section-darker">
        <div className="container">

          {/* Top Bar with Event Header & Back Button */}
          <div className="ga-top-bar" data-reveal="fade">
            <div className="ga-event-meta">
              <Link to="/events" className="ga-back-btn">
                ← Back to Events
              </Link>
              <div className="ga-badge-count">
                {filteredImages.length} IMAGE{filteredImages.length !== 1 ? 'S' : ''}
              </div>
            </div>

            {currentGallery?.createdAt && (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--cyan)' }}>
                CREATED: {new Date(currentGallery.createdAt).toLocaleDateString('en-GB')}
              </div>
            )}
          </div>

          {/* Filter, Search & Sort Control Bar */}
          <div className="ga-controls" data-reveal="fade">
            {/* Category Filter Tabs */}
            <div className="ga-filter-tabs">
              {['All', 'Photos', 'Posters', 'Certificates', 'Videos'].map(cat => (
                <button
                  key={cat}
                  className={`ga-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search and Sort */}
            <div className="ga-search-wrap">
              <input
                type="text"
                placeholder="Search event, title, tags..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="ga-search-input"
              />

              <select
                value={sortOrder}
                onChange={e => setSortOrder(e.target.value as 'newest' | 'oldest')}
                className="ga-select-sort"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Loading Skeleton */}
          {loading && (
            <div className="ga-masonry-grid">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <div key={n} className="ga-skeleton" style={{ height: `${180 + (n % 3) * 60}px`, marginBottom: '1.25rem' }} />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredImages.length === 0 && (
            <div className="empty-state" style={{ padding: '4rem 2rem', textTransform: 'none' }}>
              No gallery images found. Check back soon or try another filter!
            </div>
          )}

          {/* Masonry Grid */}
          {!loading && filteredImages.length > 0 && (
            <div className="ga-masonry-grid" data-reveal-group data-reveal-stagger="0.04">
              {filteredImages.map((img, idx) => {
                const eventName = getEventName(img);
                return (
                  <div
                    key={img.imageId || img._id || idx}
                    className="ga-card"
                    data-reveal-item
                    data-reveal="scale"
                    data-hover-tilt
                    onClick={() => {
                      setLightboxIndex(idx);
                      setIsZoomed(false);
                    }}
                  >
                    {/* Top Pill Badge Specifying Event Name */}
                    <div className="ga-event-tag">
                      <span className="pulse-dot" style={{ width: 4, height: 4 }} />
                      <span>{eventName}</span>
                    </div>

                    <div className="ga-media-wrap">
                      {img.category === 'Videos' ? (
                        <video src={img.url} muted playsInline />
                      ) : (
                        <img src={img.url} alt={img.title} loading="lazy" />
                      )}
                    </div>

                    <div className="ga-card-info">
                      <div className="ga-card-event-name">
                        {eventName}
                      </div>
                      <h4 className="ga-card-title">{img.title}</h4>
                      {img.caption && <p className="ga-card-caption">{img.caption}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && activeImage && (
        <div
          className="ga-lb-backdrop"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Control Bar */}
          <div className="ga-lb-top-bar" onClick={e => e.stopPropagation()}>
            <div className="ga-lb-counter">
              IMAGE {lightboxIndex + 1} OF {filteredImages.length}
            </div>

            <div className="ga-lb-actions">
              <button
                className="ga-lb-btn"
                onClick={() => setIsZoomed(z => !z)}
                title="Toggle Zoom"
              >
                {isZoomed ? '🔍 Zoom Out' : '🔍 Zoom In'}
              </button>

              <button
                className="ga-lb-btn"
                onClick={() => handleShare(activeImage)}
                title="Share Link"
              >
                🔗 Share
              </button>

              <button
                className="ga-lb-btn"
                onClick={() => handleDownload(activeImage)}
                title="Download Image"
              >
                💾 Download
              </button>

              <button
                className="ga-lb-close-btn"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close Lightbox"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Prev / Next Navigation Buttons */}
          <button
            className="ga-lb-nav-btn ga-lb-prev"
            onClick={e => {
              e.stopPropagation();
              handlePrev();
            }}
          >
            ‹
          </button>
          <button
            className="ga-lb-nav-btn ga-lb-next"
            onClick={e => {
              e.stopPropagation();
              handleNext();
            }}
          >
            ›
          </button>

          {/* Lightbox Main Media Content */}
          <div
            className="ga-lb-content"
            style={{ transform: isZoomed ? 'scale(1.4)' : 'scale(1)' }}
            onClick={e => e.stopPropagation()}
          >
            {activeImage.category === 'Videos' ? (
              <video src={activeImage.url} controls autoPlay />
            ) : (
              <img src={activeImage.url} alt={activeImage.title} />
            )}
          </div>

          {/* Lightbox Footer Details */}
          <div className="ga-lb-footer" onClick={e => e.stopPropagation()}>
            <div className="ga-lb-event">
              EVENT: {getEventName(activeImage)}
            </div>
            <div className="ga-lb-title">{activeImage.title}</div>
            {activeImage.caption && <div className="ga-lb-caption">{activeImage.caption}</div>}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && <div className="ga-toast">{toastMessage}</div>}

      <Footer />
    </div>
  );
}
