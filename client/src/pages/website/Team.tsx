const css = `
.tm-page { padding-top: 70px; }

/* ── Hero Section ── */
.tm-hero {
  position: relative;
  overflow: hidden;
  background: var(--bg1);
  border-bottom: 1px solid var(--border);
  padding: 3rem 0 2.5rem;
  box-sizing: border-box;
  text-align: center;
}

/* ── Landscape Hero Banner Container ── */
.tm-landscape-wrap {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  position: relative;
}

.tm-landscape-frame {
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  background: #010208;
  border: 1px solid rgba(0, 212, 255, 0.35);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.85), 0 0 30px rgba(0, 212, 255, 0.15);
  transition: height 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 380px;
}

/* Desktop Banner Heights */
.tm-desk-compact .tm-landscape-frame { height: clamp(340px, 36vw, 460px); }
.tm-desk-normal  .tm-landscape-frame { height: clamp(420px, 46vw, 600px); }
.tm-desk-large   .tm-landscape-frame { height: clamp(500px, 55vw, 720px); }

.tm-landscape-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--desk-focal, 50%) center;
  display: block;
  filter: contrast(1.04) brightness(0.98);
  transition: object-position 0.3s ease;
}

/* Scrim overlay that fades in smoothly when text reveals on scroll */
.tm-landscape-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(1, 2, 8, 0.2) 0%,
    rgba(2, 6, 20, 0.6) 50%,
    rgba(1, 2, 8, 0.85) 100%
  );
  opacity: 0;
  transition: opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
  z-index: 1;
}

.tm-hero.tm-revealed .tm-landscape-scrim {
  opacity: 1;
}

.tm-landscape-glow {
  position: absolute;
  inset: 0;
  box-shadow: inset 0 0 35px rgba(0, 212, 255, 0.25);
  pointer-events: none;
  border-radius: inherit;
  z-index: 2;
}

/* Scroll-Driven Text Overlay Over Photo (Hidden initially, reveals on scroll) */
.tm-hero-overlay-content {
  position: absolute;
  inset: 0;
  z-index: 3;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2.2rem 1.8rem;
  box-sizing: border-box;
  text-align: center;
  opacity: 0;
  transform: translateY(26px);
  transition: opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1), transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}

.tm-hero.tm-revealed .tm-hero-overlay-content {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.tm-hero-text-backdrop {
  background: rgba(2, 6, 22, 0.74);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 212, 255, 0.32);
  border-radius: 16px;
  padding: 2rem 2.4rem;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.85), 0 0 25px rgba(0, 212, 255, 0.15);
  max-width: 820px;
  width: 100%;
}

.tm-heroTitle {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.5vw, 3.2rem);
  font-weight: 900;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0 0 0.75rem 0;
  text-shadow: 0 0 25px rgba(0, 212, 255, 0.5), 0 2px 10px rgba(0, 0, 0, 0.9);
  line-height: 1.15;
  text-align: center;
}

.tm-heroDesc {
  font-family: var(--font-body);
  font-size: clamp(0.95rem, 1.35vw, 1.08rem);
  font-weight: 600;
  color: #f0f6ff;
  line-height: 1.72;
  letter-spacing: 0.015em;
  margin: 0 auto;
  text-align: center;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
}
.tm-heroDesc p {
  margin: 0 0 0.6rem 0;
}
.tm-heroDesc p:last-child {
  margin-bottom: 0;
}

/* Tablet Responsive Breakpoints (768px - 1024px) */
@media(max-width: 1024px) {
  .tm-hero-text-backdrop {
    padding: 1.6rem 1.8rem;
  }
}
@media(max-width: 768px) {
  .tm-hero {
    padding: 1.75rem 0 2rem;
  }
  .tm-landscape-frame {
    border-radius: 16px;
    min-height: 280px;
  }
  /* Mobile Banner Heights & Mobile Focal Point */
  .tm-mob-compact .tm-landscape-frame { height: 280px !important; }
  .tm-mob-normal  .tm-landscape-frame { height: 340px !important; }
  .tm-mob-large   .tm-landscape-frame { height: 400px !important; }

  .tm-landscape-img {
    object-position: var(--mob-focal, 50%) center !important;
  }

  .tm-hero-overlay-content {
    padding: 1rem 0.85rem;
  }
  .tm-hero-text-backdrop {
    padding: 1.2rem 1.1rem;
    border-radius: 14px;
    background: rgba(2, 6, 22, 0.8);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
  .tm-heroTitle {
    font-size: 1.65rem;
    margin-bottom: 0.5rem;
  }
  .tm-heroDesc {
    font-size: 0.86rem;
    line-height: 1.55;
  }
  .tm-heroDesc p {
    margin-bottom: 0.4rem;
  }
}

/* Mobile Breakpoints (320px - 480px) */
@media(max-width: 480px) {
  .tm-hero {
    padding: 1.25rem 0 1.75rem;
  }
  .tm-landscape-frame {
    border-radius: 12px;
    min-height: 270px;
  }
  .tm-mob-compact .tm-landscape-frame { height: 270px !important; }
  .tm-mob-normal  .tm-landscape-frame { height: 330px !important; }
  .tm-mob-large   .tm-landscape-frame { height: 390px !important; }

  .tm-hero-overlay-content {
    padding: 0.75rem 0.5rem;
  }
  .tm-hero-text-backdrop {
    padding: 1rem 0.85rem;
    border-radius: 10px;
    background: rgba(2, 6, 22, 0.85);
  }
  .tm-heroTitle {
    font-size: 1.45rem;
    margin-bottom: 0.35rem;
  }
  .tm-heroDesc {
    font-size: 0.82rem;
    line-height: 1.48;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tm-hero-overlay-content,
  .tm-landscape-scrim {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}

/* ── Division / Team Filter Tabs ── */
.tm-tabs-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin: 0 auto 2.5rem auto;
  max-width: 1000px;
  padding: 0 0.75rem;
}
@media (max-width: 480px) {
  .tm-tabs-wrap {
    gap: 0.5rem;
    margin-bottom: 2rem;
    padding: 0 0.25rem;
  }
}

.tm-tab-btn {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 0.7rem 1.4rem;
  border-radius: 24px;
  background: rgba(4, 12, 34, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.35);
  color: #e8f0ff;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  outline: none;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4), inset 0 0 10px rgba(0, 212, 255, 0.04);
  touch-action: manipulation;
}
@media (max-width: 480px) {
  .tm-tab-btn {
    font-size: 0.72rem;
    padding: 0.55rem 1.1rem;
    letter-spacing: 0.1em;
  }
}

.tm-tab-btn:hover {
  color: #ffffff;
  border-color: var(--cyan);
  background: rgba(0, 212, 255, 0.18);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.35);
  transform: translateY(-2px);
}

.tm-tab-btn.active {
  color: #010208;
  background: #00d4ff;
  border-color: #00d4ff;
  font-weight: 900;
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.65), 0 0 8px #ffffff;
  transform: translateY(-1px);
}

/* ── Members Grid ── */
.tm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.8rem;
}

/* ── Card Styling ── */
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

.tm-card.purple-glow:hover, .tm-card.purple-glow.is-tapped {
  border-color: rgba(160, 120, 255, 0.6);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.85), 0 0 30px rgba(160, 120, 255, 0.3);
}

.tm-card.gold-glow:hover, .tm-card.gold-glow.is-tapped {
  border-color: rgba(255, 200, 0, 0.6);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.85), 0 0 30px rgba(255, 200, 0, 0.3);
}

/* Photo Background */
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

/* Initials Fallback Background */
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

/* Top Badge Bar */
.tm-top-bar {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

/* Left Assigned Badge Pill */
.tm-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 20px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #ffffff;
  background: rgba(10, 20, 45, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.tm-badge-pill.chairperson {
  background: rgba(10, 80, 180, 0.75);
  border-color: rgba(0, 180, 255, 0.6);
  box-shadow: 0 0 15px rgba(0, 180, 255, 0.35);
}

.tm-badge-pill.vice-chairperson {
  background: rgba(90, 40, 180, 0.75);
  border-color: rgba(160, 120, 255, 0.6);
  box-shadow: 0 0 15px rgba(160, 120, 255, 0.35);
}

.tm-badge-pill.hall-of-innovators {
  background: rgba(180, 90, 10, 0.75);
  border-color: rgba(255, 140, 0, 0.6);
  box-shadow: 0 0 15px rgba(255, 140, 0, 0.35);
}

.tm-badge-pill.top-performer {
  background: rgba(180, 140, 10, 0.75);
  border-color: rgba(255, 210, 0, 0.6);
  box-shadow: 0 0 15px rgba(255, 210, 0, 0.35);
}

.tm-badge-pill.innovation-builder {
  background: rgba(10, 150, 90, 0.75);
  border-color: rgba(0, 255, 160, 0.6);
  box-shadow: 0 0 15px rgba(0, 255, 160, 0.35);
}

.tm-badge-pill.event-architect {
  background: rgba(130, 60, 200, 0.75);
  border-color: rgba(180, 130, 255, 0.6);
}

.tm-badge-pill.future-builder {
  background: rgba(0, 140, 200, 0.75);
  border-color: rgba(0, 212, 255, 0.6);
}

/* Right TRS Logo Mark Pill */
.tm-trs-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 12px;
  border-radius: 20px;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

/* ── Default State Bottom Name Strip ── */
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

/* ── Translucent Black Hover Overlay ── */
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

/* Member Information Typography */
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

/* Skills Tag Chips */
.tm-skills-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0.4rem 0 0.85rem;
}

.tm-skill-chip {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: #00d4ff;
  background: rgba(0, 212, 255, 0.12);
  border: 1px solid rgba(0, 212, 255, 0.35);
  padding: 3px 9px;
  border-radius: 6px;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

/* Circular Glass Social Buttons */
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

.tm-glass-btn.instagram:hover {
  background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
  border-color: #e1306c;
  color: #ffffff;
  box-shadow: 0 0 16px rgba(225, 48, 108, 0.6);
}

.tm-glass-btn.github:hover {
  background: #ffffff;
  border-color: #ffffff;
  color: #000000;
  box-shadow: 0 0 16px rgba(255, 255, 255, 0.6);
}

@media (max-width: 640px) {
  .tm-grid {
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1.5rem;
    justify-content: center;
  }
}
@media (max-width: 480px) {
  .tm-grid {
    grid-template-columns: 1fr;
    max-width: 340px;
    margin: 0 auto;
  }
  .tm-card {
    border-radius: 16px;
    min-height: 380px;
  }
  .tm-card-photo {
    object-position: center 15%;
  }
  .tm-member-name {
    font-size: 1.3rem;
  }
  .tm-default-strip {
    padding: 2rem 1.15rem 1rem;
  }
  .tm-hover-overlay {
    padding: 1.4rem 1.15rem;
  }
}
`;

import { useEffect, useState, useRef } from 'react';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import BadgeTicker from '../../components/BadgeTicker';
import { fetchTeam } from '../../services/website/websiteService';
import { getBadges } from '../../services/badgeService';
import { fetchTeamBackground } from '../../services/admin/teamBackgroundService';
import { DEFAULT_TEAM_BACKGROUND } from '../../content/teamBackgroundContent';
import { OFFICIAL_TEAMS, normalizeTeam } from '../../constants/teams';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
import type { TeamMember, TeamBackgroundConfig } from '../../types';
import type { Badge } from '../../types/badge';

export default function Team() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [bgConfig, setBgConfig] = useState<TeamBackgroundConfig>({ ...DEFAULT_TEAM_BACKGROUND });
  const [bgImageError, setBgImageError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedDivision, setSelectedDivision] = useState<string>('Admin');
  const [tappedCardId, setTappedCardId] = useState<string | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const handleScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (y > 25) {
        heroEl.classList.add('tm-revealed');
      } else {
        heroEl.classList.remove('tm-revealed');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    Promise.all([
      fetchTeam().then(d => d as TeamMember[]).catch(() => []),
      getBadges().catch(() => []),
      fetchTeamBackground().catch(() => ({ ...DEFAULT_TEAM_BACKGROUND })),
    ])
      .then(([teamData, badgeData, bgData]) => {
        setMembers(teamData);
        setBadges(badgeData);
        if (bgData) setBgConfig(bgData);
      })
      .finally(() => setLoading(false));
  }, []);

  // Official Five TRS Teams
  const DIVISIONS = OFFICIAL_TEAMS;

  // Filter members strictly by selected division (source of truth is m.team or m.division)
  const filteredMembers = members.filter(m => {
    const memberTeam = normalizeTeam(m.division || m.team);
    return memberTeam.toLowerCase() === selectedDivision.toLowerCase();
  });

  const getMemberBadge = (m: TeamMember) => {
    const assigned = badges.find(
      b => (b.memberId && b.memberId === m._id) || (b.memberName && b.memberName.toLowerCase() === m.name.toLowerCase())
    );
    if (assigned && assigned.badgeType) {
      return { label: assigned.badgeLabel || assigned.badgeType, type: assigned.badgeType };
    }
    return null;
  };

  const getBadgeIcon = (badgeType: string) => {
    switch (badgeType) {
      case 'event-architect':
        return (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#c084fc' }}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        );
      case 'hall-of-innovators':
        return (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#fb923c' }}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        );
      case 'top-performer':
        return (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#facc15' }}>
            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z"/><path d="M17 5h2a2 2 0 010 4h-1M7 5H5a2 2 0 000 4h1"/>
          </svg>
        );
      case 'innovation-builder':
        return (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: '#4ade80' }}>
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
        );
      case 'future-builder':
      default:
        return (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: '#38bdf8' }}>
            <circle cx="12" cy="12" r="9"/><polygon points="12 8 16 12 12 16 8 12 12 8"/>
          </svg>
        );
    }
  };

  const getRoleColorClass = (roleStr?: string) => {
    const r = (roleStr || '').toLowerCase();
    if (r.includes('vice chairperson') || r.includes('vice chair')) return 'purple';
    if (r.includes('lead') || r.includes('head')) return 'gold';
    if (r.includes('mentor') || r.includes('admin')) return 'orange';
    if (r.includes('developer') || r.includes('engineer')) return 'green';
    return '';
  };

  const parseSkillsList = (skills?: string[] | string): string[] => {
    if (!skills) return [];
    if (Array.isArray(skills)) return skills.map(s => String(s).trim()).filter(Boolean);
    if (typeof skills === 'string') return skills.split(',').map(s => s.trim()).filter(Boolean);
    return [];
  };

  useScrollAnimations(pageRef, [filteredMembers.length, selectedDivision, bgConfig.imageUrl]);

  return (
    <div className={"tm-page"} ref={pageRef}>
      <style>{css}</style>
      <section className="tm-hero" ref={heroRef}>
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Responsive Landscape Hero with Scroll-Revealed Text Overlay Over Photo */}
          <div
            className={`tm-landscape-wrap tm-desk-${bgConfig.desktopHeight || 'normal'} tm-mob-${bgConfig.mobileHeight || 'normal'}`}
          >
            <div className="tm-landscape-frame">
              {bgConfig.enabled && !bgImageError ? (
                <>
                  <img
                    src={bgConfig.imageUrl || '/assets/backgrounds/team-bg.png'}
                    alt="The Robotics Society Team"
                    className="tm-landscape-img"
                    style={{
                      ['--desk-focal' as any]: `${bgConfig.desktopFocalX ?? 50}%`,
                      ['--mob-focal' as any]: `${bgConfig.mobileFocalX ?? 50}%`,
                    }}
                    onError={() => setBgImageError(true)}
                  />
                  <div className="tm-landscape-scrim" />
                </>
              ) : null}
              <div className="tm-landscape-glow" />

              {/* Scroll-Driven Text Overlay Over Photo (Hidden at scrollY=0, smoothly fades in on scroll) */}
              <div className="tm-hero-overlay-content">
                <div className="tm-hero-text-backdrop">
                  <h1 className="tm-heroTitle">OUR <span className="accent">TEAM</span></h1>
                  <div className="tm-heroDesc">
                    <p style={{ color: 'var(--cyan)', fontWeight: 700, marginBottom: '0.45rem' }}>
                      Meet the people behind The Robotics Society
                    </p>
                    <p>
                      Our team is a collective of driven minds united by a shared pursuit of technological excellence and meaningful innovation. Each division brings together individuals with distinct strengths, perspectives, and expertise, creating a collaborative environment where ideas evolve into purposeful outcomes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENT BADGE TICKER ── */}
      <BadgeTicker />

      {/* ── MEMBERS GRID ── */}
      <section id="members-section" className={`section section-dark`}>
        <div className="container">
          {/* Division Filter Buttons / Tabs (Strictly 5 Divisions) */}
          {!loading && members.length > 0 && (
            <div className="tm-tabs-wrap" data-reveal="fade">
              {DIVISIONS.map(divName => (
                <button
                  key={divName}
                  type="button"
                  className={`tm-tab-btn ${selectedDivision === divName ? 'active' : ''}`}
                  onClick={() => setSelectedDivision(divName)}
                >
                  {divName.toUpperCase()}
                </button>
              ))}
            </div>
          )}

          {loading && <Loader fullScreen={false} />}
          {!loading && filteredMembers.length === 0 && (
            <div className="empty-state">No members found in {selectedDivision} division.</div>
          )}

          <div className={"tm-grid"} data-reveal-group data-reveal-stagger="0.06">
            {filteredMembers.map(m => {
              const initials = m.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
              const badgeInfo = getMemberBadge(m);
              const isTapped = tappedCardId === m._id;
              const roleColorClass = getRoleColorClass(m.role);
              const cardGlowClass = badgeInfo?.type === 'event-architect' ? 'purple-glow' : badgeInfo?.type === 'top-performer' ? 'gold-glow' : '';
              const displayTeamName = normalizeTeam(m.division || m.team);
              const skillsList = parseSkillsList(m.skills);

              return (
                <div
                  key={m._id}
                  className={`tm-card ${cardGlowClass} ${isTapped ? 'is-tapped' : ''}`}
                  data-reveal-item
                  data-reveal="up"
                  data-hover-tilt
                  onClick={() => setTappedCardId(isTapped ? null : m._id)}
                >
                  {/* Top Bar with Badge Pill (only shown when badge is assigned) */}
                  {badgeInfo && (
                    <div className="tm-top-bar">
                      <div className={`tm-badge-pill ${badgeInfo.type}`}>
                        {getBadgeIcon(badgeInfo.type)}
                        <span>{badgeInfo.label}</span>
                      </div>
                    </div>
                  )}

                  {/* Member Photo Background */}
                  {m.photo ? (
                    <img
                      src={parsePhotoSrc(m.photo)}
                      alt={m.name}
                      className="tm-card-photo"
                      loading="lazy"
                    />
                  ) : (
                    <div className="tm-card-initials">{initials}</div>
                  )}

                  {/* Default State Strip: Clean Bottom Name, Role & Direct Social Links */}
                  <div className="tm-default-strip">
                    <h3 className="tm-member-name">{m.name}</h3>
                    <div className={`tm-member-role ${roleColorClass}`}>
                      {m.role || 'Team Member'}
                    </div>
                    {(m.linkedin || m.instagram || m.github) && (
                      <div className="tm-social-row" style={{ marginTop: '0.6rem' }}>
                        {m.linkedin && (
                          <a
                            href={m.linkedin}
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
                        {m.instagram && (
                          <a
                            href={m.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tm-glass-btn instagram"
                            title="Instagram"
                            onClick={e => e.stopPropagation()}
                          >
                            <svg viewBox="0 0 24 24">
                              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                          </a>
                        )}
                        {m.github && (
                          <a
                            href={m.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tm-glass-btn github"
                            title="GitHub"
                            onClick={e => e.stopPropagation()}
                          >
                            <svg viewBox="0 0 24 24">
                              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Hover State Translucent Black Overlay */}
                  <div className="tm-hover-overlay">
                    <h3 className="tm-member-name">{m.name}</h3>
                    <div className={`tm-member-role ${roleColorClass}`}>
                      {m.role || 'Team Member'}
                    </div>
                    <div className="tm-member-team">
                      {displayTeamName}
                    </div>
                    {m.dept && (
                      <div className="tm-member-dept">
                        DEPARTMENT: {m.dept}
                      </div>
                    )}

                    {/* Dynamically Rendered Skills Tag Chips */}
                    {skillsList.length > 0 && (
                      <div className="tm-skills-wrap">
                        {skillsList.map((skill, idx) => (
                          <span key={idx} className="tm-skill-chip">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Circular Glass Social Buttons */}
                    <div className="tm-social-row">
                      {m.linkedin && (
                        <a
                          href={m.linkedin}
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
                      {m.instagram && (
                        <a
                          href={m.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tm-glass-btn instagram"
                          title="Instagram"
                          onClick={e => e.stopPropagation()}
                        >
                          <svg viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </a>
                      )}
                      {m.github && (
                        <a
                          href={m.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tm-glass-btn github"
                          title="GitHub"
                          onClick={e => e.stopPropagation()}
                        >
                          <svg viewBox="0 0 24 24">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function parsePhotoSrc(val: string): string {
  try {
    const p = JSON.parse(val) as { src?: string };
    if (p?.src) return p.src;
  } catch {
    /* ignore JSON error */
  }
  return val.startsWith('data:') ? val : val;
}
