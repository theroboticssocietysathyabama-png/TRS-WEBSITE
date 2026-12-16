const css = `
.db { display:flex; flex-direction:column; gap:2rem; }

/* Welcome Header */
.db-welcome-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 0.5rem;
}
.db-welcome-title { 
  font-family: var(--font-display);
  font-size: 1.8rem; 
  font-weight: 900; 
  color: #fff; 
  letter-spacing: -0.01em; 
  text-transform: uppercase;
  text-shadow: 0 0 16px rgba(0, 212, 255, 0.3);
}
.db-welcome-sub { 
  font-size: .95rem; 
  color: var(--text-dim); 
  margin-top: .3rem; 
  font-family: var(--font-body);
}

.db-live-pill {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 800;
  color: #00ffa0;
  background: rgba(0, 255, 160, 0.1);
  border: 1px solid rgba(0, 255, 160, 0.3);
  padding: 6px 16px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.db-live-pill.degraded {
  color: #ffd200;
  background: rgba(255, 210, 0, 0.1);
  border-color: rgba(255, 210, 0, 0.35);
}
.db-live-pill.offline {
  color: #ff6b6b;
  background: rgba(255, 107, 107, 0.1);
  border-color: rgba(255, 107, 107, 0.35);
}
.db-alert-banner {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 107, 107, 0.35);
  background: rgba(255, 107, 107, 0.08);
  color: #ff8e8e;
}
.db-alert-banner.degraded {
  border-color: rgba(255, 210, 0, 0.35);
  background: rgba(255, 210, 0, 0.08);
  color: #ffd200;
}

/* Stats grid */
.db-stats { 
  display: grid; 
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); 
  gap: 1.25rem; 
}

.db-stat-card {
  background: rgba(3, 8, 28, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex; 
  flex-direction: column; 
  gap: 0.85rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  transition: all .28s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  overflow: hidden;
}
.db-stat-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.5), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.db-stat-card:hover::before { opacity: 1; }
.db-stat-card:hover { 
  border-color: rgba(0, 212, 255, 0.4); 
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(0, 212, 255, 0.2); 
  transform: translateY(-4px); 
}

.db-stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.db-stat-icon { 
  color: var(--accent); 
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(0, 212, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(0, 212, 255, 0.2);
  font-size: 1.2rem;
}

.db-stat-num { 
  font-family: var(--font-mono);
  font-size: 2.2rem; 
  font-weight: 800; 
  color: #fff; 
  line-height: 1.1; 
  letter-spacing: -0.02em; 
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.3);
}
.db-stat-label { 
  font-size: .82rem; 
  color: var(--text-dim); 
  font-weight: 700; 
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-top: 0.2rem;
}
.db-stat-hint { 
  font-family: var(--font-mono);
  font-size: .7rem; 
  color: rgba(0, 212, 255, 0.7); 
  margin-top: .15rem; 
}

/* Section title */
.db-section {
  font-family: var(--font-mono);
  font-size: .75rem; 
  font-weight: 800;
  letter-spacing: .2em; 
  text-transform: uppercase;
  color: var(--accent); 
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 10px;
}
.db-section::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(0, 212, 255, 0.25), transparent);
}

/* Quick Ticker Box Widget */
.db-ticker-widget {
  background: rgba(3, 8, 28, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.25);
  border-radius: 16px;
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
  flex-wrap: wrap;
}
.db-ticker-text {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Layout Split */
.db-split-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
}

@media (max-width: 992px) {
  .db-split-grid { grid-template-columns: 1fr; }
}

/* Activity Card */
.db-card-panel {
  background: rgba(3, 8, 28, 0.7);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border);
  border-radius: 16px; 
  padding: 1.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.db-panel-title { 
  font-family: var(--font-display);
  font-size: .95rem; 
  font-weight: 800; 
  color: #fff; 
  margin-bottom: 1.25rem; 
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Timeline */
.db-timeline {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}
.db-timeline-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.08);
}
.db-timeline-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.db-tl-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
  margin-top: 6px;
  flex-shrink: 0;
}
.db-tl-text {
  font-size: 0.95rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.35;
}
.db-tl-time {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-dim);
  margin-top: 2px;
}

/* Health Widget List */
.db-health-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(0, 212, 255, 0.08);
  font-family: var(--font-mono);
  font-size: 0.78rem;
}
.db-health-item:last-child { border-bottom: none; }
.db-health-key { color: var(--text-dim); }
.db-health-val { color: var(--accent); font-weight: 700; }

/* Quick actions */
.db-actions-grid { 
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem; 
}

.db-action-btn {
  display: inline-flex; 
  align-items: center; 
  justify-content: center;
  gap: 8px;
  padding: .85rem 1.2rem;
  border-radius: 12px;
  font-family: var(--font-mono);
  font-size: .78rem; 
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none; 
  cursor: pointer;
  transition: all .25s ease;
  border: 1px solid rgba(0, 212, 255, 0.25);
  background: rgba(0, 212, 255, 0.05);
  color: var(--accent);
}
.db-action-btn:hover { 
  background: rgba(0, 212, 255, 0.18); 
  border-color: var(--accent); 
  color: #fff; 
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 212, 255, 0.25);
}
.db-action-btn.primary {
  background: var(--accent); 
  border-color: var(--accent); 
  color: #010208;
  box-shadow: 0 4px 16px rgba(0, 212, 255, 0.3);
}
.db-action-btn.primary:hover { 
  background: #fff; 
  border-color: #fff;
  color: #010208;
  box-shadow: 0 6px 24px rgba(255, 255, 255, 0.4);
}

/* Modal Popup */
.db-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.88);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.db-modal-box {
  background: rgba(3, 8, 28, 0.96);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 16px;
  padding: 1.75rem;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.95);
}
`;

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboardStats } from '../../services/admin/dashboardService';
import type { DashboardStats } from '../../services/admin/dashboardService';
import { useAuth } from '../../context/AuthContext';
import type { ClubEvent } from '../../types';
import Loader from '../../components/Loader';
import { fetchGalleries } from '../../services/galleryService';
import { fetchBlogs } from '../../services/blogService';
import { getBadges } from '../../services/badgeService';
import { getAllTickers, getActiveTickers, createTicker, updateTicker } from '../../services/tickerService';
import { fetchHealth, fetchJoinRequests } from '../../services/website/websiteService';
import { getEventStatus } from '../../utils/eventUtils';
import type { TickerItem } from '../../types/ticker';

export interface SystemHealthStatus {
  overall: 'operational' | 'degraded' | 'offline';
  pillLabel: string;
  pillColor: string;
  apiLabel: string;
  apiColor: string;
  dbLabel: string;
  dbColor: string;
}

export function interpretHealthStatus(healthPayload: unknown, probeFailed: boolean): SystemHealthStatus {
  if (
    probeFailed ||
    !healthPayload ||
    typeof healthPayload !== 'object' ||
    (healthPayload as { status?: unknown }).status !== 'ok'
  ) {
    return {
      overall: 'offline',
      pillLabel: 'API OFFLINE',
      pillColor: '#ff6b6b',
      apiLabel: 'Unreachable',
      apiColor: '#ff6b6b',
      dbLabel: 'Unknown',
      dbColor: '#ff6b6b',
    };
  }

  const payload = healthPayload as { mongo?: unknown; mongoReadyState?: unknown };
  const mongoRaw = typeof payload.mongo === 'string' ? payload.mongo.trim().toLowerCase() : '';
  const readyState = typeof payload.mongoReadyState === 'number' ? payload.mongoReadyState : -1;

  if (readyState === 1 || mongoRaw === 'connected') {
    return {
      overall: 'operational',
      pillLabel: 'SYSTEM OPERATIONAL',
      pillColor: '#00ffa0',
      apiLabel: 'Operational',
      apiColor: '#00ffa0',
      dbLabel: 'Connected',
      dbColor: '#00ffa0',
    };
  }

  if (readyState === 2 || mongoRaw === 'connecting') {
    return {
      overall: 'degraded',
      pillLabel: 'DEGRADED (DB CONNECTING)',
      pillColor: '#ffd200',
      apiLabel: 'Operational',
      apiColor: '#00ffa0',
      dbLabel: 'Connecting',
      dbColor: '#ffd200',
    };
  }

  const formattedMongo = mongoRaw ? mongoRaw.charAt(0).toUpperCase() + mongoRaw.slice(1) : 'Disconnected';
  return {
    overall: 'degraded',
    pillLabel: 'DEGRADED (DB OFFLINE)',
    pillColor: '#ffd200',
    apiLabel: 'Operational',
    apiColor: '#00ffa0',
    dbLabel: formattedMongo,
    dbColor: '#ff6b6b',
  };
}

function isTickerCurrentlyActive(item: TickerItem): boolean {
  if (!item.enabled) return false;
  if (!item.expiry) return true;
  const expMs = new Date(item.expiry).getTime();
  return !Number.isNaN(expMs) && expMs > Date.now();
}

export default function Dashboard() {
  const { admin } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [healthStatus, setHealthStatus] = useState<SystemHealthStatus>(() => interpretHealthStatus(null, true));
  const [galleryCount, setGalleryCount] = useState<number>(0);
  const [galleryStorageMB, setGalleryStorageMB] = useState<string>('0');
  const [blogTotal, setBlogTotal] = useState<number>(0);
  const [blogPublished, setBlogPublished] = useState<number>(0);
  const [badgeTotal, setBadgeTotal] = useState<number>(0);
  const [joinCount, setJoinCount] = useState<number>(0);
  const [allTickers, setAllTickers] = useState<TickerItem[]>([]);
  const [activeTickerCount, setActiveTickerCount] = useState<number>(0);
  const [tickerText, setTickerText] = useState<string>('No active ticker announcement');
  const [pageLoading, setPageLoading] = useState(true);

  // Quick Ticker Modal
  const [showTickerModal, setShowTickerModal] = useState<boolean>(false);
  const [tickerTargetId, setTickerTargetId] = useState<string>('__new__');
  const [newTickerText, setNewTickerText] = useState<string>('');
  const [tickerError, setTickerError] = useState<string | null>(null);
  const [tickerSaving, setTickerSaving] = useState<boolean>(false);

  const firstName = admin?.name?.split(' ')[0] ?? 'Administrator';

  const applyTickersState = (list: TickerItem[]) => {
    setAllTickers(list);
    const activeOnes = list.filter(isTickerCurrentlyActive);
    setActiveTickerCount(activeOnes.length);
    setTickerText(activeOnes[0]?.title || 'No active ticker announcement');
  };

  const loadAllDashboardData = async () => {
    setPageLoading(true);
    try {
      const [healthRes, dashRes, galRes, blogRes, badgeRes, tickRes, joinRes] = await Promise.all([
        fetchHealth().catch(() => null),
        fetchDashboardStats().catch(() => null),
        fetchGalleries().catch(() => ({ galleries: [], stats: { totalGalleries: 0, totalImages: 0, storageUsedMB: '0' } })),
        fetchBlogs({ admin: true }).catch(() => []),
        getBadges().catch(() => []),
        getAllTickers().catch(() => getActiveTickers().catch(() => [])),
        fetchJoinRequests().catch(() => []),
      ]);

      setHealthStatus(interpretHealthStatus(healthRes, healthRes === null));
      setStats(dashRes);
      setGalleryCount(galRes.stats?.totalImages || 0);
      setGalleryStorageMB(galRes.stats?.storageUsedMB || '0');
      setBlogTotal(blogRes.length);
      setBlogPublished(blogRes.filter(b => b.status === 'Published').length);
      setBadgeTotal(badgeRes.length);
      setJoinCount(Array.isArray(joinRes) ? joinRes.length : 0);

      const tickersList = Array.isArray(tickRes) ? tickRes : [];
      applyTickersState(tickersList);
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    loadAllDashboardData();
  }, []);

  const handleUpdateTicker = async () => {
    const cleanTitle = newTickerText.trim();
    if (!cleanTitle || tickerSaving) return;
    setTickerError(null);
    setTickerSaving(true);
    try {
      if (tickerTargetId !== '__new__') {
        const updated = await updateTicker(tickerTargetId, {
          title: cleanTitle,
          enabled: true,
        });
        applyTickersState(allTickers.map(item => (item._id === updated._id ? updated : item)));
      } else {
        const created = await createTicker({
          title: cleanTitle,
          type: 'announcement',
          priority: 1,
          enabled: true,
        });
        applyTickersState([created, ...allTickers]);
      }
      setShowTickerModal(false);
      setNewTickerText('');
      setTickerTargetId('__new__');
    } catch (err: unknown) {
      setTickerError(err instanceof Error && err.message ? err.message : 'Failed to broadcast ticker.');
    } finally {
      setTickerSaving(false);
    }
  };

  const STATS_CARDS = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      num: stats?.teamCount ?? 0,
      label: 'Team Members',
      hint: 'Active Roster',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      ),
      num: stats?.eventsCount ?? 0,
      label: 'Total Events',
      hint: `${stats?.completedCount ?? 0} Completed`,
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
        </svg>
      ),
      num: galleryCount,
      label: 'Gallery Media',
      hint: `${galleryStorageMB} MB Storage`,
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
      ),
      num: blogTotal,
      label: 'Blog Dispatches',
      hint: `${blogPublished} Published`,
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
        </svg>
      ),
      num: badgeTotal,
      label: 'Badges Active',
      hint: 'Achievement CMS',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
      num: joinCount,
      label: 'Join Responses',
      hint: 'Student Applications',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>
        </svg>
      ),
      num: activeTickerCount,
      label: 'Live Announce',
      hint: 'Active Tickers',
    },
  ];

  if (pageLoading) {
    return <Loader fullScreen={false} />;
  }

  return (
    <>
      <style>{css}</style>
      <div className="db">
        
        {/* Welcome Header */}
        <div className="db-welcome-row">
          <div>
            <div className="db-welcome-title">Welcome back, {firstName}</div>
            <div className="db-welcome-sub">The Robotics Society — Sathyabama Admin Command & Control Panel.</div>
          </div>
          <div className={`db-live-pill ${healthStatus.overall === 'operational' ? '' : healthStatus.overall}`}>
            <span className="pulse-dot" style={{ background: healthStatus.pillColor }} />
            <span>{healthStatus.pillLabel}</span>
          </div>
        </div>

        {healthStatus.overall !== 'operational' && (
          <div className={`db-alert-banner ${healthStatus.overall === 'degraded' ? 'degraded' : ''}`}>
            {healthStatus.overall === 'offline'
              ? 'Backend API is currently unreachable. Dashboard metrics and write operations are unavailable until connectivity recovers.'
              : `API Gateway is online, but database connectivity is ${healthStatus.dbLabel.toLowerCase()}.`}
          </div>
        )}

        {/* Live Site Ticker Preview & Quick Update Bar */}
        <div>
          <div className="db-section">Live Announcement Banner</div>
          <div className="db-ticker-widget">
            <div className="db-ticker-text">
              <span style={{ color: 'var(--accent)', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>
                TICKER:
              </span>
              <span>"{tickerText}"</span>
            </div>
            <button
              type="button"
              className="db-action-btn"
              style={{ padding: '6px 14px', fontSize: '0.72rem' }}
              onClick={() => {
                setTickerError(null);
                setTickerTargetId('__new__');
                setNewTickerText('');
                setShowTickerModal(true);
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              Quick Update Ticker
            </button>
          </div>
        </div>

        {/* Comprehensive Analytics Stat Cards */}
        <div>
          <div className="db-section">System Analytics & Overview</div>
          <div className="db-stats">
            {STATS_CARDS.map((s, i) => (
              <div key={i} className="db-stat-card">
                <div className="db-stat-top">
                  <div className="db-stat-icon">{s.icon}</div>
                  <div className="db-stat-num">{s.num}</div>
                </div>
                <div>
                  <div className="db-stat-label">{s.label}</div>
                  <div className="db-stat-hint">{s.hint}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Hub */}
        <div>
          <div className="db-section">Quick Management Hub</div>
          <div className="db-actions-grid">
            <Link to="/admin/blog" className="db-action-btn primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              Create Blog Post
            </Link>
            <Link to="/admin/gallery" className="db-action-btn primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              Upload Gallery Media
            </Link>
            <Link to="/admin/team" className="db-action-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
              Manage Team
            </Link>
            <Link to="/admin/events" className="db-action-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Manage Events
            </Link>
            <Link to="/admin/badges" className="db-action-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>
              Badges CMS
            </Link>
            <Link to="/admin/join-requests" className="db-action-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              Join Responses
            </Link>
            <Link to="/admin/about" className="db-action-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 19.5V4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"/></svg>
              About & Ticker CMS
            </Link>
          </div>
        </div>

        {/* Split Grid: Recent Activity & System Health */}
        <div className="db-split-grid">
          
          {/* Left Column: Recent Activity Feed */}
          <div>
            <div className="db-section">Recent Activity & Events</div>
            <div className="db-card-panel">
              <div className="db-panel-title">
                <span>Recent System Events</span>
                <Link to="/admin/events" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent)', textDecoration: 'none' }}>
                  View All →
                </Link>
              </div>

              {(!stats || stats.eventsAll.length === 0) ? (
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-dim)', textAlign: 'center', padding: '1rem' }}>
                  No recent events recorded.
                </div>
              ) : (
                <div className="db-timeline">
                  {stats.eventsAll.slice(0, 4).map((e: ClubEvent) => {
                    const resolvedStatus = e.status || getEventStatus(e.date, e.time);
                    return (
                      <div key={e._id} className="db-timeline-item">
                        <div className="db-tl-dot" />
                        <div>
                          <div className="db-tl-text">{e.title}</div>
                          <div className="db-tl-time">{e.date ?? 'No date'} · STATUS: {resolvedStatus.toUpperCase()}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Live System Health Status */}
          <div>
            <div className="db-section">System Diagnostics</div>
            <div className="db-card-panel">
              <div className="db-panel-title">
                <span>Health & Limits</span>
              </div>

              <div className="db-health-item">
                <span className="db-health-key">API Gateway</span>
                <span className="db-health-val" style={{ color: healthStatus.apiColor }}>{healthStatus.apiLabel}</span>
              </div>
              <div className="db-health-item">
                <span className="db-health-key">Database</span>
                <span className="db-health-val" style={{ color: healthStatus.dbColor }}>{healthStatus.dbLabel}</span>
              </div>
              <div className="db-health-item">
                <span className="db-health-key">Base64 Upload Limit</span>
                <span className="db-health-val">25 MB</span>
              </div>
              <div className="db-health-item">
                <span className="db-health-key">Admin Auth Session</span>
                <span className="db-health-val" style={{ color: admin ? '#00ffa0' : '#ff6b6b' }}>
                  {admin ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="db-health-item">
                <span className="db-health-key">Public Roster</span>
                <span className="db-health-val">
                  {healthStatus.overall === 'offline' && !stats ? 'Unavailable' : `${stats?.teamCount ?? 0} Members`}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Ticker Update Modal */}
        {showTickerModal && (
          <div className="db-modal-overlay" onClick={() => { if (!tickerSaving) setShowTickerModal(false); }}>
            <div className="db-modal-box" onClick={e => e.stopPropagation()}>
              <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', marginBottom: '0.75rem' }}>
                Broadcast Live Announcement Ticker
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '1rem' }}>
                Create a new priority announcement or explicitly pick an existing ticker entry to edit without overwriting unrelated items.
              </p>
              <label
                htmlFor="db-ticker-target"
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--accent)',
                  marginBottom: '0.4rem',
                }}
              >
                Target Ticker Entry
              </label>
              <select
                id="db-ticker-target"
                value={tickerTargetId}
                onChange={e => {
                  const chosenId = e.target.value;
                  setTickerTargetId(chosenId);
                  if (chosenId === '__new__') {
                    setNewTickerText('');
                  } else {
                    const found = allTickers.find(t => t._id === chosenId);
                    setNewTickerText(found?.title || '');
                  }
                }}
                style={{
                  width: '100%',
                  background: '#020512',
                  border: '1px solid rgba(0, 212, 255, 0.35)',
                  color: '#fff',
                  borderRadius: '8px',
                  padding: '9px 10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  outline: 'none',
                  marginBottom: '0.9rem',
                }}
              >
                <option value="__new__">+ New Top Announcement (Priority 1 — Safe)</option>
                {allTickers.map(item => (
                  <option key={item._id} value={item._id}>
                    Edit [{item.type.toUpperCase()} #{item.priority}] {item.title}{item.enabled ? '' : ' (Disabled)'}
                  </option>
                ))}
              </select>
              <textarea
                value={newTickerText}
                onChange={e => setNewTickerText(e.target.value)}
                placeholder="Enter announcement text..."
                style={{
                  width: '100%',
                  minHeight: '90px',
                  background: '#020512',
                  border: '1px solid var(--accent)',
                  color: '#fff',
                  borderRadius: '8px',
                  padding: '10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  outline: 'none',
                  marginBottom: '1.25rem',
                }}
              />
              {tickerError && (
                <div style={{ color: '#ff6b6b', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginBottom: '0.9rem' }}>
                  {tickerError}
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button className="db-action-btn" onClick={() => setShowTickerModal(false)} disabled={tickerSaving}>
                  Cancel
                </button>
                <button className="db-action-btn primary" onClick={handleUpdateTicker} disabled={tickerSaving || !newTickerText.trim()}>
                  {tickerSaving ? 'Broadcasting...' : 'Broadcast Ticker'}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
