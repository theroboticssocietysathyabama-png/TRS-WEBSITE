
const css = `
.ab-page { padding-top: 70px; }
.ab-hero { padding: 6rem 0 4rem; background: var(--bg1); border-bottom: 1px solid var(--border); position: relative; overflow: hidden; min-height: 60vh; display: flex; align-items: center; }
.ab-logoRow { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
.ab-heroLogo { height: 72px; width: auto; object-fit: contain; border-radius: 6px; filter: drop-shadow(0 0 8px rgba(0,212,255,0.25)); }
.ab-eyebrow { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.32em; text-transform: uppercase; color: rgba(0,212,255,0.55); margin-bottom: 1rem; }
.ab-heroTitle { font-family: var(--font-display); font-size: clamp(3rem,6vw,5.5rem); font-weight: 900; text-transform: uppercase; line-height: 0.96; color: #fff; margin-bottom: 1.5rem; }
.ab-heroDesc { font-size: 1.05rem; color: rgba(232,240,255,0.78); max-width: 560px; line-height: 1.9; margin-bottom: 2.5rem; border-left: 1px solid rgba(0,212,255,0.25); padding-left: 1.2rem; }
.ab-heroCta { display: flex; align-items: center; gap: 2rem; flex-wrap: wrap; }
.ab-heroStats { display: flex; gap: 2rem; }
.ab-heroStat { display: flex; flex-direction: column; }
.ab-heroStat strong { font-family: var(--font-display); font-size: 1.6rem; font-weight: 700; color: var(--cyan); }
.ab-heroStat span { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-top: 2px; }
.ab-heroMedia { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
.ab-heroMediaItem { position: absolute; inset: 0; opacity: 0; transition: opacity 600ms ease; will-change: opacity; }
.ab-heroMediaItem.active { opacity: 0.85; }
.ab-heroMediaItem img, .ab-heroMediaItem video { width: 100%; height: 100%; object-fit: cover; display: block; transform: translateZ(0); }
.ab-heroMediaShade { position: absolute; inset: 0; z-index: 1; background: linear-gradient(90deg, rgba(1,2,8,0.85) 0%, rgba(1,2,8,0.4) 50%, rgba(1,2,8,0.8) 100%); pointer-events: none; }

.ab-sectionTag { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(0,212,255,0.55); border: 1px solid rgba(0,212,255,0.18); padding: 4px 10px; margin-bottom: 0.75rem; }

.ab-missionGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; }
.ab-missionText { font-size: 1.05rem; color: rgba(232,240,255,0.78); line-height: 1.9; margin-top: 1.1rem; }
.ab-statsGrid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); align-self: start; }
.ab-stat { padding: 1.4rem 1.1rem; background: var(--bg1); transition: background 0.22s; }
.ab-stat:hover { background: rgba(0,212,255,0.04); }
.ab-statVal { font-family: var(--font-display); font-size: 1.9rem; font-weight: 900; color: var(--cyan); }
.ab-statLabel { font-family: var(--font-mono); font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-top: 3px; }

.ab-valuesGrid { display: grid; grid-template-columns: repeat(4,1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); }
.ab-valueCard { padding: 2.2rem 1.6rem; background: var(--bg2); position: relative; transition: background 0.25s; }
.ab-valueCard::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:var(--cyan); transform:scaleX(0); transition:transform 0.32s; transform-origin:left; }
.ab-valueCard:hover { background: rgba(0,212,255,0.03); }
.ab-valueCard:hover::before { transform: scaleX(1); }
.ab-valueIcon { font-size: 1.5rem; margin-bottom: 1.1rem; color: var(--cyan); }
.ab-valueTitle { font-family: var(--font-display); font-size: 0.88rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--white); margin-bottom: 0.7rem; }
.ab-valueDesc { font-size: 0.95rem; color: rgba(232,240,255,0.72); line-height: 1.75; }

.ab-timeline { position: relative; max-width: 820px; margin: 0 auto; }
.ab-tlLine { position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: linear-gradient(to bottom, transparent, rgba(0,212,255,0.35), transparent); transform: translateX(-50%); }
.ab-tlItem { display: grid; grid-template-columns: 1fr 18px 1fr; gap: 1.75rem; align-items: center; margin-bottom: 3rem; }
.ab-tlRight .ab-tlYear { order: 3; text-align: left; }
.ab-tlRight .ab-tlBox  { order: 1; text-align: right; }
.ab-tlRight .ab-tlDot  { order: 2; }
.ab-tlYear { font-family: var(--font-display); font-size: 1.4rem; font-weight: 900; color: rgba(0,212,255,0.6); text-align: right; }
.ab-tlDot { width: 14px; height: 14px; border-radius: 50%; background: var(--cyan); border: 3px solid var(--bg2); box-shadow: 0 0 14px rgba(0,212,255,0.7); justify-self: center; position: relative; z-index: 1; }
.ab-tlBox { padding: 1.25rem 1.4rem; border: 1px solid var(--border); background: rgba(0,212,255,0.02); border-radius: 10px; transition: border-color 0.22s, background 0.22s; }
.ab-tlBox:hover { border-color: rgba(0,212,255,0.28); background: rgba(0,212,255,0.04); }
.ab-tlEvent { font-family: var(--font-display); font-size: 0.92rem; font-weight: 700; color: var(--white); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.45rem; }
.ab-tlDetail { font-size: 0.9rem; color: rgba(232,240,255,0.65); line-height: 1.7; }

@media (max-width: 900px) {
  .ab-missionGrid { grid-template-columns: 1fr; gap: 3rem; }
  .ab-statsGrid { grid-template-columns: repeat(2,1fr); }
  .ab-valuesGrid { grid-template-columns: repeat(2,1fr); }
  .ab-tlItem { grid-template-columns: 1fr; }
  .ab-tlLine, .ab-tlDot { display: none; }
  .ab-tlRight .ab-tlYear, .ab-tlRight .ab-tlBox, .ab-tlRight .ab-tlDot { order: unset; text-align: left; }
  .ab-tlYear { font-size: 1.1rem; color: rgba(0,212,255,0.75); }
}
@media (max-width: 540px) { .ab-valuesGrid { grid-template-columns: 1fr; } }
`;
import { useEffect, useState, useRef } from 'react';
import Footer from '../../components/Footer';
import { Link } from 'react-router-dom';
import { fetchSiteData } from '../../services/website/websiteService';
import { ABOUT_CONTENT_KEY, DEFAULT_ABOUT_CONTENT, normalizeAboutContent } from '../../content/aboutContent';
import { resolveMediaUrl } from '../../services/mediaUrl';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import type { AboutHeroMediaItem } from '../../types';

export default function About() {
  const [content, setContent] = useState(DEFAULT_ABOUT_CONTENT);
  const [activeMedia, setActiveMedia] = useState(0);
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

  const getMediaStyle = (media: AboutHeroMediaItem) => ({
    objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%`,
    transform: `scale(${media.zoom ?? 1})`,
  });

  return (
    <div className={"ab-page"} ref={pageRef}>
      <style>{css}</style>

      {/* Hero */}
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
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up">
            <p className={"ab-eyebrow"}>{content.hero.eyebrow}</p>
            <div className={"ab-logoRow"}>
              <img src="/assets/logos/sathyabama-logo.jpg" alt="Sathyabama" className={"ab-heroLogo"} />
              <img src="/assets/logos/trs-logo.jpg" alt="TRS" className={"ab-heroLogo"} />
            </div>
            <h1 className={"ab-heroTitle"}>{content.hero.titlePrefix}<span className="accent"> {content.hero.titleAccent}</span></h1>
            <p className={"ab-heroDesc"}>{content.hero.description}</p>
            <div className={"ab-heroCta"}>
              <Link to={content.hero.primaryButtonTo || '/team'} className="btn"><span>{content.hero.primaryButtonLabel}</span></Link>
              <div className={"ab-heroStats"}>
                {content.hero.stats.map(s => (
                  <div key={`${s.value}-${s.label}`} className={"ab-heroStat"}>
                    <strong>{s.value}</strong><span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission + Stats */}
      <section className={`section section-dark`}>
        <div className="cyber-grid" />
        <div className="container">
          <div className={"ab-missionGrid"}>
            <div data-reveal="left">
              <span className={"ab-sectionTag"}>{content.mission.tag}</span>
              <h2 className="section-title" style={{ marginTop: '0.5rem' }}>{content.mission.titlePrefix} <span className="accent">{content.mission.titleAccent}</span></h2>
              {content.mission.paragraphs.map((paragraph, index) => (
                <p key={index} className={"ab-missionText"} style={index ? { marginTop: '0.75rem' } : undefined}>{paragraph}</p>
              ))}
            </div>
            <div className={"ab-statsGrid"} data-reveal-group data-reveal-stagger="0.08">
              {content.stats.map(s => (
                <div key={s.label} className={"ab-stat"} data-reveal-item data-reveal="scale">
                  <div className={"ab-statVal"}>{s.value}</div>
                  <div className={"ab-statLabel"}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`section section-darker`}>
        <div className="container">
          <div data-reveal="up">
            <span className={"ab-sectionTag"}>◈ Core.exe</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem', marginBottom: '2.5rem' }}>What <span className="accent">Drives Us</span></h2>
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

      <Footer />
    </div>
  );
}
