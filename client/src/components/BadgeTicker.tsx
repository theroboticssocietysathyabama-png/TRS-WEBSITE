import { useEffect, useState } from 'react';
import { getBadges } from '../services/badgeService';
import type { Badge } from '../types/badge';

const DEFAULT_FALLBACK_BADGES: Badge[] = [
  {
    _id: 'b-fallback-1',
    memberName: 'Karthik V.',
    badgeType: 'hall-of-innovators',
    badgeLabel: 'Hall of Innovators',
    assignedAt: new Date().toISOString(),
  },
  {
    _id: 'b-fallback-2',
    memberName: 'Ananya Sharma',
    badgeType: 'innovation-builder',
    badgeLabel: 'Innovation Builder',
    assignedAt: new Date().toISOString(),
  },
  {
    _id: 'b-fallback-3',
    memberName: 'Rahul Menon',
    badgeType: 'event-architect',
    badgeLabel: 'Event Architect',
    assignedAt: new Date().toISOString(),
  },
  {
    _id: 'b-fallback-4',
    memberName: 'Priya Ramesh',
    badgeType: 'future-builder',
    badgeLabel: 'Future Builder',
    assignedAt: new Date().toISOString(),
  },
  {
    _id: 'b-fallback-5',
    memberName: 'TRS Robocon Team',
    badgeType: 'top-performer',
    badgeLabel: 'Top Performer',
    assignedAt: new Date().toISOString(),
  },
];

const css = `
.ach-ticker-outer {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: rgba(2, 6, 20, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-top: 1px solid rgba(0, 212, 255, 0.25);
  border-bottom: 1px solid rgba(0, 212, 255, 0.25);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.08), inset 0 0 15px rgba(0, 212, 255, 0.04);
  padding: 0.65rem 0;
  margin: 0;
  mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 1) 6%, rgba(0, 0, 0, 1) 94%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 1) 6%, rgba(0, 0, 0, 1) 94%, transparent 100%);
}
.ach-ticker-scroll {
  display: flex;
  overflow: hidden;
  white-space: nowrap;
  user-select: none;
}
.ach-ticker-track {
  display: flex;
  align-items: center;
  gap: 2.2rem;
  width: max-content;
  will-change: transform;
  transform: translate3d(0, 0, 0);
  animation: ach-run 28s linear infinite;
}
.ach-ticker-outer:hover .ach-ticker-track {
  animation-play-state: paused;
}
@keyframes ach-run {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
.ach-ticker-item {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-family: var(--font-body);
  font-size: 0.88rem;
  transition: transform 0.2s ease;
}
.ach-ticker-item:hover {
  transform: scale(1.04);
}
.ach-ticker-item .t-name {
  font-weight: 700;
  color: #e8f0ff;
  letter-spacing: 0.02em;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
}
.ach-ticker-item .t-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 800;
  padding: 0.22rem 0.65rem;
  border-radius: 6px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: all 0.2s ease;
}
.t-badge.future-builder {
  color: #38bdf8;
  background: rgba(0, 212, 255, 0.14);
  border: 1px solid rgba(0, 212, 255, 0.4);
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.2);
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
}
.t-badge.event-architect {
  color: #c084fc;
  background: rgba(160, 120, 255, 0.14);
  border: 1px solid rgba(160, 120, 255, 0.4);
  box-shadow: 0 0 12px rgba(160, 120, 255, 0.2);
  text-shadow: 0 0 8px rgba(160, 120, 255, 0.4);
}
.t-badge.innovation-builder {
  color: #4ade80;
  background: rgba(0, 255, 160, 0.14);
  border: 1px solid rgba(0, 255, 160, 0.4);
  box-shadow: 0 0 12px rgba(0, 255, 160, 0.2);
  text-shadow: 0 0 8px rgba(0, 255, 160, 0.4);
}
.t-badge.top-performer {
  color: #facc15;
  background: rgba(255, 210, 0, 0.14);
  border: 1px solid rgba(255, 210, 0, 0.4);
  box-shadow: 0 0 12px rgba(255, 210, 0, 0.2);
  text-shadow: 0 0 8px rgba(255, 210, 0, 0.4);
}
.t-badge.hall-of-innovators {
  color: #fb923c;
  background: rgba(255, 130, 0, 0.16);
  border: 1px solid rgba(255, 130, 0, 0.45);
  box-shadow: 0 0 14px rgba(255, 130, 0, 0.28);
  text-shadow: 0 0 10px rgba(255, 130, 0, 0.6);
}
.ach-ticker-sep {
  color: var(--cyan);
  opacity: 0.65;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.7);
  font-size: 0.75rem;
}
@media (max-width: 600px) {
  .ach-ticker-outer {
    padding: 0.5rem 0;
  }
  .ach-ticker-track {
    gap: 1.4rem;
    animation-duration: 22s;
  }
  .ach-ticker-item {
    font-size: 0.8rem;
    gap: 0.45rem;
  }
  .ach-ticker-item .t-badge {
    font-size: 0.66rem;
    padding: 0.18rem 0.5rem;
  }
}
`;

export default function BadgeTicker() {
  const [badges, setBadges] = useState<Badge[]>(DEFAULT_FALLBACK_BADGES);

  useEffect(() => {
    getBadges()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setBadges(data);
        }
      })
      .catch(() => {});
  }, []);

  // Duplicate badge list for seamless infinite loop across all screen resolutions
  const displayBadges = [...badges, ...badges, ...badges, ...badges];

  return (
    <>
      <style>{css}</style>
      <div className="ach-ticker-outer">
        <div className="ach-ticker-scroll">
          <div className="ach-ticker-track">
            {displayBadges.map((badge, idx) => (
              <div className="ach-ticker-item" key={`${badge._id}-${idx}`}>
                <span className="t-name">{badge.memberName}</span>
                <span className={`t-badge ${badge.badgeType}`}>{badge.badgeLabel}</span>
                <span className="ach-ticker-sep">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
