const css = `
.nav-nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1050;
  padding: 0.95rem 0;
  transition: background 0.3s ease, padding 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}
.nav-stuck {
  background: rgba(3, 6, 20, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  padding: 0.65rem 0;
  border-bottom: 1px solid rgba(0, 212, 255, 0.15);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.6);
}
.nav-open {
  background: #030614 !important;
  border-bottom: 1px solid rgba(0, 212, 255, 0.2) !important;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.7) !important;
}
.nav-wrap {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  box-sizing: border-box;
}

/* Logo & TRS Text */
.nav-logo {
  display: flex;
  align-items: center;
  gap: 13px;
  text-decoration: none;
  margin-left: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.nav-logo:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}
.nav-logoImg {
  width: 62px;
  height: 62px;
  object-fit: contain;
  background: transparent;
  flex-shrink: 0;
  transition: all 0.25s ease;
  filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.4));
}
.nav-logoText {
  font-family: var(--font-display);
  font-size: 1.95rem;
  font-weight: 850;
  letter-spacing: 0.06em;
  color: #ffffff;
  text-shadow: 0 0 18px rgba(0, 212, 255, 0.4);
  transition: all 0.25s ease;
  line-height: 1;
}

.nav-stuck .nav-logoImg {
  width: 52px;
  height: 52px;
}
.nav-stuck .nav-logoText {
  font-size: 1.68rem;
}

/* Desktop links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-left: auto;
  margin-right: 2rem;
}
.nav-link {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
  position: relative;
  padding: 0.4rem 0;
  transition: color 0.2s ease;
  white-space: nowrap;
  text-transform: none;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0; left: 50%;
  width: 0; height: 2px;
  background: var(--cyan);
  transition: all 0.25s ease;
  transform: translateX(-50%);
}
.nav-link:hover, .nav-link.nav-active {
  color: #ffffff;
}
.nav-link:hover::after, .nav-link.nav-active::after {
  width: 100%;
}

/* Right controls & CTA Button */
.nav-right {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}
.nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.5rem 1.25rem;
  border-radius: 9999px;
  border: 1px solid var(--cyan);
  color: var(--cyan);
  background: transparent;
  transition: all 0.25s ease;
  text-decoration: none;
  white-space: nowrap;
}
.nav-btn:hover {
  background: var(--cyan);
  color: #00020c;
}

/* Hamburger Button */
.nav-ham {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: rgba(4, 8, 24, 0.92) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 212, 255, 0.35);
  border-radius: 10px;
  padding: 9px 10px;
  min-width: 44px;
  min-height: 44px;
  box-sizing: border-box;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1055;
  touch-action: manipulation;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.75), 0 0 12px rgba(0, 212, 255, 0.18);
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  outline: none;
}

/* Mobile Join CTA Button (Magic UI / Modern Component Treatment) */
.nav-mobile-join {
  display: none;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 42px;
  padding: 0 13px;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(4, 10, 28, 0.85) 100%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 212, 255, 0.38);
  color: #ffffff;
  text-decoration: none;
  font-family: var(--font-display, sans-serif);
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  white-space: nowrap;
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.65), 0 0 12px rgba(0, 212, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  overflow: hidden;
  touch-action: manipulation;
  box-sizing: border-box;
  z-index: 1055;
}

/* Shimmer sheen effect */
.nav-mobile-join::before {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    120deg,
    transparent,
    rgba(0, 212, 255, 0.24),
    transparent
  );
  transform: skewX(-20deg);
  transition: transform 0.6s ease;
  pointer-events: none;
}

.nav-mobile-join:hover::before,
.nav-mobile-join:focus-visible::before {
  transform: skewX(-20deg) translateX(360%);
}

.nav-mobile-join:hover,
.nav-mobile-join:focus-visible {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.2) 0%, rgba(6, 16, 42, 0.95) 100%);
  border-color: rgba(0, 212, 255, 0.75);
  color: #ffffff;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.85), 0 0 18px rgba(0, 212, 255, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transform: translateY(-1px);
}

.nav-mobile-join:active {
  transform: scale(0.96);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.8), 0 0 10px rgba(0, 212, 255, 0.25);
}

.nav-mobile-join-icon {
  width: 12px;
  height: 12px;
  color: var(--cyan, #00d4ff);
  stroke-width: 2.6;
  flex-shrink: 0;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.25s ease;
}

.nav-mobile-join:hover .nav-mobile-join-icon {
  transform: translate(1.5px, -1.5px);
  color: #ffffff;
}

.nav-stuck .nav-mobile-join {
  height: 38px;
  padding: 0 11px;
}

.nav-ham:hover,
.nav-ham:focus-visible {
  background: rgba(8, 16, 40, 0.98) !important;
  border-color: rgba(0, 212, 255, 0.6);
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.85), 0 0 18px rgba(0, 212, 255, 0.35);
}

.nav-ham:active {
  transform: scale(0.95);
}

.nav-ham span {
  display: block;
  width: 20px;
  height: 2px;
  background: #ffffff;
  border-radius: 2px;
  transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 0 4px rgba(0, 212, 255, 0.4);
}

.nav-hamOpen {
  background: rgba(10, 18, 45, 0.98) !important;
  border-color: var(--cyan);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.4);
}

.nav-hamOpen span:nth-child(1) { transform: translateY(7px) rotate(45deg); background: var(--cyan); }
.nav-hamOpen span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.nav-hamOpen span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); background: var(--cyan); }

/* Mobile drawer and overlay */
.nav-overlay {
  position: fixed;
  inset: 0;
  background: rgba(2, 4, 12, 0.8);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1090;
  touch-action: none;
}

.nav-drawer {
  position: fixed;
  top: 0; bottom: 0; right: 0;
  width: 295px;
  max-width: 85vw;
  background: #030614 !important; /* 100% Solid Opaque Background */
  z-index: 1100;
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.75rem 2rem;
  gap: 0.85rem;
  box-shadow: -12px 0 40px rgba(0, 0, 0, 0.9), 0 0 25px rgba(0, 212, 255, 0.08);
  border-left: 1px solid rgba(0, 212, 255, 0.22);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.nav-drawerHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.85rem;
  margin-bottom: 0.5rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.15);
}

.nav-drawerTitle {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.nav-drawerClose {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.25rem;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}
.nav-drawerClose:hover {
  background: rgba(255, 80, 80, 0.15);
  border-color: rgba(255, 80, 80, 0.4);
  color: #ff6060;
}
.nav-drawerLink {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  color: #f0f6ff;
  transition: all 0.2s ease;
  padding: 0.8rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  text-align: left;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-drawerLink:hover, .nav-drawerLink.nav-active {
  color: var(--cyan);
  padding-left: 6px;
  border-bottom-color: rgba(0, 212, 255, 0.25);
}
.nav-drawerBtn {
  margin-top: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 1rem;
  font-weight: 700;
  padding: 0.85rem;
  min-height: 46px;
  border-radius: 9999px;
  background: var(--cyan);
  color: #00020c;
  text-decoration: none;
  box-shadow: 0 4px 18px rgba(0, 212, 255, 0.35);
  transition: all 0.2s ease;
}
.nav-drawerBtn:hover {
  background: #ffffff;
  color: #00020c;
  box-shadow: 0 4px 22px rgba(0, 212, 255, 0.5);
}

@media (max-width: 1024px) {
  .nav-wrap { padding: 0 1.5rem; }
  .nav-logo { margin-left: 0; }
  .nav-logoImg { width: 56px; height: 56px; }
  .nav-logoText { font-size: 1.8rem; }
  .nav-links { gap: 1.4rem; margin-right: 1.25rem; }
}

@media (max-width: 860px) {
  .nav-links { display: none; }
  .nav-btn { display: none; }
  .nav-mobile-join { display: inline-flex; }
  .nav-ham { display: flex; }
  .nav-right { gap: 0.65rem; }
  .nav-logo { margin-left: 0; }
  .nav-logoImg, .nav-stuck .nav-logoImg { width: 50px; height: 50px; }
  .nav-logoText, .nav-stuck .nav-logoText { font-size: 1.65rem; }
}

@media (max-width: 640px) {
  .nav-wrap { padding: 0 1.15rem; }
  .nav-logo { gap: 10px; margin-left: 0; }
  .nav-logoImg, .nav-stuck .nav-logoImg { width: 46px; height: 46px; }
  .nav-logoText, .nav-stuck .nav-logoText { font-size: 1.5rem; }
  .nav-mobile-join { height: 40px; padding: 0 11px; font-size: 0.74rem; }
  .nav-ham { min-width: 40px; min-height: 40px; padding: 8px 9px; }
  .nav-right { gap: 0.55rem; }
}

@media (max-width: 390px) {
  .nav-wrap { padding: 0 0.85rem; }
  .nav-logo { gap: 8px; margin-left: 0; }
  .nav-logoImg, .nav-stuck .nav-logoImg { width: 40px; height: 40px; }
  .nav-logoText, .nav-stuck .nav-logoText { font-size: 1.34rem; }
  .nav-mobile-join { height: 38px; padding: 0 9px; font-size: 0.7rem; gap: 4px; border-radius: 9px; }
  .nav-mobile-join-icon { width: 11px; height: 11px; }
  .nav-ham { min-width: 38px; min-height: 38px; padding: 7px 8px; border-radius: 9px; }
  .nav-right { gap: 0.45rem; }
}

@media (max-width: 340px) {
  .nav-wrap { padding: 0 0.65rem; }
  .nav-logo { gap: 6px; }
  .nav-logoImg, .nav-stuck .nav-logoImg { width: 36px; height: 36px; }
  .nav-logoText, .nav-stuck .nav-logoText { font-size: 1.22rem; }
  .nav-mobile-join { height: 36px; padding: 0 8px; font-size: 0.68rem; gap: 3.5px; border-radius: 8px; }
  .nav-mobile-join-icon { width: 10px; height: 10px; }
  .nav-ham { min-width: 36px; min-height: 36px; padding: 6px 7px; border-radius: 8px; }
  .nav-right { gap: 0.35rem; }
}
`;

import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/',        label: 'Home' },
  { to: '/about',   label: 'About' },
  { to: '/team',    label: 'Team' },
  { to: '/events',  label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog',    label: 'Blog' },
];

export default function Navbar() {
  const [stuck, setStuck]   = useState(false);
  const [open,  setOpen]    = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const logoClicksRef = useRef<{ count: number; lastTime: number }>({ count: 0, lastTime: 0 });
  const openPathRef = useRef<string>(pathname);

  useEffect(() => {
    const handler = () => setStuck(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile drawer whenever route changes (including browser Back/Forward)
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Lock body scrolling when mobile navigation drawer is open
  useEffect(() => {
    if (open) {
      openPathRef.current = window.location.pathname;
      const scrollY = window.scrollY;
      const originalOverflow = document.body.style.overflow;
      const originalPosition = document.body.style.position;
      const originalTop = document.body.style.top;
      const originalWidth = document.body.style.width;

      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.position = originalPosition;
        document.body.style.top = originalTop;
        document.body.style.width = originalWidth;
        if (window.location.pathname === openPathRef.current) {
          window.scrollTo(0, scrollY);
        }
      };
    }
  }, [open]);

  const handleLogoClick = (e: React.MouseEvent) => {
    setOpen(false);
    const now = Date.now();
    if (now - logoClicksRef.current.lastTime < 600) {
      logoClicksRef.current.count += 1;
    } else {
      logoClicksRef.current.count = 1;
    }
    logoClicksRef.current.lastTime = now;

    if (logoClicksRef.current.count >= 3) {
      e.preventDefault();
      logoClicksRef.current.count = 0;
      navigate('/admin');
    }
  };

  return (
    <>
      <style>{css}</style>
      <nav className={`${"nav-nav"} ${stuck ? "nav-stuck" : ''} ${open ? "nav-open" : ''}`}>
        <div className={"nav-wrap"}>

        <NavLink to="/" className={"nav-logo"} onClick={handleLogoClick}>
          <img
            src="/assets/logos/trs-transparent-logo.png"
            alt="The Robotics Society — Sathyabama"
            className={"nav-logoImg"}
          />
          <span className={"nav-logoText"}>TRS</span>
        </NavLink>

        <div className={"nav-links"}>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `${"nav-link"} ${isActive ? "nav-active" : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className={"nav-right"}>
          <NavLink to="/join" className={"nav-btn"}>
            Join TRS
          </NavLink>
          <NavLink
            to="/join"
            className={"nav-mobile-join"}
            onClick={() => setOpen(false)}
            aria-label="Join TRS"
          >
            <span>JOIN</span>
            <svg
              className={"nav-mobile-join-icon"}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </NavLink>
          <button
            type="button"
            className={`${"nav-ham"} ${open ? "nav-hamOpen" : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      </nav>

      {open && (
        <>
          <div className={"nav-overlay"} onClick={() => setOpen(false)} />
          <div className={"nav-drawer"} role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className={"nav-drawerHeader"}>
              <span className={"nav-drawerTitle"}>Navigation</span>
              <button type="button" className={"nav-drawerClose"} onClick={() => setOpen(false)} aria-label="Close menu">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `${"nav-drawerLink"} ${isActive ? "nav-active" : ''}`}
                onClick={() => setOpen(false)}
              >
                <span>{label}</span>
                <span style={{ color: 'var(--cyan)', opacity: 0.6, fontSize: '0.9rem' }}>→</span>
              </NavLink>
            ))}
            <NavLink
              to="/join"
              className={"nav-drawerBtn"}
              onClick={() => setOpen(false)}
            >
              Join TRS
            </NavLink>
          </div>
        </>
      )}
    </>
  );
}
