const css = `
.ev-page { padding-top: 70px; }

/* ── Hero Section ── */
.ev-hero {
  padding: 5.5rem 0 4rem;
  background: var(--bg1);
  border-bottom: 1px solid var(--border);
  position: relative;
  overflow: hidden;
  text-align: center;
}
.ev-heroContent {
  max-width: 920px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.ev-heroTitle {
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
.ev-heroDesc {
  font-family: var(--font-body);
  font-size: clamp(1.05rem, 1.8vw, 1.22rem);
  font-weight: 700;
  color: #e8f0ff;
  line-height: 1.95;
  letter-spacing: 0.015em;
  margin: 0 auto;
  text-align: center;
  max-width: 920px;
}

/* ── Filter Tabs ── */
.ev-tabs {
  display: flex;
  justify-content: center;
  gap: 0.85rem;
  margin-bottom: 3rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.15);
  padding-bottom: 1.4rem;
  flex-wrap: wrap;
}
.ev-tab {
  background: rgba(4, 12, 34, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.25);
  color: #e8f0ff;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  padding: 9px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.ev-tab:hover {
  color: #ffffff;
  border-color: #00d4ff;
  background: rgba(0, 212, 255, 0.12);
  transform: translateY(-2px);
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.25);
}
.ev-tab.active {
  color: #010208;
  border-color: #00d4ff;
  background: #00d4ff;
  font-weight: 900;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.6);
}

/* ── Event Grid ── */
.ev-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 1.85rem;
  align-items: stretch;
}

/* ── Clean Typography-Focused Event Card (No Images, Flexible Natural Growth) ── */
.ev-card {
  background: rgba(4, 12, 34, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(0, 212, 255, 0.22);
  border-radius: 18px;
  padding: 2rem 1.85rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
  min-height: 380px;
  height: 100%;
}
.ev-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.6), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.ev-card:hover {
  transform: translateY(-6px) scale(1.015);
  border-color: rgba(0, 212, 255, 0.5);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.7), 0 0 24px rgba(0, 212, 255, 0.2);
}
.ev-card:hover::before {
  opacity: 1;
}

.ev-card-content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.ev-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.95rem;
}
.ev-type {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #00d4ff;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
}
.ev-title {
  font-family: var(--font-display);
  font-size: clamp(1.22rem, 1.8vw, 1.45rem);
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 0 16px rgba(0, 212, 255, 0.3);
  line-height: 1.35;
  margin: 0 0 0.95rem 0;
}
.ev-desc {
  font-family: var(--font-body);
  font-size: 0.98rem;
  font-weight: 600;
  color: #e8f0ff;
  line-height: 1.8;
  letter-spacing: 0.012em;
  margin-bottom: 1.5rem;
  white-space: pre-line;
  word-break: break-word;
  overflow-wrap: break-word;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.85);
}

.ev-card-bottom {
  margin-top: auto;
  display: flex;
  flex-direction: column;
}

/* ── Date & Venue Meta ── */
.ev-meta-box {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  border-top: 1px solid rgba(0, 212, 255, 0.16);
  padding-top: 1.15rem;
  margin-bottom: 1.3rem;
}
.ev-meta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}
.ev-meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: #e8f0ff;
  letter-spacing: 0.04em;
}
.ev-meta-icon {
  color: #00d4ff;
  font-size: 0.85rem;
  filter: drop-shadow(0 0 6px rgba(0, 212, 255, 0.6));
  flex-shrink: 0;
}
.ev-meta-val {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ── CTA Buttons ── */
.ev-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
}
.ev-cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #010208;
  background: #00d4ff;
  border: 1px solid #00d4ff;
  padding: 11px 18px;
  min-height: 44px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  text-decoration: none;
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.35);
  touch-action: manipulation;
}
.ev-cta-btn:hover {
  background: #ffffff;
  border-color: #ffffff;
  color: #010208;
  transform: translateY(-2px);
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.6);
}
.ev-cta-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #00d4ff;
  background: rgba(0, 212, 255, 0.08);
  border: 1px solid rgba(0, 212, 255, 0.35);
  padding: 11px 18px;
  min-height: 44px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  text-decoration: none;
  touch-action: manipulation;
}
.ev-cta-outline:hover {
  background: rgba(0, 212, 255, 0.2);
  border-color: #00d4ff;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.4);
}
.ev-closedText {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  color: #ff5050;
  background: rgba(255, 80, 80, 0.08);
  border: 1px solid rgba(255, 80, 80, 0.25);
  padding: 9px 16px;
  border-radius: 8px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.ev-toastMsg {
  margin-top: 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: rgba(255, 210, 0, 0.9);
  background: rgba(255, 210, 0, 0.1);
  border: 1px solid rgba(255, 210, 0, 0.25);
  padding: 6px 12px;
  border-radius: 6px;
  text-align: center;
}

.ev-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 5rem 2rem;
  border: 1px dashed rgba(0, 212, 255, 0.15);
  border-radius: 16px;
  background: rgba(3, 8, 28, 0.25);
  backdrop-filter: blur(8px);
  max-width: 480px;
  margin: 2rem auto;
}
.ev-emptyIcon {
  font-size: 2.5rem;
  color: rgba(0, 212, 255, 0.25);
  margin-bottom: 1.25rem;
}
.ev-emptyTitle {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 0.5rem;
}
.ev-emptyDesc {
  font-size: 0.88rem;
  color: var(--text-dim);
  line-height: 1.6;
}

@media (max-width: 640px) {
  .ev-grid { grid-template-columns: 1fr; gap: 1.25rem; }
  .ev-card { padding: 1.35rem; }
  .ev-meta-grid { grid-template-columns: 1fr; gap: 0.45rem; }
  .ev-hero { padding: 3.5rem 0 2.5rem; }
  .ev-tabs { gap: 0.5rem; margin-bottom: 2rem; }
  .ev-tab { padding: 7px 16px; font-size: 0.72rem; letter-spacing: 0.1em; }
}

@media (max-width: 480px) {
  .ev-card { padding: 1.15rem; border-radius: 14px; }
  .ev-title { font-size: 1.2rem; }
}
`;

import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { fetchEvents } from '../../services/website/websiteService';
import { fetchGalleryByEvent } from '../../services/galleryService';
import { getEventStatus } from '../../utils/eventUtils';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
import type { ClubEvent } from '../../types';

export default function Events() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed'>('all');
  const [emptyGalleryToast, setEmptyGalleryToast] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useScrollAnimations(pageRef, [events.length, filter]);

  useEffect(() => {
    fetchEvents()
      .then(d => setEvents(d as ClubEvent[]))
      .catch(() => null)
      .finally(() => setLoading(false));
  }, []);

  const handleViewGallery = async (eventId: string) => {
    try {
      const g = await fetchGalleryByEvent(eventId);
      if (g && g.images && g.images.length > 0) {
        navigate(`/gallery?eventId=${eventId}`);
      } else {
        setEmptyGalleryToast(eventId);
        setTimeout(() => setEmptyGalleryToast(null), 3500);
      }
    } catch {
      // Fallback navigate to gallery anyway
      navigate(`/gallery?eventId=${eventId}`);
    }
  };

  const filteredEvents = events.filter(e => {
    if (filter === 'all') return true;
    return getEventStatus(e.date, e.time) === filter;
  });

  return (
    <div className={"ev-page"} ref={pageRef}>
      <style>{css}</style>
      <section className={"ev-hero"}>
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up" className="ev-heroContent">
            <h1 className="ev-heroTitle">Our <span className="accent">Events</span></h1>
            <p className={"ev-heroDesc"}>
              Our events provide a dynamic platform for technological exploration, collaboration, and innovation. Through workshops, hackathons, competitions, and technical sessions, we transform theoretical knowledge into practical expertise. Each experience is designed to challenge perspectives, cultivate problem-solving abilities, and inspire the next generation of engineers.
            </p>
          </div>
        </div>
      </section>

      <section className={`section section-darker`}>
        <div className="container">
          <div className="ev-tabs" data-reveal="fade">
            <button className={`ev-tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
              All Events
            </button>
            <button className={`ev-tab ${filter === 'upcoming' ? 'active' : ''}`} onClick={() => setFilter('upcoming')}>
              Upcoming
            </button>
            <button className={`ev-tab ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>
              Completed
            </button>
          </div>

          {loading && <Loader fullScreen={false} />}

          {!loading && filteredEvents.length === 0 && (
            <div className="ev-empty">
              <div className="ev-emptyIcon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>
              <h3 className="ev-emptyTitle">No Events Found</h3>
              <p className="ev-emptyDesc">
                {filter === 'upcoming'
                  ? 'Stay tuned! We are planning exciting events. Check back soon.'
                  : filter === 'completed'
                  ? 'No completed events found.'
                  : 'No events have been added to the calendar yet.'}
              </p>
            </div>
          )}

          {!loading && filteredEvents.length > 0 && (
            <div className={"ev-grid"} data-reveal-group data-reveal-stagger="0.08">
              {filteredEvents.map(e => {
                const status = getEventStatus(e.date, e.time);
                const isCompleted = status === 'completed';

                return (
                  <div key={e._id} className="ev-card" data-reveal-item data-reveal="up" data-hover-tilt>
                    <div className="ev-card-content">
                      <div className="ev-card-top">
                        <div className={`status-badge status-${status}`}>
                          <span className="pulse-dot" style={{ width: 4, height: 4 }} />
                          {status.toUpperCase()}
                        </div>
                        {(e.type || e.category) && (
                          <div className="ev-type">{e.type || e.category}</div>
                        )}
                      </div>

                      <h3 className="ev-title">{e.title}</h3>
                      <p className="ev-desc">{e.desc || e.description}</p>
                    </div>

                    <div className="ev-card-bottom">
                      <div className="ev-meta-box">
                        <div className="ev-meta-grid">
                          <div className="ev-meta-item">
                            <span className="ev-meta-icon">◉</span>
                            <span className="ev-meta-val" title={e.date || 'TBA'}>
                              {e.date || 'TBA'}
                            </span>
                          </div>
                          <div className="ev-meta-item">
                            <span className="ev-meta-icon">▣</span>
                            <span className="ev-meta-val" title={e.venue || e.location || 'Sathyabama Campus'}>
                              {e.venue || e.location || 'Sathyabama Campus'}
                            </span>
                          </div>
                        </div>
                        {e.time && (
                          <div className="ev-meta-item" style={{ marginTop: '0.35rem' }}>
                            <span className="ev-meta-icon">◈</span>
                            <span className="ev-meta-val" title={e.time}>{e.time}</span>
                          </div>
                        )}
                      </div>

                      <div className="ev-card-footer">
                        {isCompleted ? (
                          <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
                            <button
                              className="ev-cta-outline"
                              onClick={() => handleViewGallery(e._id)}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                              View Event →
                            </button>
                            {emptyGalleryToast === e._id && (
                              <div className="ev-toastMsg">
                                Gallery will be available soon.
                              </div>
                            )}
                          </div>
                        ) : e.regClosed ? (
                          <span className="ev-closedText">Registration Closed</span>
                        ) : e.regLink ? (
                          <a href={e.regLink} target="_blank" rel="noopener noreferrer" className="ev-cta-btn">
                            View Event →
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="ev-cta-outline"
                            onClick={() => handleViewGallery(e._id)}
                          >
                            View Event →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
