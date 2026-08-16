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
  background: rgba(1, 2, 8, 0.7);
  border-top: 1px solid rgba(0, 212, 255, 0.15);
  border-bottom: 1px solid rgba(0, 212, 255, 0.15);
  padding: 0.55rem 0;
  margin: 0;
}
.ach-ticker-scroll {
  display: flex;
  overflow: hidden;
  white-space: nowrap;
}
.ach-ticker-track {
  display: flex;
  align-items: center;
  gap: 1.8rem;
  animation: ach-run 30s linear infinite;
}
.ach-ticker-outer:hover .ach-ticker-track {
  animation-play-state: paused;
}
@keyframes ach-run {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.ach-ticker-item {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-body);
  font-size: 0.85rem;
}
.ach-ticker-item .t-name {
  font-weight: 700;
  color: rgba(232, 240, 255, 0.95);
}
.ach-ticker-item .t-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.t-badge.future-builder { color: rgba(0, 212, 255, 0.95); background: rgba(0, 212, 255, 0.12); border: 1px solid rgba(0, 212, 255, 0.3); }
.t-badge.event-architect { color: rgba(160, 120, 255, 0.95); background: rgba(160, 120, 255, 0.12); border: 1px solid rgba(160, 120, 255, 0.3); }
.t-badge.innovation-builder { color: rgba(0, 255, 160, 0.95); background: rgba(0, 255, 160, 0.12); border: 1px solid rgba(0, 255, 160, 0.3); }
.t-badge.top-performer { color: rgba(255, 210, 0, 0.95); background: rgba(255, 210, 0, 0.12); border: 1px solid rgba(255, 210, 0, 0.3); }
.t-badge.hall-of-innovators { color: rgba(255, 130, 0, 0.95); background: rgba(255, 130, 0, 0.15); border: 1px solid rgba(255, 130, 0, 0.4); text-shadow: 0 0 8px rgba(255, 130, 0, 0.5); }
.ach-ticker-sep { color: rgba(0, 212, 255, 0.3); }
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

  const displayBadges = [...badges, ...badges];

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
