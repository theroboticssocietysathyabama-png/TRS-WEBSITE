const css = `
.ev-page { padding-top: 70px; }
.ev-hero { padding: 5rem 0 3.5rem; background: var(--bg1); border-bottom: 1px solid var(--border); position: relative; overflow: hidden; }
.ev-heroDesc { font-size: 1.05rem; color: rgba(232,240,255,0.72); max-width: 540px; line-height: 1.85; margin-top: 0.85rem; }

.ev-tabs {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 3rem;
  border-bottom: 1px solid var(--border);
  padding-bottom: 1.25rem;
  flex-wrap: wrap;
}
.ev-tab {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-dim);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  padding: 8px 22px;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.ev-tab:hover {
  color: var(--white);
  border-color: rgba(0, 212, 255, 0.18);
  background: rgba(0, 212, 255, 0.02);
}
.ev-tab.active {
  color: var(--cyan);
  border-color: var(--cyan);
  background: rgba(0, 212, 255, 0.06);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.12);
}

.ev-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}
.ev-card { padding: 1.75rem; display: flex; flex-direction: column; }
.ev-type {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.45), 0 0 1px rgba(255, 255, 255, 0.9);
  margin-bottom: 0.45rem;
}
.ev-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.4), 0 0 2px rgba(255, 255, 255, 0.85);
  line-height: 1.3;
  margin-bottom: 0.65rem;
}
.ev-desc {
  font-size: 0.98rem;
  font-weight: 500;
  color: #ffffff;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.25), 0 0 1px rgba(255, 255, 255, 0.7);
  line-height: 1.75;
  margin-bottom: 1.1rem;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.ev-meta {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  border-top: 1px solid rgba(0,212,255,0.1);
  padding-top: 1rem;
}
.ev-metaRow {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 500;
  color: #ffffff;
  text-shadow: 0 0 6px rgba(0, 212, 255, 0.3), 0 0 1px rgba(255, 255, 255, 0.7);
  letter-spacing: 0.06em;
}
.ev-metaIcon {
  color: var(--cyan);
  filter: drop-shadow(0 0 5px rgba(0, 212, 255, 0.65));
  font-size: 0.82rem;
  flex-shrink: 0;
}

.ev-regBtn {
  display: inline-flex; align-self: flex-start;
  margin-top: 1.2rem;
  font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.16em;
  color: var(--cyan); border: 1px solid rgba(0,212,255,0.28);
  padding: 7px 16px; border-radius: 6px; transition: all 0.2s ease;
  text-decoration: none;
}
.ev-regBtn:hover { background: rgba(0,212,255,0.08); border-color: var(--cyan); }

.ev-galleryBtn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  margin-top: 1.2rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #ffffff;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.35);
  padding: 8px 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.12);
}

.ev-galleryBtn:hover {
  transform: translateY(-2px) scale(1.03);
  background: rgba(0, 212, 255, 0.25);
  border-color: #00d4ff;
  color: #ffffff;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.4);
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

@media (max-width: 600px) { .ev-grid { grid-template-columns: 1fr; } }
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
          <div data-reveal="up">
            <p className="section-label">Calendar</p>
            <h1 className="section-title">Club <span className="accent">Events</span></h1>
            <p className={"ev-heroDesc"}>Workshops, competitions, hackathons, and meetups — everything happening at TRS.</p>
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
                  <div key={e._id} className={`card ${"ev-card"}`} data-reveal-item data-reveal="up" data-hover-tilt>
                    <div className={`status-badge status-${status}`} style={{ marginBottom: '1rem' }}>
                      <span className="pulse-dot" style={{ width: 4, height: 4 }} />
                      {status.toUpperCase()}
                    </div>
                    <div className={"ev-type"}>{e.type ?? e.category}</div>
                    <h3 className={"ev-title"}>{e.title}</h3>
                    <p className={"ev-desc"}>{e.desc ?? e.description}</p>
                    <div className={"ev-meta"}>
                      {e.date && <div className={"ev-metaRow"}><span className={"ev-metaIcon"}>◉</span>{e.date}</div>}
                      {e.time && <div className={"ev-metaRow"}><span className={"ev-metaIcon"}>◈</span>{e.time}</div>}
                      {e.venue && <div className={"ev-metaRow"}><span className={"ev-metaIcon"}>▣</span>{e.venue}</div>}
                      {e.seats && <div className={"ev-metaRow"}><span className={"ev-metaIcon"}>◌</span>{e.seats}</div>}
                    </div>

                    {e.regLink && status === 'upcoming' && (
                      e.regClosed ? (
                        <span className="ev-closedText" style={{ marginTop: '1.2rem', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#ff5050', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'inline-block' }}>Registration Closed</span>
                      ) : (
                        <a href={e.regLink} target="_blank" rel="noopener noreferrer" className={"ev-regBtn"}>Register →</a>
                      )
                    )}

                    {/* View Gallery button on completed events */}
                    {isCompleted && (
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <button
                          className="ev-galleryBtn"
                          onClick={() => handleViewGallery(e._id)}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                          View Gallery
                        </button>
                        {emptyGalleryToast === e._id && (
                          <div className="ev-toastMsg">
                            Gallery will be available soon.
                          </div>
                        )}
                      </div>
                    )}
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
