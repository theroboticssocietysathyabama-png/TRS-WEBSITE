import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getActiveTickers } from '../services/tickerService';
import type { TickerItem } from '../types/ticker';

const FALLBACK_TICKERS: TickerItem[] = [
  {
    _id: 'fb-1',
    type: 'recruitment',
    title: 'TRS RECRUITMENT 2026',
    desc: 'Applications open for Technical & Non-Technical domains',
    link: '/join',
    priority: 1,
    enabled: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: 'fb-2',
    type: 'event',
    title: 'AUTONOMOUS ROBOTICS WORKSHOP',
    desc: 'Hands-on ROS2 & Hardware design session',
    link: '/events',
    priority: 2,
    enabled: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: 'fb-3',
    type: 'achievement',
    title: 'NATIONAL ROBOTICS CHAMPIONSHIP',
    desc: '1st Place Winners — AI & Vision Challenge',
    link: '/about',
    priority: 3,
    enabled: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: 'fb-4',
    type: 'announcement',
    title: 'THE ROBOTICS SOCIETY — SATHYABAMA',
    desc: 'Engineering Tomorrow through Innovation & Robotics',
    link: '/about',
    priority: 4,
    enabled: true,
    createdAt: '',
    updatedAt: '',
  },
];

const css = `
.ongoing-ticker-wrap {
  position: relative;
  z-index: 30;
  width: 100%;
  max-width: 100vw;
  overflow: hidden;
  margin-top: 80px;
  background: rgba(2, 10, 26, 0.9);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-top: 1.5px solid rgba(0, 225, 255, 0.5);
  border-bottom: 1.5px solid rgba(0, 225, 255, 0.5);
  box-shadow: 0 0 25px rgba(0, 212, 255, 0.25), inset 0 0 20px rgba(0, 212, 255, 0.1);
  height: 48px;
  box-sizing: border-box;
}

@media (max-width: 860px) {
  .ongoing-ticker-wrap {
    margin-top: 74px;
    height: 40px;
  }
}
@media (max-width: 480px) {
  .ongoing-ticker-wrap {
    margin-top: 70px;
    height: 38px;
  }
}
@media (max-width: 360px) {
  .ongoing-ticker-wrap {
    margin-top: 64px;
    height: 36px;
  }
}

.ongoing-ticker-inner {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.ongoing-label {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #00f0ff;
  background: rgba(0, 212, 255, 0.22);
  border-right: 1.5px solid rgba(0, 212, 255, 0.45);
  padding: 0 20px;
  height: 100%;
  white-space: nowrap;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 9px;
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.95), 0 0 24px rgba(0, 212, 255, 0.5);
  user-select: none;
}

.ongoing-label::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #00ffff;
  box-shadow: 0 0 10px #00ffff, 0 0 18px #00d4ff;
  animation: pulse-dot-ticker 1.2s infinite;
  flex-shrink: 0;
}

@keyframes pulse-dot-ticker {
  0%, 100% { opacity: 0.5; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.15); }
}

@media (max-width: 640px) {
  .ongoing-label {
    font-size: 11.5px;
    letter-spacing: 0.15em;
    padding: 0 12px;
    gap: 7px;
  }
  .ongoing-label::before {
    width: 6px;
    height: 6px;
  }
}

.ongoing-scroll {
  display: flex;
  align-items: center;
  overflow: hidden;
  flex: 1;
  height: 100%;
  position: relative;
}

.ongoing-track {
  display: flex;
  align-items: center;
  height: 100%;
  white-space: nowrap;
  animation: ongoing-marquee 55s linear infinite;
  will-change: transform;
  transform: translate3d(0, 0, 0);
}

.ongoing-track:hover,
.ongoing-track:active,
.ongoing-track.is-paused {
  animation-play-state: paused !important;
}

@keyframes ongoing-marquee {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}

.o-tag {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 100%;
  padding: 0 24px;
  border-right: 1px solid rgba(0, 212, 255, 0.22);
  font-family: var(--font-body);
  font-size: 14.5px;
  font-weight: 500;
  color: #ffffff;
  transition: background 0.2s, color 0.2s;
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  user-select: none;
  line-height: 1.2;
}

.o-tag:hover {
  color: #ffffff;
  background: rgba(0, 212, 255, 0.14);
}

.o-badge {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 3px 9px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  text-transform: uppercase;
  line-height: 1;
  flex-shrink: 0;
}

.o-badge.live {
  background: rgba(0, 212, 255, 0.25);
  color: #00ffff;
  border: 1px solid rgba(0, 212, 255, 0.65);
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.5);
}

.o-badge.new {
  background: rgba(0, 255, 160, 0.25);
  color: #00ffaa;
  border: 1px solid rgba(0, 255, 160, 0.65);
  box-shadow: 0 0 12px rgba(0, 255, 160, 0.5);
}

.o-badge.announcement {
  background: rgba(255, 180, 0, 0.25);
  color: #ffbb00;
  border: 1px solid rgba(255, 180, 0, 0.65);
  box-shadow: 0 0 12px rgba(255, 180, 0, 0.5);
}

.o-title {
  font-weight: 700;
  color: #ffffff;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.35);
}

.o-desc {
  color: rgba(220, 240, 255, 0.92);
  font-weight: 450;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.25);
}

@media (max-width: 640px) {
  .o-tag {
    font-size: 12.5px;
    padding: 0 14px;
    gap: 7px;
  }
  .o-badge {
    font-size: 10px;
    padding: 2px 7px;
  }
}
`;

export default function TickerBar() {
  const navigate = useNavigate();
  const [tickers, setTickers] = useState<TickerItem[]>(FALLBACK_TICKERS);
  const [isPaused, setIsPaused] = useState(false);
  const touchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let isMounted = true;
    getActiveTickers()
      .then(data => {
        if (isMounted) {
          if (Array.isArray(data) && data.length > 0) {
            setTickers(data);
          } else {
            setTickers(FALLBACK_TICKERS);
          }
        }
      })
      .catch(() => {
        if (isMounted) {
          setTickers(FALLBACK_TICKERS);
        }
      });

    return () => {
      isMounted = false;
      if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
    };
  }, []);

  const handleTouchStart = () => {
    setIsPaused(true);
  };

  const handleTouchEnd = () => {
    if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
    touchTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 1800);
  };

  const renderIcon = (type: string) => {
    switch (type) {
      case 'event':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="10" height="10">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        );
      case 'achievement':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="10" height="10">
            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z"/><path d="M17 5h2a2 2 0 010 4h-1M7 5H5a2 2 0 000 4h1"/>
          </svg>
        );
      case 'recruitment':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="10" height="10">
            <path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 11-5.2-3"/>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="10" height="10">
            <path d="M4 14v-4a8 8 0 0116 0v4"/><path d="M18 19a2 2 0 002-2v-3h-4v3a2 2 0 002 2z"/><path d="M6 19a2 2 0 01-2-2v-3h4v3a2 2 0 01-2 2z"/>
          </svg>
        );
    }
  };

  const getBadgeMeta = (type: string) => {
    switch (type) {
      case 'achievement':
        return { label: 'NEW', styleClass: 'new' };
      case 'recruitment':
        return { label: 'LIVE', styleClass: 'live' };
      case 'event':
        return { label: 'EVENT', styleClass: 'live' };
      default:
        return { label: 'ANNOUNCEMENT', styleClass: 'announcement' };
    }
  };

  // Build duplicated items array for continuous seamless marquee animation
  const itemsToDisplay = tickers.length > 0 ? tickers : FALLBACK_TICKERS;
  let displayItems = itemsToDisplay;
  while (displayItems.length < 8) {
    displayItems = [...displayItems, ...displayItems];
  }
  displayItems = [...displayItems, ...displayItems];

  return (
    <>
      <style>{css}</style>
      <div className="ongoing-ticker-wrap">
        <div className="ongoing-ticker-inner">
          <div className="ongoing-label">LIVE FEED</div>
          <div className="ongoing-scroll">
            <div
              className={`ongoing-track ${isPaused ? 'is-paused' : ''}`}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {displayItems.map((ti, index) => {
                const { label, styleClass } = getBadgeMeta(ti.type);
                const rawLink = (ti.link || '').trim();
                const isExternal = /^https?:\/\//i.test(rawLink);
                const isInternal = rawLink.startsWith('/') && !rawLink.startsWith('//');
                const isClickable = isExternal || isInternal;

                const activateLink = () => {
                  if (isExternal) {
                    window.open(rawLink, '_blank', 'noopener,noreferrer');
                  } else if (isInternal) {
                    navigate(rawLink);
                  }
                };

                return (
                  <div
                    key={`${ti._id}-${index}`}
                    className="o-tag"
                    style={isClickable ? undefined : { cursor: 'default' }}
                    role={isClickable ? 'link' : undefined}
                    tabIndex={isClickable ? 0 : undefined}
                    onClick={isClickable ? activateLink : undefined}
                    onKeyDown={isClickable ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        activateLink();
                      }
                    } : undefined}
                  >
                    <span className={`o-badge ${styleClass}`}>
                      {renderIcon(ti.type)}
                      {label}
                    </span>
                    <span className="o-title">{ti.title}</span>
                    {ti.desc && <span className="o-desc">— {ti.desc}</span>}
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

