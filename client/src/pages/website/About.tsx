const css = `
.ab-page { padding-top: 70px; }

/* ── Hero Section (Full Viewport Height & Image Focus) ── */
.ab-hero {
  position: relative;
  overflow: hidden;
  min-height: calc(100vh - 70px);
  min-height: calc(100dvh - 70px);
  padding: 4.5rem 0 3.5rem;
  background: var(--bg1);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  box-sizing: border-box;
}
.ab-heroMedia {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}
.ab-heroMediaItem {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 800ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;
}
.ab-heroMediaItem.active {
  opacity: 1;
}
.ab-heroMediaItem img, .ab-heroMediaItem video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  display: block;
  filter: contrast(1.08) brightness(0.98) saturate(1.1);
  transform: translateZ(0);
}
.ab-heroMediaShade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(90deg, rgba(1, 2, 8, 0.78) 0%, rgba(1, 2, 8, 0.42) 42%, rgba(1, 2, 8, 0.1) 75%, rgba(1, 2, 8, 0.4) 100%),
    linear-gradient(180deg, rgba(1, 2, 8, 0.25) 0%, transparent 40%, rgba(1, 2, 8, 0.85) 100%);
  pointer-events: none;
}

.ab-heroContent {
  max-width: 600px;
}

.ab-heroTitle {
  font-family: var(--font-display);
  font-size: clamp(2.3rem, 4.4vw, 3.8rem);
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.02;
  letter-spacing: -0.01em;
  color: #fff;
  margin-bottom: 1.8rem;
  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.95), 0 0 30px rgba(0, 212, 255, 0.2);
}
.ab-heroCta {
  display: flex;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
}
.ab-heroStats {
  display: flex;
  gap: 2rem;
}
.ab-heroStat {
  display: flex;
  flex-direction: column;
}
.ab-heroStat strong, .ab-heroStatNum {
  font-family: var(--font-display);
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--cyan);
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.95), 0 0 16px rgba(0, 212, 255, 0.3);
}
.ab-heroStat span {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(232, 240, 255, 0.85);
  margin-top: 2px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.95);
}

.ab-sectionTag { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(0,212,255,0.55); border: 1px solid rgba(0,212,255,0.18); padding: 4px 10px; margin-bottom: 0.75rem; }

.ab-missionGrid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 4.5rem;
  align-items: center;
}
.ab-missionText {
  font-family: var(--font-body);
  font-size: clamp(1.05rem, 1.8vw, 1.22rem);
  font-weight: 700;
  color: #e8f0ff;
  line-height: 1.9;
  letter-spacing: 0.015em;
  margin-top: 1.25rem;
}
.ab-statsGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.ab-stat {
  padding: 1.6rem 1rem;
  background: rgba(4, 10, 28, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.28);
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5), inset 0 0 15px rgba(0, 212, 255, 0.05);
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
  background: linear-gradient(90deg, transparent, var(--cyan), transparent);
  opacity: 0.8;
}
.ab-stat:hover {
  transform: translateY(-4px);
  border-color: rgba(0, 212, 255, 0.6);
  background: rgba(6, 16, 44, 0.95);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 212, 255, 0.25), inset 0 0 20px rgba(0, 212, 255, 0.1);
}
.ab-statVal {
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.2vw, 2.5rem);
  font-weight: 900;
  line-height: 1.1;
  color: #ffffff;
  background: linear-gradient(180deg, #ffffff 15%, #00d4ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 12px rgba(0, 212, 255, 0.65));
}
.ab-statLabel {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #e8f0ff;
  margin-top: 8px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9);
}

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
  font-size: 0.98rem;
  font-weight: 600;
  color: #e8f0ff;
  line-height: 1.8;
  letter-spacing: 0.01em;
}

/* ── EXACT TEAM MEMBER CARD STYLING (MATCHING TEAM PAGE) ── */
.tm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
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
@media (min-width: 1400px) {
  .ab-heroTitle {
    font-size: 3.8rem;
  }
  .ab-heroMediaItem img, .ab-heroMediaItem video {
    object-position: center 30%;
  }
}

@media (max-width: 1024px) {
  .ab-heroMediaItem img, .ab-heroMediaItem video {
    object-position: center 30%;
  }
  .ab-heroMediaShade {
    background:
      linear-gradient(90deg, rgba(1, 2, 8, 0.72) 0%, rgba(1, 2, 8, 0.38) 48%, rgba(1, 2, 8, 0.12) 80%, rgba(1, 2, 8, 0.45) 100%),
      linear-gradient(180deg, rgba(1, 2, 8, 0.2) 0%, transparent 40%, rgba(1, 2, 8, 0.8) 100%);
  }
}

@media (max-width: 900px) {
  .ab-missionGrid { grid-template-columns: 1fr; gap: 2.5rem; }
  .ab-statsGrid { grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .ab-valuesGrid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .ab-hero {
    min-height: calc(100vh - 70px);
    min-height: calc(100dvh - 70px);
    padding: 3.5rem 0 3rem;
  }
  .ab-heroTitle {
    font-size: clamp(2rem, 6.5vw, 2.9rem);
    margin-bottom: 1.4rem;
  }
  .ab-heroMediaItem img, .ab-heroMediaItem video {
    object-position: center 25%;
    filter: contrast(1.1) brightness(1.06) saturate(1.15);
  }
  .ab-heroMediaShade {
    background:
      linear-gradient(180deg, rgba(1, 2, 8, 0.52) 0%, rgba(1, 2, 8, 0.18) 45%, rgba(1, 2, 8, 0.82) 100%);
  }
  .ab-heroCta {
    gap: 1.4rem;
  }
  .ab-heroStats {
    gap: 1.4rem;
    background: rgba(2, 6, 22, 0.65);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    padding: 0.75rem 1.25rem;
    border-radius: 12px;
    border: 1px solid rgba(0, 212, 255, 0.22);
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
  .ab-statsGrid { grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .ab-stat { padding: 1.15rem 0.75rem; }
  .ab-statVal { font-size: 1.75rem; }
  .ab-statLabel { font-size: 0.62rem; letter-spacing: 0.14em; }
  .ab-valuesGrid { grid-template-columns: 1fr; }
  .ab-valueCard { padding: 1.6rem 1.25rem; }
}

@media (max-width: 480px) {
  .ab-hero {
    min-height: calc(100vh - 70px);
    min-height: calc(100dvh - 70px);
    padding: 3rem 0 2.5rem;
  }
  .ab-heroTitle {
    font-size: clamp(1.85rem, 8.5vw, 2.4rem);
    margin-bottom: 1.2rem;
  }
  .ab-heroMediaItem img, .ab-heroMediaItem video {
    object-position: center 20%;
    filter: contrast(1.12) brightness(1.1) saturate(1.2);
  }
  .ab-heroMediaShade {
    background:
      linear-gradient(180deg, rgba(1, 2, 8, 0.45) 0%, rgba(1, 2, 8, 0.14) 45%, rgba(1, 2, 8, 0.78) 100%);
  }
  .ab-heroCta {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.2rem;
  }
  .tm-grid {
    grid-template-columns: 1fr;
    max-width: 340px;
    margin: 0 auto;
  }
  .tm-card {
    border-radius: 16px;
    min-height: 380px;
  }
  .tm-member-name {
    font-size: 1.25rem;
  }
}

@media (max-height: 500px) and (orientation: landscape) {
  .ab-hero {
    min-height: calc(100vh - 70px);
    min-height: calc(100dvh - 70px);
    padding: 2.5rem 0 2rem;
  }
}
`;

import { useEffect, useState, useRef } from 'react';
import Footer from '../../components/Footer';
import { Link } from 'react-router-dom';
import { fetchSiteData } from '../../services/website/websiteService';
import { ABOUT_CONTENT_KEY, DEFAULT_ABOUT_CONTENT, normalizeAboutContent } from '../../content/aboutContent';
import { resolveMediaUrl } from '../../services/mediaUrl';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import type { AboutHeroMediaItem, FacultyMember } from '../../types';

function StatCounter({ value, className = "ab-statVal" }: { value: string; className?: string }) {
  const [displayValue, setDisplayValue] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const match = value.match(/^([^0-9]*)([0-9]+)(.*)$/);
  const prefix = match ? match[1] : '';
  const targetNum = match ? parseInt(match[2], 10) : NaN;
  const suffix = match ? match[3] : '';

  useEffect(() => {
    if (isNaN(targetNum)) {
      setDisplayValue(value);
      return;
    }

    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setDisplayValue(value);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.disconnect();

          const duration = 1600;
          const startTime = performance.now();

          const updateCounter = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentNum = Math.floor(easeProgress * targetNum);

            setDisplayValue(`${prefix}${currentNum}${suffix}`);

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              setDisplayValue(`${prefix}${targetNum}${suffix}`);
            }
          };

          requestAnimationFrame(updateCounter);
        }
      },
      { threshold: 0.15, rootMargin: '50px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, targetNum, prefix, suffix, hasAnimated]);

  return (
    <div ref={ref} className={className}>
      {isNaN(targetNum) ? value : (hasAnimated ? displayValue : `${prefix}0${suffix}`)}
    </div>
  );
}

export default function About() {
  const [content, setContent] = useState(DEFAULT_ABOUT_CONTENT);
  const [activeMedia, setActiveMedia] = useState(0);
  const [tappedFacultyId, setTappedFacultyId] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useScrollAnimations(pageRef, [content]);

  useEffect(() => {
    fetchSiteData().then(d => {
      const data = d as Record<string, unknown>;
      const next = normalizeAboutContent(data[ABOUT_CONTENT_KEY]);

      if (Array.isArray(data.trs_aboutStats)) {
        next.stats = normalizeAboutContent({ stats: data.trs_aboutStats }).stats;
      }
      if (Array.isArray(data.trs_aboutHistory)) {
        next.timeline.items = normalizeAboutContent({ timeline: { items: data.trs_aboutHistory } }).timeline.items;
      }

      setContent(next);
    }).catch(() => null);
  }, []);

  useEffect(() => {
    if (content.hero.media.length < 2) {
      setActiveMedia(0);
      return;
    }

    const timer = window.setInterval(() => {
      setActiveMedia(current => (current + 1) % content.hero.media.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [content.hero.media.length]);

  const scrollToFaculty = () => {
    const el = document.getElementById('faculty-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getMediaStyle = (media: AboutHeroMediaItem) => ({
    objectPosition: (media.focalX !== undefined && media.focalX !== null) || (media.focalY !== undefined && media.focalY !== null)
      ? `${media.focalX ?? 50}% ${media.focalY ?? 50}%`
      : undefined,
    transform: media.zoom && media.zoom !== 1 ? `scale(${media.zoom})` : undefined,
  });

  const getRoleColorClass = (roleStr?: string) => {
    const r = (roleStr || '').toLowerCase();
    if (r.includes('convenor') || r.includes('head') || r.includes('lead') || r.includes('chair')) return 'gold';
    if (r.includes('coordinator') || r.includes('professor') || r.includes('associate')) return 'purple';
    if (r.includes('mentor') || r.includes('admin')) return 'orange';
    if (r.includes('developer') || r.includes('engineer')) return 'green';
    return '';
  };

  const convenors = content.faculty?.convenors || [];
  const coordinators = content.faculty?.coordinators || [];

  return (
    <div className={"ab-page"} ref={pageRef}>
      <style>{css}</style>

      {/* ── 1. About Hero (Image-Focused, Clean Viewport Height, Refined Text Scale) ── */}
      <section className={"ab-hero"}>
        <div className="cyber-grid" />
        <div className={`ab-heroMedia ${content.hero.mediaTransition}`}>
          {content.hero.media.map((media, index) => (
            <div key={`${media.src}-${index}`} className={`ab-heroMediaItem ${index === activeMedia ? 'active' : ''}`}>
              {media.type === 'video' ? (
                <video src={resolveMediaUrl(media.src)} title={media.title} muted loop playsInline autoPlay style={getMediaStyle(media)} />
              ) : (
                <img src={resolveMediaUrl(media.src)} alt={media.title || 'About TRS'} style={getMediaStyle(media)} loading="eager" decoding="async" />
              )}
            </div>
          ))}
        </div>
        <div className="ab-heroMediaShade" />
        <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <div data-reveal="up" className="ab-heroContent">
            <h1 className={"ab-heroTitle"}>
              {content.hero.titlePrefix}<span className="accent"> {content.hero.titleAccent}</span>
            </h1>
            <div className={"ab-heroCta"}>
              <button type="button" onClick={scrollToFaculty} className="btn btn-primary">
                <span>{content.hero.primaryButtonLabel || 'Meet the Team'}</span>
              </button>
              <div className={"ab-heroStats"}>
                {content.hero.stats.slice(0, 2).map(s => (
                  <div key={`${s.value}-${s.label}`} className={"ab-heroStat"}>
                    <StatCounter value={s.value} className="ab-heroStatNum" /><span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Mission + Stats ── */}
      <section className={`section section-dark`}>
        <div className="cyber-grid" />
        <div className="container">
          <div className={"ab-missionGrid"}>
            <div data-reveal="left">
              <span className={"ab-sectionTag"}>{content.mission.tag || '◉ Core Directive'}</span>
              <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                {content.mission.titlePrefix || 'Our'} <span className="accent">{content.mission.titleAccent || 'Mission'}</span>
              </h2>
              {content.mission.paragraphs && content.mission.paragraphs.length > 0 ? (
                content.mission.paragraphs.map((paragraph, index) => (
                  <p key={index} className={"ab-missionText"} style={index ? { marginTop: '0.75rem' } : undefined}>
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className={"ab-missionText"}>
                  Our mission is to empower students to transform ideas into impactful technological solutions through robotics, artificial intelligence, and hands-on innovation. We strive to cultivate technical excellence, collaborative thinking, and practical problem-solving while creating an environment where students can research, experiment, and build technologies that shape tomorrow.
                </p>
              )}
            </div>
            <div className={"ab-statsGrid"} data-reveal-group data-reveal-stagger="0.08">
              {content.stats.map(s => (
                <div key={s.label} className={"ab-stat"} data-reveal-item data-reveal="scale">
                  <StatCounter value={s.value} />
                  <div className={"ab-statLabel"}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Core Values ── */}
      <section className={`section section-darker`}>
        <div className="container">
          <div data-reveal="up">
            <span className={"ab-sectionTag"}>◈ Core.exe</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem', marginBottom: '2.5rem' }}>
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
        <div className="cyber-grid" />
        <div className="container">
          {/* Faculty Convenor */}
          <div data-reveal="up">
            <span className={"ab-sectionTag"}>{content.faculty?.convenorTag || '◈ Institutional Leadership'}</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
              {content.faculty?.convenorTitlePrefix || 'Faculty'} <span className="accent">{content.faculty?.convenorTitleAccent || 'Convenor'}</span>
            </h2>
          </div>

          <div className="tm-grid" data-reveal-group data-reveal-stagger="0.08" style={{ marginTop: '2rem' }}>
            {convenors.map((member, idx) => {
              const cardId = `convenor-${idx}`;
              const isTapped = tappedFacultyId === cardId;
              const initials = member.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
              const roleColorClass = getRoleColorClass(member.role || 'Convenor');

              return (
                <div
                  key={cardId}
                  className={`tm-card ${isTapped ? 'is-tapped' : ''}`}
                  data-reveal-item
                  data-reveal="up"
                  data-hover-tilt
                  onClick={() => setTappedFacultyId(isTapped ? null : cardId)}
                >
                  {/* Photo Background / Initials */}
                  {member.photo ? (
                    <img
                      src={resolveMediaUrl(member.photo)}
                      alt={member.name}
                      className="tm-card-photo"
                      loading="lazy"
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
                      The Robotics Society · Sathyabama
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
                  const initials = member.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
                  const roleColorClass = getRoleColorClass(member.role || 'Coordinator');

                  return (
                    <div
                      key={cardId}
                      className={`tm-card ${isTapped ? 'is-tapped' : ''}`}
                      data-reveal-item
                      data-reveal="up"
                      data-hover-tilt
                      onClick={() => setTappedFacultyId(isTapped ? null : cardId)}
                    >
                      {/* Photo Background / Initials */}
                      {member.photo ? (
                        <img
                          src={resolveMediaUrl(member.photo)}
                          alt={member.name}
                          className="tm-card-photo"
                          loading="lazy"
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
                          The Robotics Society · Sathyabama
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
