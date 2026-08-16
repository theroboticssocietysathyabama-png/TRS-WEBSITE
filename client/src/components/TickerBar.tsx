import { useEffect, useState } from 'react';
import { getActiveTickers } from '../services/tickerService';
import type { TickerItem } from '../types/ticker';

const DEFAULT_FALLBACK_TICKERS: TickerItem[] = [
  {
    _id: 'default-1',
    type: 'event',
    title: 'ROBO-STORM 2026',
    desc: 'Annual Autonomous Robotics Championship — Registrations open now!',
    priority: 1,
    enabled: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: 'default-2',
    type: 'achievement',
    title: 'NATIONAL CHAMPIONS',
    desc: 'TRS Team secures 1st position at TechFest 2026',
    priority: 2,
    enabled: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: 'default-3',
    type: 'recruitment',
    title: 'JOIN TRS 2026',
    desc: 'Recruitment forms open for Technical & Management teams',
    priority: 3,
    enabled: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: 'default-4',
    type: 'performer',
    title: 'TOP PERFORMER',
    desc: 'Karthik V. awarded Innovation Builder of the Month',
    priority: 4,
    enabled: true,
    createdAt: '',
    updatedAt: '',
  },
];

const css = `
.ongoing-ticker-wrap {
  position: relative;
  z-index: 12;
  width: 100%;
  overflow: hidden;
  border-top: 2px solid rgba(0, 212, 255, 0.25);
  border-bottom: 2px solid rgba(0, 212, 255, 0.25);
  background: linear-gradient(90deg, rgba(0, 212, 255, 0.06), rgba(0, 212, 255, 0.03), rgba(0, 212, 255, 0.06));
  padding: 0;
  margin-top: 0;
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.1), inset 0 0 30px rgba(0, 212, 255, 0.04);
}
.ongoing-ticker-inner {
  display: flex;
  align-items: center;
  gap: 0;
}
.ongoing-label {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--accent);
  background: rgba(0, 212, 255, 0.15);
  border-right: 2px solid rgba(0, 212, 255, 0.3);
  padding: 12px 20px;
  white-space: nowrap;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.7);
}
.ongoing-label::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px rgba(0, 212, 255, 1), 0 0 20px rgba(0, 212, 255, 0.5);
  animation: pulse-dot 1.2s infinite;
}
@keyframes pulse-dot {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}
.ongoing-scroll {
  display: flex;
  align-items: center;
  gap: 0;
  overflow: hidden;
  flex: 1;
}
.ongoing-track {
  display: flex;
  align-items: center;
  gap: 0;
  animation: ongoing-scroll 22s linear infinite;
  white-space: nowrap;
}
.ongoing-track:hover {
  animation-play-state: paused;
}
@keyframes ongoing-scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.o-tag {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 28px;
  border-right: 1px solid rgba(0, 212, 255, 0.12);
  font-family: var(--font-display);
  font-size: 14px;
  letter-spacing: 0.1em;
  color: rgba(232, 240, 255, 0.85);
  transition: color 0.2s, background 0.2s;
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
}
.o-tag:hover {
  color: var(--accent);
  background: rgba(0, 212, 255, 0.07);
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.5);
}
.o-tag .o-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}
.o-dot.active { background: var(--accent); box-shadow: 0 0 10px rgba(0, 212, 255, 0.9); }
.o-dot.upcoming { background: rgba(255, 165, 0, 0.9); box-shadow: 0 0 8px rgba(255, 165, 0, 0.5); }
.o-dot.completed { background: rgba(0, 255, 160, 0.9); box-shadow: 0 0 8px rgba(0, 255, 160, 0.5); }
.o-type {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--accent);
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.9);
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
`;

export default function TickerBar() {
  const [tickers, setTickers] = useState<TickerItem[]>(DEFAULT_FALLBACK_TICKERS);

  useEffect(() => {
    getActiveTickers()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setTickers(data);
        }
      })
      .catch(() => {});
  }, []);

  const displayItems = [...tickers, ...tickers];

  const renderIcon = (type: string) => {
    switch (type) {
      case 'event':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        );
      case 'achievement':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z"/><path d="M17 5h2a2 2 0 010 4h-1M7 5H5a2 2 0 000 4h1"/>
          </svg>
        );
      case 'recruitment':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
            <path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 11-5.2-3"/>
          </svg>
        );
      case 'performer':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
            <path d="M4 14v-4a8 8 0 0116 0v4"/><path d="M18 19a2 2 0 002-2v-3h-4v3a2 2 0 002 2z"/><path d="M6 19a2 2 0 01-2-2v-3h4v3a2 2 0 01-2 2z"/>
          </svg>
        );
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="ongoing-ticker-wrap">
        <div className="ongoing-ticker-inner">
          <div className="ongoing-label">LIVE FEED</div>
          <div className="ongoing-scroll">
            <div className="ongoing-track">
              {displayItems.map((ti, index) => {
                const dotClass = ti.type === 'achievement' ? 'completed' : ti.type === 'recruitment' ? 'active' : 'upcoming';
                return (
                  <div
                    key={`${ti._id}-${index}`}
                    className="o-tag"
                    onClick={() => {
                      if (ti.link) window.open(ti.link, '_blank');
                    }}
                  >
                    <span className={`o-dot ${dotClass}`}></span>
                    <span className="o-type">
                      {renderIcon(ti.type)} {ti.type.toUpperCase()}
                    </span>
                    <span>
                      {ti.title}
                      {ti.desc ? ` — ${ti.desc}` : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
