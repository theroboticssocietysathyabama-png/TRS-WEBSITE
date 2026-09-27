const css = `
.ab-page { padding-top: 70px; }

/* ── Section 1: We Are TRS + Stat Boxes ── */
.ab-hero-section {
  position: relative;
  overflow: hidden;
  padding: 3.2rem 0 2.4rem;
  background: var(--bg1);
  border-bottom: 1px solid var(--border);
  text-align: center;
}
.ab-hero-section .container {
  position: relative;
  z-index: 2;
}
.ab-hero-content {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  box-sizing: border-box;
}

.ab-sectionTag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #00d4ff;
  border: 1px solid rgba(0, 212, 255, 0.35);
  background: rgba(0, 212, 255, 0.08);
  padding: 4px 12px;
  border-radius: 4px;
  margin-bottom: 0.65rem;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.4);
}

.ab-mainHeading {
  font-family: var(--font-display);
  font-size: clamp(2.3rem, 4.5vw, 3.6rem);
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.08;
  letter-spacing: -0.01em;
  color: #ffffff;
  margin-top: 0.15rem;
  margin-bottom: 1.1rem;
  text-shadow: 0 0 35px rgba(0, 212, 255, 0.35), 0 2px 10px rgba(0, 0, 0, 0.8);
  text-align: center;
  width: 100%;
}

.ab-heroParagraphs {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  max-width: 960px;
  margin: 0 auto;
  text-align: center;
  width: 100%;
}

.ab-heroText {
  font-family: var(--font-body);
  font-size: clamp(1.02rem, 1.45vw, 1.16rem);
  font-weight: 500;
  color: #f0f6ff;
  line-height: 1.7;
  letter-spacing: 0.015em;
  margin: 0;
  text-align: center;
  text-wrap: balance;
  overflow-wrap: break-word;
  word-break: normal;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
}

/* ── Stat Boxes (Integrated in We Are TRS Section) ── */
.ab-statsWrap {
  margin-top: 2.2rem;
  width: 100%;
}

.ab-statsGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
  width: 100%;
}

.ab-stat {
  padding: 1.3rem 1rem;
  background: rgba(4, 12, 34, 0.92);
  border: 1px solid rgba(0, 212, 255, 0.35);
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.6), inset 0 0 15px rgba(0, 212, 255, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  transition: all 0.28s ease;
}

.ab-stat::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #00d4ff, transparent);
  opacity: 0.95;
}

.ab-stat:hover {
  transform: translateY(-4px);
  border-color: rgba(0, 212, 255, 0.7);
  background: rgba(6, 18, 52, 0.98);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.75), 0 0 24px rgba(0, 212, 255, 0.3), inset 0 0 24px rgba(0, 212, 255, 0.12);
}

.ab-statVal {
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 3.4vw, 2.65rem);
  font-weight: 900;
  line-height: 1.1;
  color: #ffffff;
  background: linear-gradient(180deg, #ffffff 15%, #00d4ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 14px rgba(0, 212, 255, 0.75));
}

.ab-statLabel {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #f0f6ff;
  margin-top: 10px;
  text-shadow: 0 1px 5px rgba(0, 0, 0, 0.95);
}

/* ── Section 2: Dedicated Video Section (Video Only, No Controls) ── */
.ab-video-section {
  position: relative;
  overflow: hidden;
  padding: 4rem 0;
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
}

.ab-video-wrapper {
  max-width: 1100px;
  margin: 0 auto;
  width: 100%;
}

.ab-video-container {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 640px;
  background: #01040e;
  border: 1px solid rgba(0, 212, 255, 0.35);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.8), 0 0 35px rgba(0, 212, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.ab-standalone-video {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #01040e;
  display: block;
  border-radius: 15px;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}

.ab-standalone-media {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #01040e;
  display: block;
  border-radius: 15px;
  pointer-events: none;
  user-select: none;
}

/* ── Section 3: Core Values (What Drives Us) ── */
.ab-valuesGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--border);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
}
.ab-valueCard {
  padding: 2.4rem 1.75rem;
  background: rgba(3, 7, 24, 0.85);
  position: relative;
  transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.ab-valueCard::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--cyan);
  transform: scaleX(0);
  transition: transform 0.32s ease;
  transform-origin: left;
}
.ab-valueCard:hover {
  background: rgba(0, 212, 255, 0.05);
}
.ab-valueCard:hover::before {
  transform: scaleX(1);
}
.ab-valueIcon {
  font-size: 1.6rem;
  margin-bottom: 1.2rem;
  color: var(--cyan);
  filter: drop-shadow(0 0 8px rgba(0, 212, 255, 0.6));
}
.ab-valueTitle {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #ffffff;
  margin-bottom: 0.85rem;
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.35);
}
.ab-valueDesc {
  font-family: var(--font-body);
  font-size: 0.96rem;
  font-weight: 500;
  color: #c8d8f0;
  line-height: 1.65;
  letter-spacing: 0.01em;
  text-align: left;
  overflow-wrap: break-word;
  word-break: normal;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
}

/* ── Section 4: Faculty Cards ── */
.tm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 360px));
  gap: 1.8rem;
}

.tm-card {
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: 20px;
  overflow: hidden;
  background: #030712;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: pointer;
  user-select: none;
  max-width: 360px;
  width: 100%;
}

.tm-card:hover, .tm-card.is-tapped {
  transform: translateY(-6px) scale(1.01);
  border-color: rgba(0, 212, 255, 0.6);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.85), 0 0 30px rgba(0, 212, 255, 0.25);
}

.tm-card-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.tm-card:hover .tm-card-photo, .tm-card.is-tapped .tm-card-photo {
  transform: scale(1.06);
}

.tm-card-initials {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 3.5rem;
  font-weight: 900;
  color: rgba(0, 212, 255, 0.3);
  background: radial-gradient(circle at center, #091530 0%, #02050e 100%);
}

.tm-default-strip {
  position: absolute;
  inset-x: 0;
  bottom: 0;
  z-index: 4;
  padding: 2.5rem 1.4rem 1.2rem;
  background: linear-gradient(to top, rgba(1, 4, 14, 0.95) 0%, rgba(1, 4, 14, 0.65) 60%, transparent 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.tm-card:hover .tm-default-strip,
.tm-card.is-tapped .tm-default-strip {
  opacity: 0;
  transform: translateY(6px);
  pointer-events: none;
}

.tm-hover-overlay {
  position: absolute;
  inset: 0;
  z-index: 5;
  padding: 1.6rem 1.4rem;
  background: rgba(2, 6, 22, 0.84);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.tm-card:hover .tm-hover-overlay,
.tm-card.is-tapped .tm-hover-overlay {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.tm-member-name {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.2;
  margin: 0 0 4px 0;
  letter-spacing: -0.01em;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.95);
}

.tm-member-role {
  font-family: var(--font-body);
  font-size: 0.92rem;
  font-weight: 700;
  color: #00d4ff;
  margin: 0 0 3px 0;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.9);
}

.tm-member-role.purple { color: #c084fc; }
.tm-member-role.gold { color: #facc15; }
.tm-member-role.orange { color: #fb923c; }
.tm-member-role.green { color: #4ade80; }

.tm-member-team {
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 600;
  color: rgba(240, 246, 255, 0.9);
  margin: 0 0 2px 0;
  letter-spacing: 0.01em;
}

.tm-member-dept {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: rgba(0, 212, 255, 0.8);
  margin: 0 0 0.4rem 0;
  letter-spacing: 0.04em;
}

.tm-social-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.tm-glass-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #ffffff;
  transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
}

.tm-glass-btn svg {
  width: 15px;
  height: 15px;
  fill: currentColor;
}

.tm-glass-btn:hover {
  transform: scale(1.15) translateY(-2px);
}

.tm-glass-btn.linkedin:hover {
  background: #0a66c2;
  border-color: #0a66c2;
  color: #ffffff;
  box-shadow: 0 0 16px rgba(10, 102, 194, 0.6);
}

.tm-glass-btn.email:hover {
  background: #ea4335;
  border-color: #ea4335;
  color: #ffffff;
  box-shadow: 0 0 16px rgba(234, 67, 53, 0.6);
}

.ab-team-cta-wrap {
  margin-top: 3.8rem;
  text-align: center;
}

/* ── Responsive Viewport Optimizations ── */
@media (max-width: 1024px) {
  .ab-hero-section {
    padding: 2.8rem 0 2rem;
  }
  .ab-video-section {
    padding: 3rem 0;
  }
}

@media (max-width: 900px) {
  .ab-valuesGrid { grid-template-columns: repeat(2, 1fr); }
  .ab-statsGrid { grid-template-columns: repeat(3, 1fr); gap: 10px; }
}

@media (max-width: 768px) {
  .ab-hero-section {
    padding: 2.4rem 0 1.8rem;
  }
  .ab-mainHeading {
    font-size: clamp(2rem, 6.8vw, 2.8rem);
    margin-bottom: 0.85rem;
    text-align: center;
  }
  .ab-heroParagraphs {
    gap: 0.75rem;
  }
  .ab-heroText {
    font-size: 1.02rem;
    line-height: 1.8;
  }
  .ab-statsWrap {
    margin-top: 1.8rem;
  }
  .ab-video-section {
    padding: 2.5rem 0;
  }
  .ab-video-container {
    border-radius: 12px;
  }
}

@media (max-width: 640px) {
  .tm-grid {
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1.5rem;
    justify-content: center;
  }
}

@media (max-width: 580px) {
  .ab-hero-section {
    padding: 2.2rem 0 1.6rem;
  }
  .ab-statsGrid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    width: 100%;
  }
  .ab-statsGrid > .ab-stat:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    max-width: 100%;
    margin: 0;
    width: 100%;
  }
  .ab-stat { padding: 1.15rem 0.85rem; }
  .ab-statVal { font-size: 1.85rem; }
  .ab-statLabel { font-size: 0.68rem; letter-spacing: 0.12em; }
  .ab-valuesGrid { grid-template-columns: 1fr; }
  .ab-valueCard { padding: 1.4rem 1.15rem; }
}

@media (max-width: 480px) {
  .ab-hero-section {
    padding: 2rem 0 1.4rem;
  }
  .ab-mainHeading {
    font-size: clamp(1.85rem, 8.5vw, 2.35rem);
    margin-bottom: 0.75rem;
    text-align: center;
  }
  .ab-heroParagraphs {
    gap: 0.75rem;
    padding: 0;
  }
  .ab-heroText {
    font-size: 0.96rem;
    line-height: 1.72;
  }
  .ab-statsWrap {
    margin-top: 1.5rem;
  }
  .ab-video-section {
    padding: 1.8rem 0;
  }
  .ab-video-container {
    border-radius: 10px;
    border-color: rgba(0, 212, 255, 0.25);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 212, 255, 0.12);
  }
  .tm-grid {
    grid-template-columns: 1fr;
    max-width: 100%;
    width: 100%;
    margin: 0;
    gap: 1.25rem;
  }
  .tm-card {
    border-radius: 16px;
    min-height: 380px;
  }
  .tm-member-name {
    font-size: 1.25rem;
  }
}

@media (max-width: 360px) {
  .ab-statsGrid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .ab-statsGrid > .ab-stat:last-child:nth-child(odd) {
    max-width: 100%;
  }
  .ab-heroText {
    font-size: 0.92rem;
    line-height: 1.68;
  }
}
`;

import { useEffect, useState, useRef } from 'react';
import Footer from '../../components/Footer';
import HeroCanvas from '../../components/HeroCanvas';
import { Link } from 'react-router-dom';
import { fetchSiteData } from '../../services/website/websiteService';
import { ABOUT_CONTENT_KEY, DEFAULT_ABOUT_CONTENT, normalizeAboutContent } from '../../content/aboutContent';
import { resolveMediaUrl } from '../../services/mediaUrl';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';

const WE_ARE_TRS_PARAGRAPHS = [
  "The Robotics Society Sathyabama is a dynamic convergence of engineering, innovation, and intellectual curiosity.",
  "We transform ideas into meaningful possibilities through experimentation, collaboration, and technological exploration.",
  "TRS brings together aspiring engineers, creators, and problem-solvers driven by the pursuit of purposeful innovation.",
  "Through robotics and emerging technologies, we continuously challenge ourselves to learn, build, and evolve.",
  "We cultivate precision, ingenuity, resilience, and leadership through every project, event, and collaboration.",
  "Together, we strive not merely to witness the future of technology, but to engineer its possibilities."
];

function StatCounter({ value, className = "ab-statVal" }: { value: string; className?: string }) {
  const safeVal = String(value ?? '').trim() || '0';
  const [displayValue, setDisplayValue] = useState(safeVal);
  const ref = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  const match = safeVal.match(/^([^0-9]*)([0-9]+)(.*)$/);
  const prefix = match ? match[1] : '';
  const targetNum = match ? parseInt(match[2], 10) : NaN;
  const suffix = match ? match[3] : '';

  useEffect(() => {
    if (isNaN(targetNum)) {
      setDisplayValue(safeVal);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let rafId: number | null = null;

    const animate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      const duration = 1200;
      const startTime = performance.now();

      const updateCounter = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentNum = Math.floor(easeProgress * targetNum);

        setDisplayValue(`${prefix}${currentNum}${suffix}`);

        if (progress < 1) {
          rafId = requestAnimationFrame(updateCounter);
        } else {
          setDisplayValue(`${prefix}${targetNum}${suffix}`);
        }
      };

      rafId = requestAnimationFrame(updateCounter);
    };

    if (typeof IntersectionObserver === 'undefined') {
      animate();
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          animatedRef.current = true;
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '50px' }
    );

    observer.observe(el);

    if (animatedRef.current) {
      animate();
    } else {
      setDisplayValue(safeVal);
    }

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [safeVal, targetNum, prefix, suffix]);

  return (
    <div ref={ref} className={className}>
      {isNaN(targetNum) ? safeVal : displayValue}
    </div>
  );
}

export default function About() {
  const [content, setContent] = useState(DEFAULT_ABOUT_CONTENT);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [tappedFacultyId, setTappedFacultyId] = useState<string | null>(null);
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});
  const pageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useScrollAnimations(pageRef, [content, dataLoaded]);

  useEffect(() => {
    let isMounted = true;
    fetchSiteData().then(d => {
      if (!isMounted) return;
      const data = d as Record<string, unknown>;
      const next = normalizeAboutContent(data[ABOUT_CONTENT_KEY]);

      if (Array.isArray(data.trs_aboutStats) && data.trs_aboutStats.length > 0) {
        next.stats = normalizeAboutContent({ stats: data.trs_aboutStats }).stats;
      }
      if (Array.isArray(data.trs_aboutHistory) && data.trs_aboutHistory.length > 0) {
        next.timeline.items = normalizeAboutContent({ timeline: { items: data.trs_aboutHistory } }).timeline.items;
      }

      setContent(next);
      setDataLoaded(true);
    }).catch(() => {
      if (isMounted) setDataLoaded(true);
    });

    return () => { isMounted = false; };
  }, []);

  const getRoleColorClass = (roleStr?: string) => {
    const r = (roleStr || '').toLowerCase();
    if (r.includes('convenor') || r.includes('head') || r.includes('lead') || r.includes('chair')) return 'gold';
    if (r.includes('coordinator') || r.includes('professor') || r.includes('associate')) return 'purple';
    if (r.includes('mentor') || r.includes('admin')) return 'orange';
    if (r.includes('developer') || r.includes('engineer')) return 'green';
    return '';
  };

  const getFacultyInitials = (nameStr: string) => {
    const clean = nameStr.replace(/^Dr\.?\s*/i, '').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase() || 'FC';
  };

  const handlePhotoError = (id: string) => {
    setBrokenPhotos(prev => ({ ...prev, [id]: true }));
  };

  const convenors = content.faculty?.convenors || [];
  const coordinators = content.faculty?.coordinators || [];

  // Dedicated standalone video or media item from content.hero.media
  const activeMediaItem = content.hero.media?.find(m => m.type === 'video') || content.hero.media?.[0];
  const videoSrc = activeMediaItem ? resolveMediaUrl(activeMediaItem.src) : '/api/media/6a8db6424fa8ec018f80f2bd';

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.defaultMuted = true;
    v.muted = true;
    const playPromise = v.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  }, [videoSrc]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (!(e.target as HTMLElement).closest('.tm-card')) {
        setTappedFacultyId(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTappedFacultyId(null);
    };

    if (tappedFacultyId) {
      document.addEventListener('click', handleOutsideClick);
      document.addEventListener('touchstart', handleOutsideClick, { passive: true });
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [tappedFacultyId]);

  return (
    <div className={"ab-page"} ref={pageRef}>
      <style>{css}</style>

      {/* ── 1. First Section: WE ARE TRS + STAT BOXES ── */}
      <section className={"ab-hero-section"}>
        <HeroCanvas />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="ab-hero-content">
            {/* Header: WE ARE TRS */}
            <div className="ab-hero-top" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span className={"ab-sectionTag"}>◈ About TRS</span>
              <h1 className={"ab-mainHeading"}>
                We Are <span className="accent">TRS</span>
              </h1>
              <div className="ab-heroParagraphs">
                {WE_ARE_TRS_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index} className={"ab-heroText"}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Stat Boxes */}
            <div className="ab-statsWrap" data-reveal="up">
              <div className={"ab-statsGrid"} data-reveal-group data-reveal-stagger="0.08">
                {content.stats && content.stats.length > 0 ? (
                  content.stats.map(s => (
                    <div key={s.label} className={"ab-stat"} data-reveal-item data-reveal="scale">
                      <StatCounter value={s.value} />
                      <div className={"ab-statLabel"}>{s.label}</div>
                    </div>
                  ))
                ) : (
                  <div style={{ gridColumn: '1 / -1', padding: '2rem', color: '#00d4ff', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
                    Loading statistics...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Dedicated Video Section (Video Only, No Controls, Autoplay/Muted/Loop/PlaysInline) ── */}
      <section className={"ab-video-section"}>
        <div className="container">
          <div className="ab-video-wrapper" data-reveal="up">
            <div className="ab-video-container">
              {activeMediaItem && activeMediaItem.type === 'image' ? (
                <img
                  src={resolveMediaUrl(activeMediaItem.src)}
                  alt={activeMediaItem.title || 'About TRS'}
                  className="ab-standalone-media"
                  loading="lazy"
                />
              ) : (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster="/assets/backgrounds/sist-dome.jpg"
                  title={activeMediaItem?.title || 'About TRS Video'}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls={false}
                  preload="metadata"
                  className="ab-standalone-video"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Core Values (What Drives Us) ── */}
      <section className={`section section-darker`}>
        <div className="container">
          <div data-reveal="up">
            <span className={"ab-sectionTag"}>◈ Core.exe</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem', marginBottom: '1.75rem' }}>
              What <span className="accent">Drives Us</span>
            </h2>
          </div>
          <div className={"ab-valuesGrid"} data-reveal-group data-reveal-stagger="0.1">
            {content.values.map(v => (
              <div key={v.title} className={"ab-valueCard"} data-reveal-item data-reveal="up" data-hover-tilt>
                <div className={"ab-valueIcon"}>{v.icon}</div>
                <div className={"ab-valueTitle"}>{v.title}</div>
                <div className={"ab-valueDesc"}>{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Faculty Section (Convenor + Coordinators + View Our Team) ── */}
      <section id="faculty-section" className={`section section-dark`}>
        <div className="container">
          {/* Faculty Convenor */}
          <div data-reveal="up">
            <span className={"ab-sectionTag"}>{content.faculty?.convenorTag || '◈ Institutional Leadership'}</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
              {content.faculty?.convenorTitlePrefix || 'Faculty'} <span className="accent">{content.faculty?.convenorTitleAccent || 'Convenor'}</span>
            </h2>
          </div>

          <div className="tm-grid" data-reveal-group data-reveal-stagger="0.08" style={{ marginTop: '1.5rem' }}>
            {convenors.map((member, idx) => {
              const cardId = `convenor-${idx}`;
              const isTapped = tappedFacultyId === cardId;
              const initials = getFacultyInitials(member.name);
              const isBroken = brokenPhotos[cardId];
              const roleColorClass = getRoleColorClass(member.role || 'Convenor');

              return (
                <div
                  key={cardId}
                  className={`tm-card ${isTapped ? 'is-tapped' : ''}`}
                  data-reveal-item
                  data-reveal="up"
                  data-hover-tilt
                  tabIndex={0}
                  role="button"
                  aria-label={`${member.name}, ${member.role || 'Faculty Convenor'}`}
                  onClick={() => setTappedFacultyId(isTapped ? null : cardId)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setTappedFacultyId(isTapped ? null : cardId);
                    }
                  }}
                >
                  {/* Photo Background / Initials */}
                  {member.photo && !isBroken ? (
                    <img
                      src={resolveMediaUrl(member.photo)}
                      alt={member.name}
                      className="tm-card-photo"
                      loading="lazy"
                      onError={() => handlePhotoError(cardId)}
                    />
                  ) : (
                    <div className="tm-card-initials">{initials || 'FC'}</div>
                  )}

                  {/* Default State Bottom Strip */}
                  <div className="tm-default-strip">
                    <h3 className="tm-member-name">{member.name}</h3>
                    <div className={`tm-member-role ${roleColorClass}`}>
                      {member.role || 'Faculty Convenor'}
                    </div>
                    {(member.email || member.linkedin) && (
                      <div className="tm-social-row" style={{ marginTop: '0.6rem' }}>
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="tm-glass-btn email"
                            title="Email"
                            onClick={e => e.stopPropagation()}
                          >
                            <svg viewBox="0 0 24 24">
                              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                            </svg>
                          </a>
                        )}
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tm-glass-btn linkedin"
                            title="LinkedIn"
                            onClick={e => e.stopPropagation()}
                          >
                            <svg viewBox="0 0 24 24">
                              <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Translucent Hover Overlay */}
                  <div className="tm-hover-overlay">
                    <h3 className="tm-member-name">{member.name}</h3>
                    <div className={`tm-member-role ${roleColorClass}`}>
                      {member.role || 'Faculty Convenor'}
                    </div>
                    {member.dept && (
                      <div className="tm-member-dept">
                        {member.dept}
                      </div>
                    )}
                    <div className="tm-member-team">
                      The Robotics Society — Sathyabama
                    </div>

                    {(member.email || member.linkedin) && (
                      <div className="tm-social-row" style={{ marginTop: '0.8rem' }}>
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="tm-glass-btn email"
                            title="Email"
                            onClick={e => e.stopPropagation()}
                          >
                            <svg viewBox="0 0 24 24">
                              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                            </svg>
                          </a>
                        )}
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tm-glass-btn linkedin"
                            title="LinkedIn"
                            onClick={e => e.stopPropagation()}
                          >
                            <svg viewBox="0 0 24 24">
                              <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Faculty Coordinators */}
          {coordinators.length > 0 && (
            <>
              <div data-reveal="up" style={{ marginTop: '4.5rem' }}>
                <h2 className="section-title">
                  {content.faculty?.coordinatorsTitlePrefix || 'Faculty'} <span className="accent">{content.faculty?.coordinatorsTitleAccent || 'Coordinators'}</span>
                </h2>
              </div>

              <div className="tm-grid" data-reveal-group data-reveal-stagger="0.08" style={{ marginTop: '2rem' }}>
                {coordinators.map((member, idx) => {
                  const cardId = `coordinator-${idx}`;
                  const isTapped = tappedFacultyId === cardId;
                  const initials = getFacultyInitials(member.name);
                  const isBroken = brokenPhotos[cardId];
                  const roleColorClass = getRoleColorClass(member.role || 'Coordinator');

                  return (
                    <div
                      key={cardId}
                      className={`tm-card ${isTapped ? 'is-tapped' : ''}`}
                      data-reveal-item
                      data-reveal="up"
                      data-hover-tilt
                      tabIndex={0}
                      role="button"
                      aria-label={`${member.name}, ${member.role || 'Faculty Coordinator'}`}
                      onClick={() => setTappedFacultyId(isTapped ? null : cardId)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setTappedFacultyId(isTapped ? null : cardId);
                        }
                      }}
                    >
                      {/* Photo Background / Initials */}
                      {member.photo && !isBroken ? (
                        <img
                          src={resolveMediaUrl(member.photo)}
                          alt={member.name}
                          className="tm-card-photo"
                          loading="lazy"
                          onError={() => handlePhotoError(cardId)}
                        />
                      ) : (
                        <div className="tm-card-initials">{initials || 'CO'}</div>
                      )}

                      {/* Default State Bottom Strip */}
                      <div className="tm-default-strip">
                        <h3 className="tm-member-name">{member.name}</h3>
                        <div className={`tm-member-role ${roleColorClass}`}>
                          {member.role || 'Faculty Coordinator'}
                        </div>
                        {(member.email || member.linkedin) && (
                          <div className="tm-social-row" style={{ marginTop: '0.6rem' }}>
                            {member.email && (
                              <a
                                href={`mailto:${member.email}`}
                                className="tm-glass-btn email"
                                title="Email"
                                onClick={e => e.stopPropagation()}
                              >
                                <svg viewBox="0 0 24 24">
                                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                </svg>
                              </a>
                            )}
                            {member.linkedin && (
                              <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="tm-glass-btn linkedin"
                                title="LinkedIn"
                                onClick={e => e.stopPropagation()}
                              >
                                <svg viewBox="0 0 24 24">
                                  <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z"/>
                                </svg>
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Translucent Hover Overlay */}
                      <div className="tm-hover-overlay">
                        <h3 className="tm-member-name">{member.name}</h3>
                        <div className={`tm-member-role ${roleColorClass}`}>
                          {member.role || 'Faculty Coordinator'}
                        </div>
                        {member.dept && (
                          <div className="tm-member-dept">
                            {member.dept}
                          </div>
                        )}
                        <div className="tm-member-team">
                          The Robotics Society — Sathyabama
                        </div>

                        {(member.email || member.linkedin) && (
                          <div className="tm-social-row" style={{ marginTop: '0.8rem' }}>
                            {member.email && (
                              <a
                                href={`mailto:${member.email}`}
                                className="tm-glass-btn email"
                                title="Email"
                                onClick={e => e.stopPropagation()}
                              >
                                <svg viewBox="0 0 24 24">
                                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                </svg>
                              </a>
                            )}
                            {member.linkedin && (
                              <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="tm-glass-btn linkedin"
                                title="LinkedIn"
                                onClick={e => e.stopPropagation()}
                              >
                                <svg viewBox="0 0 24 24">
                                  <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z"/>
                                </svg>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* View Our Team Button */}
          <div className="ab-team-cta-wrap" data-reveal="up">
            <Link to="/team" className="btn btn-primary" style={{ padding: '0.85rem 2.4rem', letterSpacing: '0.12em' }}>
              <span>View Our Team →</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
