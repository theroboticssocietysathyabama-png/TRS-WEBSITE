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
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
}
.tm-heroDesc p {
  margin: 0 0 0.6rem 0;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}
.tm-heroDesc p:last-child {
  margin-bottom: 0;
}
.tm-heroSubtitle {
  text-align: center !important;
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

/* ── Members Section & Sticky Navigation Bar ── */
.tm-members-section {
  padding-top: 0 !important;
  position: relative;
}

.tm-sticky-division-bar {
  position: sticky;
  top: 72px; /* Sticks right below the fixed website header */
  z-index: 95;
  background: rgba(1, 4, 16, 0.92);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(0, 212, 255, 0.16);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 212, 255, 0.05);
  padding: 0.85rem 0;
  margin-bottom: 2.5rem;
  transition: top 0.25s ease, background 0.25s ease, padding 0.25s ease;
}

/* ── Desktop Horizontal Segmented Navigation Bar ── */
.tm-division-desktop-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  width: 100%;
  background: rgba(4, 9, 28, 0.82);
  border: 1px solid rgba(0, 212, 255, 0.22);
  border-radius: 12px;
  padding: 5px;
  box-sizing: border-box;
  box-shadow: 
    0 8px 30px rgba(0, 0, 0, 0.55), 
    inset 0 1px 1px rgba(255, 255, 255, 0.08);
}

.tm-division-tab-btn {
  position: relative;
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 0.75rem;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: #8fa5c5;
  font-family: var(--font-display, sans-serif);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  outline: none;
  white-space: nowrap;
  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  box-sizing: border-box;
  touch-action: manipulation;
}

.tm-division-tab-btn:hover {
  color: #f0f6ff;
  background: rgba(0, 212, 255, 0.06);
  border-color: rgba(0, 212, 255, 0.16);
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.35);
}

.tm-division-tab-btn.active {
  color: #ffffff;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.22) 0%, rgba(2, 22, 54, 0.85) 100%);
  border-color: rgba(0, 212, 255, 0.6);
  box-shadow: 
    0 0 18px rgba(0, 212, 255, 0.28), 
    inset 0 0 10px rgba(0, 212, 255, 0.15), 
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.7);
  font-weight: 800;
}

.tm-division-tab-laser {
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
  width: 28px;
  height: 2px;
  border-radius: 2px;
  background: #00d4ff;
  box-shadow: 0 0 8px #00d4ff, 0 0 14px rgba(0, 212, 255, 0.8);
}

.tm-division-tab-count {
  font-family: var(--font-mono, monospace);
  font-size: 0.66rem;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 5px;
  background: rgba(0, 212, 255, 0.1);
  color: var(--cyan);
  border: 1px solid rgba(0, 212, 255, 0.22);
  transition: all 0.2s ease;
}

.tm-division-tab-btn.active .tm-division-tab-count {
  background: rgba(0, 212, 255, 0.25);
  border-color: rgba(0, 212, 255, 0.55);
  color: #ffffff;
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
}

.tm-division-tab-btn:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 2px;
}

/* ── Mobile / Tablet Compact Division Selector ── */
.tm-division-mobile-nav {
  display: none;
  position: relative;
  width: 100%;
}

.tm-division-trigger-btn {
  width: 100%;
  height: 48px;
  padding: 0 1.15rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(3, 8, 26, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 212, 255, 0.35);
  border-radius: 12px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.65), 0 0 14px rgba(0, 212, 255, 0.12);
  cursor: pointer;
  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  box-sizing: border-box;
  outline: none;
  touch-action: manipulation;
}

.tm-division-trigger-btn:hover,
.tm-division-trigger-btn:focus-visible {
  border-color: rgba(0, 212, 255, 0.65);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 212, 255, 0.25);
}

.tm-division-trigger-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tm-division-trigger-prefix {
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: var(--cyan);
  opacity: 0.85;
}

.tm-division-trigger-name {
  font-family: var(--font-display, sans-serif);
  font-size: 0.95rem;
  font-weight: 850;
  letter-spacing: 0.05em;
  color: #ffffff;
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.5);
}

.tm-division-trigger-count {
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  color: #8fa5c5;
  font-weight: 600;
}

.tm-division-chevron {
  color: var(--cyan);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  flex-shrink: 0;
}

.tm-division-chevron.open {
  transform: rotate(180deg);
}

/* Dropdown popover list */
.tm-division-dropdown-popover {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: rgba(2, 6, 22, 0.97);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 212, 255, 0.38);
  border-radius: 12px;
  padding: 6px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.9), 0 0 25px rgba(0, 212, 255, 0.2);
  z-index: 120;
  display: flex;
  flex-direction: column;
  gap: 4px;
  animation: tmDropIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes tmDropIn {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.tm-division-dropdown-item {
  width: 100%;
  height: 44px;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: #8fa5c5;
  font-family: var(--font-display, sans-serif);
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  cursor: pointer;
  transition: all 0.18s ease;
  box-sizing: border-box;
  text-decoration: none;
  outline: none;
  touch-action: manipulation;
}

.tm-division-dropdown-item:hover,
.tm-division-dropdown-item:focus-visible {
  background: rgba(0, 212, 255, 0.08);
  color: #ffffff;
  border-color: rgba(0, 212, 255, 0.2);
}

.tm-division-dropdown-item.active {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.2) 0%, rgba(3, 16, 42, 0.85) 100%);
  color: #ffffff;
  border-color: rgba(0, 212, 255, 0.55);
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.6);
  font-weight: 800;
}

.tm-division-item-name {
  display: flex;
  align-items: center;
  gap: 6px;
}

.tm-division-item-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tm-division-item-count {
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  color: #8fa5c5;
}

.tm-division-dropdown-item.active .tm-division-item-count {
  color: var(--cyan);
  font-weight: 700;
}

/* ── Responsive Switching ── */
@media (max-width: 1024px) {
  .tm-division-desktop-nav {
    display: none;
  }
  .tm-division-mobile-nav {
    display: block;
  }
}

@media (max-width: 860px) {
  .tm-sticky-division-bar {
    top: 66px;
    padding: 0.65rem 0;
    margin-bottom: 2rem;
  }
}

@media (max-width: 480px) {
  .tm-sticky-division-bar {
    top: 66px;
    padding: 0.55rem 0;
    margin-bottom: 1.5rem;
  }
  .tm-division-trigger-btn {
    height: 46px;
    padding: 0 0.95rem;
  }
  .tm-division-trigger-name {
    font-size: 0.88rem;
  }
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
  left: 0;
  right: 0;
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
  font-size: 1.04rem;
  font-weight: 700;
  color: #30d8ff;
  margin: 0 0 2px 0;
  line-height: 1.25;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.95);
  letter-spacing: 0.01em;
}

.tm-member-role.purple { color: #d8b4fe; }
.tm-member-role.gold { color: #fde047; }
.tm-member-role.orange { color: #fdba74; }
.tm-member-role.green { color: #86efac; }

.tm-member-dept {
  font-family: var(--font-mono);
  font-size: 0.84rem;
  font-weight: 600;
  color: #cce3ff;
  margin: 0 0 0.35rem 0;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  line-height: 1.3;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
}

.tm-member-team {
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 600;
  color: rgba(200, 220, 250, 0.85);
  margin: 0 0 2px 0;
  letter-spacing: 0.01em;
}

/* ── Premium Technical Chip Skills ── */
.tm-skills-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 7px;
  margin: 0.45rem 0 0.85rem;
  width: 100%;
  box-sizing: border-box;
}

.tm-skill-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  box-sizing: border-box;
  padding: 0 8px;
  border-radius: 4px;
  background: rgba(4, 12, 32, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(0, 212, 255, 0.32);
  box-shadow: inset 0 0 8px rgba(0, 212, 255, 0.08), 0 2px 5px rgba(0, 0, 0, 0.45);
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: default;
  max-width: 100%;
}

.tm-skill-chip:hover {
  background: rgba(0, 212, 255, 0.18);
  border-color: rgba(0, 212, 255, 0.75);
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.4), inset 0 0 10px rgba(0, 212, 255, 0.15);
  transform: translateY(-2px);
}

.tm-skill-icon {
  width: 6.5px;
  height: 6.5px;
  color: var(--cyan);
  flex-shrink: 0;
  filter: drop-shadow(0 0 3px rgba(0, 212, 255, 0.8));
  transition: transform 0.25s ease, filter 0.25s ease;
}

.tm-skill-chip:hover .tm-skill-icon {
  transform: scale(1.2);
  filter: drop-shadow(0 0 6px rgba(0, 212, 255, 1));
}

.tm-skill-text {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #f0f7ff;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.35);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1;
  transition: color 0.25s ease, text-shadow 0.25s ease;
}

.tm-skill-chip:hover .tm-skill-text {
  color: #ffffff;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.65);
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
    width: 100%;
    max-width: 100%;
    margin: 0;
    gap: 1.25rem;
  }
  .tm-card {
    border-radius: 16px;
    min-height: 360px;
    width: 100%;
  }
  .tm-card-photo {
    object-position: center 15%;
  }
  .tm-member-name {
    font-size: 1.25rem;
  }
  .tm-member-role {
    font-size: 0.96rem;
  }
  .tm-member-dept {
    font-size: 0.78rem;
  }
  .tm-default-strip {
    padding: 2rem 1.15rem 1rem;
  }
  .tm-hover-overlay {
    padding: 1.4rem 1.15rem;
  }
  .tm-skills-wrap {
    gap: 5px 6px;
    margin: 0.35rem 0 0.75rem;
  }
  .tm-skill-chip {
    height: 22px;
    padding: 0 7px;
    gap: 5px;
    border-radius: 4px;
  }
  .tm-skill-icon {
    width: 6px;
    height: 6px;
  }
  .tm-skill-text {
    font-size: 0.64rem;
    letter-spacing: 0.04em;
  }
}
`;

import { useEffect, useState, useRef, useMemo } from 'react';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import BadgeTicker from '../../components/BadgeTicker';
import { fetchTeam } from '../../services/website/websiteService';
import { getBadges } from '../../services/badgeService';
import { resolveMediaUrl } from '../../services/mediaUrl';
import { fetchTeamBackground } from '../../services/admin/teamBackgroundService';
import { DEFAULT_TEAM_BACKGROUND } from '../../content/teamBackgroundContent';
import { OFFICIAL_TEAMS, normalizeTeam } from '../../constants/teams';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
import { getBadgeIcon, cleanBadgeLabel } from '../../utils/badgeIcons';
import type { TeamMember, TeamBackgroundConfig } from '../../types';
import type { Badge } from '../../types/badge';

const DIVISIONS = OFFICIAL_TEAMS;

export default function Team() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [bgConfig, setBgConfig] = useState<TeamBackgroundConfig>({ ...DEFAULT_TEAM_BACKGROUND });
  const [bgImageError, setBgImageError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedDivision, setSelectedDivision] = useState<string>('Admin');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [tappedCardId, setTappedCardId] = useState<string | null>(null);
  const [brokenMemberPhotos, setBrokenMemberPhotos] = useState<Record<string, boolean>>({});

  const heroRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const divisionCounts = useMemo(() => {
    const counts: Record<string, number> = Object.fromEntries(
      DIVISIONS.map(div => [div, 0])
    );
    members.forEach(m => {
      const norm = normalizeTeam(m.division || m.team);
      counts[norm] = (counts[norm] || 0) + 1;
    });
    return counts;
  }, [members]);

  const handleDivisionClick = (divName: string) => {
    setSelectedDivision(divName);
    setIsDropdownOpen(false);

    const sectionEl = document.getElementById('members-section');
    if (sectionEl) {
      const rect = sectionEl.getBoundingClientRect();
      const navOffset = window.innerWidth <= 860 ? 66 : 72;
      if (rect.top < navOffset) {
        window.scrollTo({
          top: window.scrollY + rect.top - navOffset,
          behavior: 'smooth'
        });
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside, { passive: true });
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDropdownOpen]);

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
    setBgImageError(false);
  }, [bgConfig.imageUrl]);

  useEffect(() => {
    if (!tappedCardId) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (!(e.target as HTMLElement | null)?.closest('.tm-card')) {
        setTappedCardId(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTappedCardId(null);
    };
    document.addEventListener('click', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [tappedCardId]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      fetchTeam().then(d => d as TeamMember[]).catch(() => []),
      getBadges().catch(() => []),
      fetchTeamBackground().catch(() => ({ ...DEFAULT_TEAM_BACKGROUND })),
    ])
      .then(([teamData, badgeData, bgData]) => {
        if (!isMounted) return;
        setMembers(teamData);
        setBrokenMemberPhotos({});
        setBadges(badgeData);
        if (bgData) setBgConfig(bgData);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  // Filter members strictly by selected division (source of truth is m.team or m.division)
  // Badge-assigned members are sorted to the top within each division
  const filteredMembers = members
    .filter(m => {
      const memberTeam = normalizeTeam(m.division || m.team);
      return memberTeam.toLowerCase() === selectedDivision.toLowerCase();
    })
    .sort((a, b) => {
      const aBadge = badges.some(
        bd => (bd.memberId && bd.memberId === a._id) || (bd.memberName && bd.memberName.toLowerCase() === a.name.toLowerCase())
      );
      const bBadge = badges.some(
        bd => (bd.memberId && bd.memberId === b._id) || (bd.memberName && bd.memberName.toLowerCase() === b.name.toLowerCase())
      );
      if (aBadge && !bBadge) return -1;
      if (!aBadge && bBadge) return 1;
      return 0;
    });

  const getMemberBadge = (m: TeamMember) => {
    const assigned = badges.find(
      b => (b.memberId && b.memberId === m._id) || (b.memberName && b.memberName.toLowerCase() === m.name.toLowerCase())
    );
    if (assigned && assigned.badgeType) {
      return {
        label: cleanBadgeLabel(assigned.badgeLabel, assigned.badgeType),
        type: assigned.badgeType,
      };
    }
    return null;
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

  const getSafeExternalHref = (url?: string): string | null => {
    const trimmed = (url || '').trim();
    if (!trimmed) return null;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return null;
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
                    src={resolveMediaUrl(bgConfig.imageUrl || '/assets/backgrounds/team-bg.png')}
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
                    <p className="tm-heroSubtitle" style={{ color: 'var(--cyan)', fontWeight: 700, marginBottom: '0.45rem', textAlign: 'center' }}>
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
      <section id="members-section" className={`section section-dark tm-members-section`}>
        {/* Sticky Division Navigation Bar */}
        {!loading && members.length > 0 && (
          <div className="tm-sticky-division-bar">
            <div className="container">
              {/* Desktop Horizontal Segmented Navigation Bar */}
              <div className="tm-division-desktop-nav" role="tablist" aria-label="TRS Divisions">
                {DIVISIONS.map(divName => {
                  const isActive = selectedDivision.toLowerCase() === divName.toLowerCase();
                  const count = divisionCounts[divName] || 0;
                  return (
                    <button
                      key={divName}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={0}
                      className={`tm-division-tab-btn ${isActive ? 'active' : ''}`}
                      onClick={() => handleDivisionClick(divName)}
                    >
                      <span>{divName.toUpperCase()}</span>
                      <span className="tm-division-tab-count">{count}</span>
                      {isActive && <span className="tm-division-tab-laser" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              {/* Mobile / Tablet Compact Division Selector */}
              <div className="tm-division-mobile-nav" ref={dropdownRef}>
                <button
                  type="button"
                  className="tm-division-trigger-btn"
                  onClick={() => setIsDropdownOpen(prev => !prev)}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="listbox"
                  aria-label={`Select division. Currently selected: ${selectedDivision}`}
                >
                  <div className="tm-division-trigger-left">
                    <span className="tm-division-trigger-prefix">DIVISION:</span>
                    <span className="tm-division-trigger-name">{selectedDivision.toUpperCase()}</span>
                    <span className="tm-division-trigger-count">({divisionCounts[selectedDivision] || 0})</span>
                  </div>
                  <svg
                    className={`tm-division-chevron ${isDropdownOpen ? 'open' : ''}`}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="tm-division-dropdown-popover" role="listbox">
                    {DIVISIONS.map(divName => {
                      const isActive = selectedDivision.toLowerCase() === divName.toLowerCase();
                      const count = divisionCounts[divName] || 0;
                      return (
                        <button
                          key={divName}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          className={`tm-division-dropdown-item ${isActive ? 'active' : ''}`}
                          onClick={() => handleDivisionClick(divName)}
                        >
                          <span className="tm-division-item-name">{divName.toUpperCase()}</span>
                          <div className="tm-division-item-right">
                            <span className="tm-division-item-count">{count}</span>
                            {isActive && (
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="container">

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
              const photoSrc = m.photo ? resolveMediaUrl(parsePhotoSrc(m.photo)) : '';
              const isPhotoBroken = Boolean(brokenMemberPhotos[m._id]);
              const safeLinkedin = getSafeExternalHref(m.linkedin);
              const safeInstagram = getSafeExternalHref(m.instagram);
              const safeGithub = getSafeExternalHref(m.github);

              return (
                <div
                  key={m._id}
                  className={`tm-card ${cardGlowClass} ${isTapped ? 'is-tapped' : ''}`}
                  data-reveal-item
                  data-reveal="up"
                  data-hover-tilt
                  tabIndex={0}
                  role="button"
                  aria-label={`${m.name}, ${m.role || 'Team Member'}`}
                  onClick={() => setTappedCardId(isTapped ? null : m._id)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setTappedCardId(isTapped ? null : m._id);
                    }
                  }}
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
                  {photoSrc && !isPhotoBroken ? (
                    <img
                      src={photoSrc}
                      alt={m.name}
                      className="tm-card-photo"
                      loading="lazy"
                      onError={() => setBrokenMemberPhotos(prev => ({ ...prev, [m._id]: true }))}
                    />
                  ) : (
                    <div className="tm-card-initials">{initials}</div>
                  )}

                  {/* Default State Strip: Clean Bottom Name, Role, Department & Direct Social Links */}
                  <div className="tm-default-strip">
                    <h3 className="tm-member-name">{m.name}</h3>
                    <div className={`tm-member-role ${roleColorClass}`}>
                      {m.role || 'Team Member'}
                    </div>
                    {m.dept && (
                      <div className="tm-member-dept">
                        {m.dept}
                      </div>
                    )}
                    {(safeLinkedin || safeInstagram || safeGithub) && (
                      <div className="tm-social-row" style={{ marginTop: '0.5rem' }}>
                        {safeLinkedin && (
                          <a
                            href={safeLinkedin}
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
                        {safeInstagram && (
                          <a
                            href={safeInstagram}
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
                        {safeGithub && (
                          <a
                            href={safeGithub}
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
                    {m.dept && (
                      <div className="tm-member-dept">
                        {m.dept}
                      </div>
                    )}
                    <div className="tm-member-team">
                      {displayTeamName}
                    </div>

                    {/* Dynamically Rendered Technical Chip Skills */}
                    {skillsList.length > 0 && (
                      <div className="tm-skills-wrap">
                        {skillsList.map((skill, idx) => (
                          <span key={idx} className="tm-skill-chip" title={skill}>
                            <svg className="tm-skill-icon" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                              <polygon points="4,0.8 7.2,4 4,7.2 0.8,4" fill="currentColor" />
                            </svg>
                            <span className="tm-skill-text">{skill}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Circular Glass Social Buttons */}
                    <div className="tm-social-row">
                      {safeLinkedin && (
                        <a
                          href={safeLinkedin}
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
                      {safeInstagram && (
                        <a
                          href={safeInstagram}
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
                      {safeGithub && (
                        <a
                          href={safeGithub}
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
