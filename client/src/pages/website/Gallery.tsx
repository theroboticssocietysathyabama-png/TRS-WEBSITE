const css = `
.ga-page { padding-top: 70px; min-height: 100vh; }

/* ── Hero Section ── */
.ga-hero {
  padding: 5.5rem 0 4rem;
  background: var(--bg1);
  border-bottom: 1px solid var(--border);
  position: relative;
  overflow: hidden;
  text-align: center;
}
.ga-heroContent {
  max-width: 920px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.ga-heroTitle {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  font-weight: 900;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0 0 1.5rem 0;
  text-shadow: 0 0 30px rgba(0, 212, 255, 0.4);
  line-height: 1.15;
  text-align: center;
}
.ga-heroDesc {
  font-family: var(--font-body);
  font-size: clamp(1.05rem, 1.8vw, 1.22rem);
  font-weight: 700;
  color: #e8f0ff;
  line-height: 1.95;
  letter-spacing: 0.015em;
  margin: 0 auto;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
  max-width: 920px;
}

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

.ga-badge-date {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: rgba(232, 240, 255, 0.85);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 5px 14px;
  border-radius: 20px;
}

/* ── Month Selection Filter Bar ── */
.ga-month-tabs {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
  margin-bottom: 2.5rem;
  padding-bottom: 1.2rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.1);
}

.ga-month-btn {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 8px 18px;
  border-radius: 20px;
  background: rgba(3, 8, 28, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.2);
  color: rgba(232, 240, 255, 0.8);
  cursor: pointer;
  transition: all 0.25s ease;
}

.ga-month-btn:hover {
  color: #ffffff;
  border-color: rgba(0, 212, 255, 0.5);
  background: rgba(0, 212, 255, 0.12);
  transform: translateY(-1px);
}

.ga-month-btn.active {
  color: #010208;
  background: var(--cyan);
  border-color: var(--cyan);
  box-shadow: 0 0 18px rgba(0, 212, 255, 0.45);
}

/* ── Event Grid Cards Layout ── */
.ga-events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.ga-event-card {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  background: #030712;
  border: 1px solid rgba(0, 212, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
}

.ga-event-card:hover {
  transform: translateY(-6px);
  border-color: rgba(0, 212, 255, 0.7);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.85), 0 0 28px rgba(0, 212, 255, 0.25);
}

.ga-event-cover-wrap {
  width: 100%;
  aspect-ratio: 16 / 10;
  position: relative;
  overflow: hidden;
  background: #060e22;
}

.ga-event-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.ga-event-card:hover .ga-event-cover {
  transform: scale(1.06);
}

.ga-event-cover-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 2.8rem;
  font-weight: 900;
  color: rgba(0, 212, 255, 0.3);
  background: radial-gradient(circle at center, #091530 0%, #02050e 100%);
}

.ga-event-card-body {
  padding: 1.5rem 1.4rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  background: linear-gradient(180deg, rgba(3, 8, 28, 0.8) 0%, rgba(1, 4, 14, 0.95) 100%);
}

.ga-event-date-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.6rem;
}

.ga-event-date {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--cyan);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.ga-event-count {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: rgba(232, 240, 255, 0.65);
  background: rgba(255, 255, 255, 0.06);
  padding: 2px 8px;
  border-radius: 12px;
}

.ga-event-title {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.25;
  margin: 0 0 0.5rem 0;
  letter-spacing: -0.01em;
}

.ga-event-desc {
  font-size: 0.88rem;
  color: rgba(232, 240, 255, 0.68);
  line-height: 1.6;
  margin: 0 0 1.2rem 0;
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}

.ga-view-event-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #010208;
  background: var(--cyan);
  border: 1px solid var(--cyan);
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.25);
  text-decoration: none;
}

.ga-view-event-btn:hover {
  background: #ffffff;
  border-color: #ffffff;
  box-shadow: 0 6px 20px rgba(0, 212, 255, 0.45);
  transform: translateY(-2px);
}

/* ── Search & Filter Control Bar for Photos ── */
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
  left: 0;
  right: 0;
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
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ── Lightbox Modal ── */
.ga-lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(1, 3, 10, 0.94);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem;
  animation: ga-fade-in 0.3s ease;
}

@keyframes ga-fade-in {
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
}

.ga-lightbox-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 10001;
}

.ga-lightbox-counter {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--cyan);
  letter-spacing: 0.1em;
}

.ga-lightbox-actions {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.ga-action-btn {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ga-action-btn:hover {
  background: rgba(0, 212, 255, 0.2);
  border-color: var(--cyan);
  color: var(--cyan);
  transform: scale(1.1);
}

.ga-lightbox-content {
  position: relative;
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 1rem 0;
}

.ga-lightbox-img {
  max-width: 90vw;
  max-height: 75vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.8);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: zoom-in;
}

.ga-lightbox-img.zoomed {
  transform: scale(1.6);
  cursor: zoom-out;
}

.ga-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(1, 4, 15, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.3);
  color: #ffffff;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 10001;
}

.ga-nav-btn:hover {
  background: rgba(0, 212, 255, 0.25);
  border-color: var(--cyan);
  color: var(--cyan);
  transform: translateY(-50%) scale(1.12);
}

.ga-nav-prev { left: 1rem; }
.ga-nav-next { right: 1rem; }

.ga-lightbox-footer {
  text-align: center;
  z-index: 10001;
  padding-top: 0.5rem;
}

.ga-lightbox-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
}

.ga-lightbox-desc {
  font-size: 0.85rem;
  color: rgba(232, 240, 255, 0.7);
  max-width: 600px;
  margin: 0 auto;
}

.ga-toast {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 10002;
  background: rgba(1, 5, 20, 0.95);
  border: 1px solid var(--cyan);
  color: #ffffff;
  padding: 10px 20px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.8), 0 0 15px rgba(0, 212, 255, 0.3);
  animation: ga-fade-in 0.25s ease;
}

@media (max-width: 768px) {
  .ga-hero { padding: 3.5rem 0 2.5rem; }
  .ga-events-grid { grid-template-columns: 1fr; width: 100%; max-width: 100%; margin: 0 auto 2.5rem auto; gap: 1.5rem; }
}

@media (max-width: 640px) {
  .ga-month-tabs { gap: 0.45rem; margin-bottom: 1.75rem; }
  .ga-month-btn { padding: 8px 16px; font-size: 0.74rem; min-height: 44px; }
  .ga-search-wrap { width: 100%; }
  .ga-search-input { width: 100%; flex: 1; min-width: 140px; min-height: 44px; }
  .ga-select-sort { min-height: 44px; }
  .ga-lightbox-overlay { padding: 1rem 0.5rem; }
  .ga-lightbox-img { max-width: 96vw; max-height: 72vh; object-fit: contain; }
  .ga-nav-btn { width: 44px; height: 44px; }
  .ga-nav-prev { left: 0.25rem; }
  .ga-nav-next { right: 0.25rem; }
  .ga-action-btn { width: 40px; height: 40px; font-size: 0.85rem; }
}

@media (max-width: 480px) {
  .ga-hero { padding: 2.75rem 0 2rem; }
  .ga-heroTitle { margin-bottom: 1rem; }
  .ga-heroDesc { font-size: 0.98rem; line-height: 1.7; }
  .ga-top-bar { margin-bottom: 1.5rem; padding-bottom: 1rem; }
  .ga-masonry-grid { column-count: 1; }
  .ga-event-card { border-radius: 14px; width: 100%; max-width: 100%; }
  .ga-event-card-body { padding: 1.25rem 1.15rem; }
  .ga-event-title { font-size: 1.2rem; }
  .ga-toast { bottom: 1rem; right: 1rem; left: 1rem; text-align: center; }
}
`;

import { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { fetchGalleries, fetchGalleryByEvent } from '../../services/galleryService';
import { fetchEvents } from '../../services/website/websiteService';
import { resolveMediaUrl } from '../../services/mediaUrl';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
import type { ClubEvent } from '../../types';
import type { GalleryItem, GalleryImageItem } from '../../types/gallery';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const eventIdParam = searchParams.get('eventId') || searchParams.get('galleryId');

  const [galleries, setGalleries] = useState<GalleryItem[]>([]);
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [activeEventGallery, setActiveEventGallery] = useState<GalleryItem | null>(null);
  const [eventImages, setEventImages] = useState<GalleryImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [imagesLoading, setImagesLoading] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  // Month Filtering State
  const [selectedMonth, setSelectedMonth] = useState<string>('ALL');

  // Photo Filters & Controls
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  // Failed Cover Images Tracking
  const [failedCovers, setFailedCovers] = useState<Set<string>>(new Set());

  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const galleryReqIdRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);

  useScrollAnimations(pageRef, [activeEventGallery, selectedMonth, galleries.length, eventImages.length]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Helper to format date string to "Month Year" (e.g. "July 2026")
  const getMonthYearKey = (dateStr?: string): string => {
    if (!dateStr) return 'General Archive';
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
    }
    // Attempt parse regex for "15 July 2026"
    for (let i = 0; i < MONTH_NAMES.length; i++) {
      if (dateStr.toLowerCase().includes(MONTH_NAMES[i].toLowerCase())) {
        const yearMatch = dateStr.match(/\d{4}/);
        return `${MONTH_NAMES[i]} ${yearMatch ? yearMatch[0] : new Date().getFullYear()}`;
      }
    }
    return 'General Archive';
  };

  // Helper to format readable display date (e.g. "15 July 2026")
  const formatReadableDate = (dateStr?: string): string => {
    if (!dateStr) return 'TRS Event';
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return `${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
    }
    return dateStr;
  };

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    Promise.all([
      fetchGalleries().catch(() => ({ galleries: [], stats: { totalGalleries: 0, totalImages: 0, storageUsedMB: '0', recentlyUploadedCount: 0 } })),
      fetchEvents().catch(() => []),
    ])
      .then(([galRes, evRes]) => {
        if (!isMounted) return;
        setGalleries(galRes.galleries || []);
        setEvents(evRes as ClubEvent[]);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  // Open specific event gallery & load its photos
  const openEventGallery = useCallback(async (gallery: GalleryItem, syncUrl = true) => {
    const reqId = ++galleryReqIdRef.current;
    setLightboxIndex(null);
    setIsZoomed(false);
    setSelectedCategory('All');
    setSearchQuery('');
    setActiveEventGallery(gallery);
    setImagesLoading(true);
    if (syncUrl && searchParams.get('galleryId') !== gallery.galleryId) {
      setSearchParams({ galleryId: gallery.galleryId });
    }
    try {
      const res = await fetchGalleryByEvent(gallery.galleryId);
      if (galleryReqIdRef.current !== reqId) return;
      setEventImages(res.images || []);
    } catch {
      if (galleryReqIdRef.current !== reqId) return;
      setEventImages([]);
    } finally {
      if (galleryReqIdRef.current === reqId) {
        setImagesLoading(false);
        window.scrollTo({ top: 380, behavior: 'smooth' });
      }
    }
  }, [searchParams, setSearchParams]);

  // Resolve active gallery from URL param without re-fetching all galleries
  useEffect(() => {
    if (loading) return;
    if (!eventIdParam) {
      galleryReqIdRef.current++;
      setLightboxIndex(null);
      setIsZoomed(false);
      setSelectedCategory('All');
      setSearchQuery('');
      setActiveEventGallery(null);
      setEventImages([]);
      setImagesLoading(false);
      return;
    }

    if (
      activeEventGallery &&
      (activeEventGallery.galleryId === eventIdParam || activeEventGallery.eventId === eventIdParam)
    ) {
      return;
    }

    const matched = galleries.find(g => g.galleryId === eventIdParam || g.eventId === eventIdParam);
    if (matched) {
      openEventGallery(matched, false);
    } else {
      const reqId = ++galleryReqIdRef.current;
      setLightboxIndex(null);
      setIsZoomed(false);
      setSelectedCategory('All');
      setSearchQuery('');
      setImagesLoading(true);
      fetchGalleryByEvent(eventIdParam)
        .then(res => {
          if (galleryReqIdRef.current !== reqId) return;
          setActiveEventGallery(res.gallery);
          setEventImages(res.images || []);
        })
        .catch(() => {
          if (galleryReqIdRef.current !== reqId) return;
          setActiveEventGallery(null);
          setEventImages([]);
        })
        .finally(() => {
          if (galleryReqIdRef.current === reqId) setImagesLoading(false);
        });
    }
  }, [eventIdParam, loading, galleries, activeEventGallery, openEventGallery]);

  // Back to event list
  const closeEventGallery = () => {
    galleryReqIdRef.current++;
    setLightboxIndex(null);
    setIsZoomed(false);
    setSelectedCategory('All');
    setSearchQuery('');
    setActiveEventGallery(null);
    setEventImages([]);
    setSearchParams({});
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  // Extract list of all unique Month Year tabs from eventDate
  const availableMonths = useMemo(() => {
    const monthsSet = new Set<string>();
    galleries.forEach(g => {
      const my = getMonthYearKey(g.eventDate);
      if (my) monthsSet.add(my);
    });

    const arr = Array.from(monthsSet);
    // Sort chronological descending, pinning General Archive to the end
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

  // Filter galleries by selected month
  const filteredGalleries = useMemo(() => {
    return galleries.filter(g => {
      if (selectedMonth === 'ALL') return true;
      return getMonthYearKey(g.eventDate) === selectedMonth;
    }).sort((a, b) => {
      const timeA = new Date(a.eventDate || a.createdAt).getTime();
      const timeB = new Date(b.eventDate || b.createdAt).getTime();
      const safeA = Number.isNaN(timeA) ? 0 : timeA;
      const safeB = Number.isNaN(timeB) ? 0 : timeB;
      return safeB - safeA;
    });
  }, [galleries, selectedMonth]);

  // Filter photos within the active event gallery
  const filteredImages = useMemo(() => {
    return eventImages
      .filter(img => {
        if (selectedCategory !== 'All' && img.category !== selectedCategory) {
          return false;
        }
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const titleMatch = img.title?.toLowerCase().includes(q);
          const captionMatch = img.caption?.toLowerCase().includes(q);
          const tagMatch = img.tags?.some(t => t.toLowerCase().includes(q));
          return titleMatch || captionMatch || tagMatch;
        }
        return true;
      })
      .sort((a, b) => {
        const timeA = new Date(a.uploadedAt || 0).getTime();
        const timeB = new Date(b.uploadedAt || 0).getTime();
        return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
      });
  }, [eventImages, selectedCategory, searchQuery, sortOrder]);

  // Lightbox Navigation
  const activeImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;
  const isLightboxOpen = Boolean(activeImage);

  // Lock body scroll only while an actual Lightbox image is mounted
  useEffect(() => {
    if (!isLightboxOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isLightboxOpen]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || filteredImages.length === 0) return;
    setIsZoomed(false);
    setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
  }, [lightboxIndex, filteredImages.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || filteredImages.length === 0) return;
    setIsZoomed(false);
    setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
  }, [lightboxIndex, filteredImages.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = async () => {
    if (!activeImage) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        triggerToast('Link copied to clipboard!');
      } else {
        triggerToast('Copy the URL from your address bar to share.');
      }
    } catch {
      triggerToast('Unable to copy link automatically.');
    }
  };

  return (
    <div className={"ga-page"} ref={pageRef}>
      <style>{css}</style>

      {/* Hero Header */}
      <section className={"ga-hero"}>
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up" className="ga-heroContent">
            <h1 className="ga-heroTitle">
              {activeEventGallery ? (
                <>Event <span className="accent">Gallery</span></>
              ) : (
                <>Gallery <span className="accent">Archive</span></>
              )}
            </h1>
            <p className={"ga-heroDesc"}>
              {activeEventGallery
                ? (activeEventGallery.description || `High-resolution photographs and media archives for ${activeEventGallery.title}.`)
                : 'Explore the visual archive of The Robotics Society — Sathyabama, chronicling the milestones, experiences, and memorable moments that shape our journey. From technical workshops and competitions to collaborative initiatives and community engagements, each collection reflects our pursuit of innovation, knowledge, and engineering excellence.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className={`section section-darker`} style={{ minHeight: '60vh' }}>
        <div className="container">
          {loading && <Loader fullScreen={false} />}

          {/* ═════════════════════════════════════════════════════════════ */}
          {/* VIEW 1: MONTH FILTER & EVENTS LIST                          */}
          {/* ═════════════════════════════════════════════════════════════ */}
          {!loading && !activeEventGallery && (
            <>
              {/* Step 1: Month Selection Tabs */}
              <div className="ga-month-tabs" data-reveal="fade">
                <button
                  type="button"
                  className={`ga-month-btn ${selectedMonth === 'ALL' ? 'active' : ''}`}
                  onClick={() => setSelectedMonth('ALL')}
                >
                  All Months ({galleries.length})
                </button>
                {availableMonths.map(monthName => {
                  const count = galleries.filter(g => getMonthYearKey(g.eventDate) === monthName).length;
                  return (
                    <button
                      key={monthName}
                      type="button"
                      className={`ga-month-btn ${selectedMonth === monthName ? 'active' : ''}`}
                      onClick={() => setSelectedMonth(monthName)}
                    >
                      {monthName} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Step 2: Events Conducted in Selected Month */}
              {filteredGalleries.length === 0 ? (
                <div className="empty-state" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                  <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted)', fontSize: '0.95rem' }}>
                    No events found for {selectedMonth === 'ALL' ? 'the selected filter' : selectedMonth}. Check back soon!
                  </p>
                </div>
              ) : (
                <div className="ga-events-grid" data-reveal-group data-reveal-stagger="0.08">
                  {filteredGalleries.map((gallery) => {
                    const initials = gallery.title.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
                    const hasValidCover = gallery.coverImage && !failedCovers.has(gallery.galleryId);
                    return (
                      <div
                        key={gallery.galleryId}
                        className="ga-event-card"
                        data-reveal-item
                        data-reveal="up"
                        data-hover-tilt
                      >
                        {/* Event Cover Photo / Fallback */}
                        <div className="ga-event-cover-wrap">
                          {hasValidCover ? (
                            <img
                              src={resolveMediaUrl(gallery.coverImage || '')}
                              alt={gallery.title}
                              className="ga-event-cover"
                              loading="lazy"
                              onError={() => setFailedCovers(prev => new Set(prev).add(gallery.galleryId))}
                            />
                          ) : (
                            <div className="ga-event-cover-fallback">{initials || 'TRS'}</div>
                          )}
                        </div>

                        {/* Event Card Content */}
                        <div className="ga-event-card-body">
                          <div className="ga-event-date-row">
                            <span className="ga-event-date">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '5px' }}>
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                                <line x1="16" y1="2" x2="16" y2="6"/>
                                <line x1="8" y1="2" x2="8" y2="6"/>
                                <line x1="3" y1="10" x2="21" y2="10"/>
                              </svg>
                              {formatReadableDate(gallery.eventDate)}
                            </span>
                            <span className="ga-event-count">
                              {gallery.imageCount || 0} {gallery.imageCount === 1 ? 'Photo' : 'Photos'}
                            </span>
                          </div>

                          <h3 className="ga-event-title">{gallery.title}</h3>

                          <p className="ga-event-desc">
                            {gallery.description || 'Collection of photographs and moments from this robotics session.'}
                          </p>

                          {/* Action Button: View Event Gallery */}
                          <button
                            type="button"
                            className="ga-view-event-btn"
                            onClick={() => openEventGallery(gallery)}
                          >
                            <span>View Gallery →</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* ═════════════════════════════════════════════════════════════ */}
          {/* VIEW 2: EVENT PHOTOS VIEW (ONLY THIS EVENT'S PHOTOS)         */}
          {/* ═════════════════════════════════════════════════════════════ */}
          {!loading && activeEventGallery && (
            <div>
              {/* Back to Events Navigation Bar */}
              <div className="ga-top-bar" data-reveal="fade">
                <button
                  type="button"
                  className="ga-back-btn"
                  onClick={closeEventGallery}
                >
                  ← Back to Events List
                </button>

                <div className="ga-event-meta">
                  <span className="ga-badge-date">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '5px' }}>
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {formatReadableDate(activeEventGallery.eventDate)}
                  </span>
                  <span className="ga-badge-count">
                    {eventImages.length} {eventImages.length === 1 ? 'Media Item' : 'Media Items'}
                  </span>
                </div>
              </div>

              {/* Search & Category Filter Controls */}
              <div className="ga-controls" data-reveal="fade">
                <div className="ga-filter-tabs">
                  {['All', 'Photos', 'Posters', 'Certificates', 'Videos'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      className={`ga-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="ga-search-wrap">
                  <input
                    type="text"
                    placeholder="Search photos & tags..."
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

              {imagesLoading ? (
                <Loader fullScreen={false} />
              ) : filteredImages.length === 0 ? (
                <div className="empty-state" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                  <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted)', fontSize: '0.95rem' }}>
                    No photos found in this event gallery for the selected criteria.
                  </p>
                </div>
              ) : (
                /* Masonry Photo Grid */
                <div className="ga-masonry-grid" data-reveal-group data-reveal-stagger="0.05">
                  {filteredImages.map((img, idx) => (
                    <div
                      key={img.imageId || idx}
                      className="ga-card"
                      data-reveal-item
                      data-reveal="up"
                      onClick={() => {
                        setLightboxIndex(idx);
                        setIsZoomed(false);
                      }}
                    >
                      <div className="ga-event-tag">
                        <span>{img.category || 'Photo'}</span>
                      </div>

                      <div className="ga-media-wrap">
                        {img.category === 'Videos' ? (
                          <video
                            src={resolveMediaUrl(img.url)}
                            muted
                            loop
                            playsInline
                            onMouseEnter={e => { (e.target as HTMLVideoElement).play().catch(() => {}); }}
                            onMouseLeave={e => (e.target as HTMLVideoElement).pause()}
                          />
                        ) : (
                          <img
                            src={resolveMediaUrl(img.thumbnail || img.url)}
                            alt={img.title}
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.opacity = '0.35';
                            }}
                          />
                        )}
                      </div>

                      <div className="ga-card-info">
                        <div className="ga-card-title">{img.title}</div>
                        {img.caption && <div className="ga-card-caption">{img.caption}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════ */}
      {/* LIGHTBOX MODAL                                               */}
      {/* ═════════════════════════════════════════════════════════════ */}
      {activeImage && lightboxIndex !== null && (
        <div
          className="ga-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Photo Lightbox"
          onClick={() => {
            setLightboxIndex(null);
            setIsZoomed(false);
          }}
          onTouchStart={e => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={e => {
            if (touchStartX === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX;
            if (diff > 50) handlePrev();
            if (diff < -50) handleNext();
            setTouchStartX(null);
          }}
        >
          {/* Header Controls */}
          <div className="ga-lightbox-header" onClick={e => e.stopPropagation()}>
            <div className="ga-lightbox-counter">
              {lightboxIndex + 1} / {filteredImages.length}
            </div>
            <div className="ga-lightbox-actions">
              <button
                type="button"
                className="ga-action-btn"
                title="Toggle Zoom"
                aria-label="Toggle Zoom"
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                </svg>
              </button>
              {(() => {
                const resolvedHref = resolveMediaUrl(activeImage.url);
                const isSafeHref =
                  /^https?:\/\//i.test(resolvedHref) ||
                  (resolvedHref.startsWith('/') && !resolvedHref.startsWith('//')) ||
                  /^data:(image\/(jpeg|jpg|png|webp|gif)|video\/(mp4|webm|ogg));base64,/i.test(resolvedHref);
                return isSafeHref ? (
                  <a
                    href={resolvedHref}
                    download={activeImage.title || 'trs-photo'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ga-action-btn"
                    title="Download Full Resolution"
                    aria-label="Download Full Resolution"
                    onClick={e => e.stopPropagation()}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                  </a>
                ) : null;
              })()}
              <button
                type="button"
                className="ga-action-btn"
                title="Share Link"
                aria-label="Share Link"
                onClick={handleShare}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
              </button>
              <button
                type="button"
                className="ga-action-btn"
                title="Close Lightbox"
                aria-label="Close Lightbox"
                onClick={() => {
                  setLightboxIndex(null);
                  setIsZoomed(false);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Media Content */}
          <div className="ga-lightbox-content" onClick={e => e.stopPropagation()}>
            {filteredImages.length > 1 && (
              <button
                type="button"
                className="ga-nav-btn ga-nav-prev"
                onClick={handlePrev}
                title="Previous Photo"
                aria-label="Previous Photo"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
              </button>
            )}

            {activeImage.category === 'Videos' ? (
              <video
                src={resolveMediaUrl(activeImage.url)}
                controls
                autoPlay
                className="ga-lightbox-img"
                style={{ maxHeight: '75vh' }}
              />
            ) : (
              <img
                src={resolveMediaUrl(activeImage.url)}
                alt={activeImage.title}
                className={`ga-lightbox-img ${isZoomed ? 'zoomed' : ''}`}
                onClick={() => setIsZoomed(!isZoomed)}
              />
            )}

            {filteredImages.length > 1 && (
              <button
                type="button"
                className="ga-nav-btn ga-nav-next"
                onClick={handleNext}
                title="Next Photo"
                aria-label="Next Photo"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            )}
          </div>

          {/* Footer Info */}
          <div className="ga-lightbox-footer" onClick={e => e.stopPropagation()}>
            <div className="ga-lightbox-title">{activeImage.title}</div>
            {activeImage.caption && (
              <div className="ga-lightbox-desc">{activeImage.caption}</div>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && <div className="ga-toast">{toastMessage}</div>}

      <Footer />
    </div>
  );
}
