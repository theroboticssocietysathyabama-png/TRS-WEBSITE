const css = `
.nav-nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1050;
  padding: 1.25rem 0;
  transition: all 0.3s ease;
}
.nav-stuck {
  background: rgba(5, 7, 16, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  padding: 0.85rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.4);
}
.nav-wrap {
  max-width: 1260px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
@media (max-width: 480px) {
  .nav-wrap { padding: 0 1rem; }
  .nav-logoText { font-size: 1.15rem; }
  .nav-logoImg { width: 32px; height: 32px; }
}

/* Logo */
.nav-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  transition: opacity 0.2s ease;
}
.nav-logo:hover {
  opacity: 0.95;
}
.nav-logoImg {
  width: 36px;
  height: 36px;
  object-fit: cover;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.15);
  flex-shrink: 0;
}
.nav-logoText {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #ffffff;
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
  color: rgba(255, 255, 255, 0.7);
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

/* Hamburger Button (Self-owned persistent background across ALL scroll positions & sections) */
.nav-ham {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: rgba(4, 8, 24, 0.88) !important;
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

.nav-ham:hover,
.nav-ham:focus-visible {
  background: rgba(8, 16, 40, 0.95) !important;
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
  background: rgba(10, 18, 45, 0.95) !important;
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
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 1090;
}
.nav-drawer {
  position: fixed;
  top: 0; bottom: 0; right: 0;
  width: 290px;
  max-width: 85vw;
  background: rgba(5, 7, 16, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  z-index: 1100;
  display: flex;
  flex-direction: column;
  padding: 5.5rem 1.75rem 2rem;
  gap: 0.85rem;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
  border-left: 1px solid rgba(255, 255, 255, 0.08);
}
.nav-drawerClose {
  position: absolute;
  top: 1.25rem; right: 1.25rem;
  background: none; border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.5rem;
  min-width: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 0.2s ease;
}
.nav-drawerClose:hover {
  color: #ffffff;
}
.nav-drawerLink {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 1.05rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  transition: color 0.2s ease;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  text-align: left;
  text-decoration: none;
}
.nav-drawerLink:hover, .nav-drawerLink.nav-active {
  color: var(--cyan);
}
.nav-drawerBtn {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 1rem;
  font-weight: 600;
  padding: 0.85rem;
  min-height: 44px;
  border-radius: 9999px;
  background: var(--cyan);
  color: #00020c;
  text-decoration: none;
  transition: opacity 0.2s ease;
}
.nav-drawerBtn:hover {
  opacity: 0.9;
}

@media (max-width: 860px) {
  .nav-links { display: none; }
  .nav-btn { display: none; }
  .nav-ham { display: flex; }
}
`;

import { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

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
  const logoClicksRef = useRef<{ count: number; lastTime: number }>({ count: 0, lastTime: 0 });

  useEffect(() => {
    const handler = () => setStuck(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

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
    <nav className={`${"nav-nav"} ${stuck ? "nav-stuck" : ''}`}>
      <style>{css}</style>
      <div className={"nav-wrap"}>

        <NavLink to="/" className={"nav-logo"} onClick={handleLogoClick}>
          <img
            src="/assets/logos/trs-logo.jpg"
            alt="TRS"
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
          <button
            className={`${"nav-ham"} ${open ? "nav-hamOpen" : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {open && (
        <>
          <div className={"nav-overlay"} onClick={() => setOpen(false)} />
          <div className={"nav-drawer"}>
            <button className={"nav-drawerClose"} onClick={() => setOpen(false)} aria-label="Close menu">✕</button>
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `${"nav-drawerLink"} ${isActive ? "nav-active" : ''}`}
                onClick={() => setOpen(false)}
              >
                {label}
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
    </nav>
  );
}

