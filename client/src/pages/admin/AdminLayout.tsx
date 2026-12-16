import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/Loader';

const css = `
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:       #010208;
  --sidebar:  rgba(2, 5, 20, 0.82);
  --card:     rgba(3, 8, 28, 0.78);
  --border:   rgba(0, 212, 255, 0.12);
  --border2:  rgba(0, 212, 255, 0.28);
  --text:     #e8f0ff;
  --text-dim: #8899cc;
  --accent:   #00d4ff;
  --danger:   #ff5050;
  --sidebar-w: 280px;
  --font-display: 'Orbitron', sans-serif;
  --font-mono:    'Share Tech Mono', monospace;
  --font-body:    'Rajdhani', sans-serif;
}

.al-root {
  display: flex;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  position: relative;
  isolation: isolate;
  overflow-x: clip;
}

.al-cyber-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 212, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: -1;
}

.al-ambient-glow {
  position: absolute;
  top: -10%;
  left: 30%;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 212, 255, 0.05) 0%, transparent 70%);
  pointer-events: none;
  z-index: -1;
  filter: blur(80px);
}

.al-sidebar {
  width: var(--sidebar-w);
  flex-shrink: 0;
  background: var(--sidebar);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0; left: 0; bottom: 0;
  z-index: 100;
  transition: transform .32s cubic-bezier(0.22, 1, 0.36, 1);
  overflow: hidden;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
}

.al-sidebar::after {
  content: '';
  position: absolute;
  bottom: 0;
  right: 0;
  width: 15px;
  height: 15px;
  border-bottom: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
  pointer-events: none;
}

.al-header {
  padding: 24px 20px 20px;
  display: flex;
  align-items: center;
  flex-shrink: 0;
}
.al-brand {
  display: flex;
  align-items: center;
  gap: 13px;
  text-decoration: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.al-brand:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}
.al-logo-img {
  width: 50px;
  height: 50px;
  object-fit: contain;
  background: transparent;
  flex-shrink: 0;
  border: none;
  box-shadow: none;
  filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.45));
  transition: all 0.25s ease;
}
.al-brand:hover .al-logo-img {
  filter: drop-shadow(0 0 16px rgba(0, 212, 255, 0.7));
}
.al-logo-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 850;
  color: #fff;
  letter-spacing: .06em;
  line-height: 1.1;
  text-shadow: 0 0 14px rgba(0, 212, 255, 0.45);
}
.al-logo-sub {
  font-family: var(--font-mono);
  font-size: .62rem;
  font-weight: 600;
  color: var(--accent);
  letter-spacing: .12em;
  text-transform: uppercase;
  margin-top: 3px;
}

.al-hr {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border2), transparent);
  margin: 0;
  flex-shrink: 0;
}

.al-nav {
  flex: 1;
  padding: 24px 16px;
  overflow-y: auto;
}
.al-nav::-webkit-scrollbar { width: 2px; }
.al-nav::-webkit-scrollbar-thumb { background: var(--border2); }

.al-link {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 46px;
  padding: 0 14px;
  border-radius: 8px;
  text-decoration: none;
  color: var(--text-dim);
  font-size: .9rem;
  font-weight: 500;
  margin-bottom: 6px;
  position: relative;
  transition: all .25s ease;
  white-space: nowrap;
  border: 1px solid transparent;
}
.al-link-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  color: rgba(0, 212, 255, 0.45);
  transition: all .25s ease;
}
.al-link-icon svg { width: 16px; height: 16px; }
.al-link:hover {
  background: rgba(0, 212, 255, 0.04);
  color: #fff;
  border-color: rgba(0, 212, 255, 0.08);
  transform: translateX(4px);
}
.al-link:hover .al-link-icon {
  color: var(--accent);
  filter: drop-shadow(0 0 4px var(--accent));
}

.al-link.active {
  background: rgba(0, 212, 255, 0.08);
  color: var(--accent);
  font-weight: 600;
  border-color: rgba(0, 212, 255, 0.2);
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.05);
}
.al-link.active .al-link-icon {
  color: var(--accent);
  filter: drop-shadow(0 0 5px var(--accent));
}
.al-link.active::before {
  content: '';
  position: absolute;
  left: 0; top: 20%; bottom: 20%;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}

.al-bottom {
  padding: 18px;
  flex-shrink: 0;
  background: rgba(1, 2, 8, 0.4);
}
.al-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: 8px;
  margin-bottom: 4px;
}
.al-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), #006688);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: .78rem;
  font-weight: 700;
  color: #010208;
  flex-shrink: 0;
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.4);
}
.al-profile-name { font-size: .88rem; font-weight: 600; color: #fff; line-height: 1.2; }
.al-profile-role { font-family: var(--font-mono); font-size: .64rem; color: var(--accent); margin-top: 2px; text-transform: uppercase; }

.al-logout-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 12px;
  width: 100%;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-dim);
  font-size: .88rem;
  font-weight: 500;
  cursor: pointer;
  transition: all .2s ease;
}
.al-logout-btn:hover {
  background: rgba(255, 80, 80, 0.08);
  border-color: rgba(255, 80, 80, 0.2);
  color: var(--danger);
}

.al-main {
  flex: 1;
  min-width: 0;
  margin-left: var(--sidebar-w);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.al-content {
  flex: 1;
  min-width: 0;
  padding: 2.5rem 2rem;
}

.al-mobile-header {
  display: none;
}
.al-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,.75); backdrop-filter: blur(4px); z-index: 99; }

@media (max-width: 900px) {
  .al-overlay.show { display: block; }
  .al-sidebar { transform: translateX(-100%); }
  .al-sidebar.open { transform: translateX(0); }
  .al-main { margin-left: 0; }
  .al-mobile-header {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 62px;
    padding: 0 16px;
    background: rgba(2, 5, 20, 0.95);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border2);
    position: sticky;
    top: 0;
    z-index: 90;
    width: 100%;
    box-sizing: border-box;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  }
  .al-mobile-ham-btn {
    background: rgba(0, 212, 255, 0.06);
    border: 1px solid var(--border2);
    border-radius: 8px;
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent);
    cursor: pointer;
    flex-shrink: 0;
    transition: all 0.2s ease;
  }
  .al-mobile-ham-btn:hover {
    background: rgba(0, 212, 255, 0.16);
    border-color: var(--accent);
  }
  .al-mobile-brand {
    gap: 10px;
  }
  .al-mobile-logo-img {
    width: 38px;
    height: 38px;
  }
  .al-mobile-logo-title {
    font-size: 1.15rem;
  }
  .al-mobile-logo-sub {
    font-size: .56rem;
  }
  .al-content {
    padding: 1.5rem 1rem;
  }
}
`;

const NAV = [
  {
    to: '/admin', end: true, label: 'Dashboard',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>,
  },
  {
    to: '/admin/team', end: false, label: 'Team Management',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
  {
    to: '/admin/events', end: false, label: 'Events',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  },
  {
    to: '/admin/gallery', end: false, label: 'Gallery Management',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  },
  {
    to: '/admin/blog', end: false, label: 'Blog Management',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
  },
  {
    to: '/admin/badges', end: false, label: 'Badges',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  },
  {
    to: '/admin/about', end: false, label: 'About & Ticker CMS',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5V4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>,
  },
  {
    to: '/admin/join-requests', end: false, label: 'Join Responses',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>,
  },
  {
    to: '/admin/settings', end: false, label: 'Settings',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1-1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  },
];

export default function AdminLayout() {
  const { admin, logout, isAdmin, authLoading } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      navigate('/login', { replace: true });
    }
  }, [authLoading, isAdmin, navigate]);

  // Close mobile drawer when viewport widens past 900px
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)');
    const handleResize = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener('change', handleResize);
    return () => mq.removeEventListener('change', handleResize);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const initials = admin?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() ?? 'A';

  if (authLoading) {
    return <Loader fullScreen={true} />;
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <>
      <style>{css}</style>
      <div className="al-root">
        <div className="al-cyber-grid" />
        <div className="al-ambient-glow" />

        <div className={`al-overlay${open ? ' show' : ''}`} onClick={() => setOpen(false)} />

        <aside className={`al-sidebar${open ? ' open' : ''}`}>
          <div className="al-header">
            <Link to="/admin" className="al-brand" onClick={() => setOpen(false)}>
              <img
                src="/assets/logos/trs-transparent-logo.png"
                alt="TRS Logo"
                className="al-logo-img"
              />
              <div className="al-logo-text">
                <div className="al-logo-title">TRS</div>
                <div className="al-logo-sub">THE ROBOTICS SOCIETY</div>
              </div>
            </Link>
          </div>

          <div className="al-hr" />

          <nav className="al-nav">
            {NAV.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) => `al-link${isActive ? ' active' : ''}`}
                onClick={() => setOpen(false)}
              >
                <span className="al-link-icon">{l.icon}</span>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="al-hr" />
          <div className="al-bottom">
            <div className="al-profile">
              <div className="al-avatar">{initials}</div>
              <div>
                <div className="al-profile-name">{admin?.name ?? 'TRS Admin'}</div>
                <div className="al-profile-role">Administrator</div>
              </div>
            </div>

            <div className="al-hr" style={{ margin: '8px 0' }} />

            <button
              className="al-logout-btn"
              onClick={async () => {
                await logout();
                navigate('/login', { replace: true });
              }}
            >
              Logout
            </button>
          </div>
        </aside>

        <div className="al-main">
          <header className="al-mobile-header">
            <button className="al-mobile-ham-btn" onClick={() => setOpen(o => !o)} aria-label="Toggle navigation menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <Link to="/admin" className="al-brand al-mobile-brand" onClick={() => setOpen(false)}>
              <img
                src="/assets/logos/trs-transparent-logo.png"
                alt="TRS Logo"
                className="al-logo-img al-mobile-logo-img"
              />
              <div className="al-logo-text">
                <div className="al-logo-title al-mobile-logo-title">TRS</div>
                <div className="al-logo-sub al-mobile-logo-sub">ADMIN PORTAL</div>
              </div>
            </Link>
          </header>
          <main className="al-content">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
