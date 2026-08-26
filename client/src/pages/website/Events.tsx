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

const css = `
.ev-hero {
  position: relative;
  min-height: 48vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 5.5rem 0 3.5rem;
  overflow: hidden;
  border-bottom: 1px solid var(--border);
}
.ev-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(0, 212, 255, 0.08) 0%, transparent 70%);
  pointer-events: none;
}
.ev-heroContent {
  max-width: 920px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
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

/* Filter Tabs */
.ev-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}
.ev-tab {
  background: rgba(3, 8, 28, 0.6);
  border: 1px solid rgba(232, 240, 255, 0.12);
  color: var(--text-dim);
  padding: 10px 24px;
  border-radius: 30px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  backdrop-filter: blur(8px);
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.ev-tab:hover {
  border-color: rgba(0, 212, 255, 0.4);
  color: #fff;
  background: rgba(0, 212, 255, 0.05);
}
.ev-tab.active {
  background: rgba(0, 212, 255, 0.12);
  border-color: var(--cyan);
  color: #fff;
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.25);
}

/* Event Grid */
.ev-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 2rem;
}

/* Event Card */
.ev-card {
  background: rgba(3, 8, 28, 0.75);
  border: 1px solid rgba(0, 212, 255, 0.16);
  border-radius: 20px;
  padding: 1.8rem 1.6rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  position: relative;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}
.ev-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.4), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.ev-card:hover::before { opacity: 1; }
.ev-card:hover {
  border-color: rgba(0, 212, 255, 0.4);
  transform: translateY(-5px);
  box-shadow: 0 16px 45px rgba(0, 0, 0, 0.6), 0 0 25px rgba(0, 212, 255, 0.12);
}

.ev-card-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.ev-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 20px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.status-upcoming {
  background: rgba(0, 212, 255, 0.1);
  color: var(--cyan);
  border: 1px solid rgba(0, 212, 255, 0.3);
}
.status-completed {
  background: rgba(255, 255, 255, 0.05);
  color: rgba(232, 240, 255, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
.status-live {
  background: rgba(255, 60, 60, 0.12);
  color: #ff5050;
  border: 1px solid rgba(255, 60, 60, 0.35);
}
.pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
}

.ev-type {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: rgba(232, 240, 255, 0.6);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.ev-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 800;
  color: #fff;
  line-height: 1.3;
  letter-spacing: 0.01em;
}
.ev-desc {
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: rgba(232, 240, 255, 0.72);
  line-height: 1.75;
}

/* Event Coordinators Block */
.ev-coordinators-block {
  margin-top: 1.25rem;
  padding-top: 1.1rem;
  border-top: 1px solid rgba(0, 212, 255, 0.14);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.ev-coordinators-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cyan);
  display: flex;
  align-items: center;
  gap: 6px;
}
.ev-coordinators-grid {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.ev-coord-card-public {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(2, 6, 22, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.18);
  border-radius: 12px;
  padding: 8px 12px;
  transition: all 0.25s ease;
}
.ev-coord-card-public:hover {
  background: rgba(0, 212, 255, 0.06);
  border-color: rgba(0, 212, 255, 0.4);
  transform: translateX(3px);
}
.ev-coord-photo-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center;
  border: 2px solid var(--cyan);
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.35);
  flex-shrink: 0;
  background: #010208;
}
.ev-coord-fallback-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(3, 8, 28, 0.9));
  border: 2px solid var(--cyan);
  color: var(--cyan);
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.3);
}
.ev-coord-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.ev-coord-name {
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ev-coord-designation {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cyan);
  display: flex;
  align-items: center;
  gap: 4px;
}

/* Event Meta */
.ev-card-bottom {
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.ev-meta-box {
  background: rgba(1, 4, 18, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.1);
  border-radius: 12px;
  padding: 0.85rem 1rem;
}
.ev-meta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
}
.ev-meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: rgba(232, 240, 255, 0.7);
  overflow: hidden;
}
.ev-meta-icon {
  color: var(--cyan);
  font-size: 0.8rem;
  flex-shrink: 0;
}
.ev-meta-val {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* CTA Buttons */
.ev-card-footer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.ev-cta-btn {
  flex: 1;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--cyan);
  color: #010208;
  border-radius: 10px;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.35);
  border: none;
}
.ev-cta-btn:hover {
  background: #ffffff;
  color: #010208;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 212, 255, 0.5);
}
.ev-cta-outline {
  flex: 1;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: transparent;
  color: var(--cyan);
  border: 1px solid rgba(0, 212, 255, 0.35);
  border-radius: 10px;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s ease;
}
.ev-cta-outline:hover {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--cyan);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
}
.ev-closedText {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 44px;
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

@media (max-width: 768px) {
  .ev-hero { padding: 3.5rem 0 2.5rem; }
  .ev-grid { grid-template-columns: 1fr; max-width: 520px; margin: 0 auto; gap: 1.5rem; }
}

@media (max-width: 640px) {
  .ev-grid { grid-template-columns: 1fr; gap: 1.25rem; max-width: 100%; }
  .ev-card { padding: 1.4rem 1.2rem; min-height: auto; }
  .ev-meta-grid { grid-template-columns: 1fr; gap: 0.45rem; }
  .ev-tabs { gap: 0.5rem; margin-bottom: 2rem; }
  .ev-tab { padding: 8px 18px; font-size: 0.74rem; letter-spacing: 0.1em; min-height: 44px; }
}

@media (max-width: 480px) {
  .ev-card { padding: 1.25rem 1rem; border-radius: 16px; }
  .ev-title { font-size: 1.25rem; }
  .ev-desc { font-size: 0.92rem; line-height: 1.72; }
}
`;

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
      navigate(`/gallery?eventId=${eventId}`);
    }
  };

  const filteredEvents = events.filter(e => {
    if (filter === 'all') return true;
    return getEventStatus(e.date, e.time) === filter;
  });

  return (
    <div className="ev-page" ref={pageRef}>
      <style>{css}</style>
      <section className="ev-hero">
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up" className="ev-heroContent">
            <h1 className="ev-heroTitle">Our <span className="accent">Events</span></h1>
            <p className="ev-heroDesc">
              Our events provide a dynamic platform for technological exploration, collaboration, and innovation. Through workshops, hackathons, competitions, and technical sessions, we transform theoretical knowledge into practical expertise. Each experience is designed to challenge perspectives, cultivate problem-solving abilities, and inspire the next generation of engineers.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-darker">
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
            <div className="ev-grid" data-reveal-group data-reveal-stagger="0.08">
              {filteredEvents.map(e => {
                const status = getEventStatus(e.date, e.time);
                const isCompleted = status === 'completed';

                return (
                  <div key={e._id} className="ev-card" data-reveal-item data-reveal="up" data-hover-tilt>
                    <div className="ev-card-content">
                      <div className="ev-card-top">
                        <div className={`status-badge status-${status}`}>
                          <span className="pulse-dot" />
                          {status.toUpperCase()}
                        </div>
                        {(e.type || e.category) && (
                          <div className="ev-type">{e.type || e.category}</div>
                        )}
                      </div>

                      <h3 className="ev-title">{e.title}</h3>
                      <p className="ev-desc">{e.desc || e.description}</p>

                      {/* ── Event Coordinators Section (Hidden if none) ── */}
                      {e.coordinators && e.coordinators.length > 0 && (
                        <div className="ev-coordinators-block">
                          <div className="ev-coordinators-label">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                              <circle cx="9" cy="7" r="4" />
                              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            Event Coordinators
                          </div>
                          <div className="ev-coordinators-grid">
                            {e.coordinators.map((c, idx) => {
                              const isObj = c.memberId && typeof c.memberId === 'object';
                              const name = (isObj ? (c.memberId as any).name : c.name) || 'Event Coordinator';
                              const photo = (isObj ? (c.memberId as any).photo : c.photo) || '';
                              const initial = name ? name[0]?.toUpperCase() : 'C';

                              return (
                                <div key={idx} className="ev-coord-card-public">
                                  {photo ? (
                                    <img src={photo} alt={name} className="ev-coord-photo-circle" />
                                  ) : (
                                    <div className="ev-coord-fallback-circle">{initial}</div>
                                  )}
                                  <div className="ev-coord-details">
                                    <span className="ev-coord-name">{name}</span>
                                    <span className="ev-coord-designation">
                                      <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--cyan)' }} />
                                      Event Coordinator
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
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
                          <div className="ev-meta-item" style={{ marginTop: '0.45rem' }}>
                            <span className="ev-meta-icon">◈</span>
                            <span className="ev-meta-val" title={e.time}>{e.time}</span>
                          </div>
                        )}
                      </div>

                      <div className="ev-card-footer">
                        {isCompleted ? (
                          <button
                            type="button"
                            className="ev-cta-btn"
                            onClick={() => handleViewGallery(e._id)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                              <circle cx="8.5" cy="8.5" r="1.5"/>
                              <polyline points="21 15 16 10 5 21"/>
                            </svg>
                            View Gallery →
                          </button>
                        ) : (
                          <>
                            {e.regClosed ? (
                              <span className="ev-closedText" style={{ flex: 1 }}>Closed</span>
                            ) : e.regLink ? (
                              <a href={e.regLink} target="_blank" rel="noopener noreferrer" className="ev-cta-btn" style={{ flex: 1 }}>
                                Register →
                              </a>
                            ) : null}
                            <button
                              type="button"
                              className="ev-cta-outline"
                              onClick={() => handleViewGallery(e._id)}
                              style={{ flex: 1 }}
                            >
                              Gallery →
                            </button>
                          </>
                        )}
                      </div>
                      
                      {emptyGalleryToast === e._id && (
                        <div className="ev-toastMsg">
                          Gallery will be available soon.
                        </div>
                      )}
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
