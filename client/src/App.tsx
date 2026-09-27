import { Suspense, useState, useCallback, useLayoutEffect, useRef, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import SplashLoader from './components/SplashLoader';
import { ScrollTrigger } from './lib/gsapSetup';

// Website pages
import Home from './pages/website/Home';
import About from './pages/website/About';
import Team from './pages/website/Team';
import Events from './pages/website/Events';
import Gallery from './pages/website/Gallery';
import Blog from './pages/website/Blog';
import BlogPost from './pages/website/BlogPost';
import Join from './pages/website/Join';
import Login from './pages/website/Login';

// Admin pages
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import TeamManagement from './pages/admin/TeamManagement';
import EventsManagement from './pages/admin/EventsManagement';
import Settings from './pages/admin/Settings';
import NewJoiners from './pages/admin/NewJoiners';
import AboutContentManagement from './pages/admin/AboutContentManagement';
import BadgesManagement from './pages/admin/BadgesManagement';
import TickerManagement from './pages/admin/TickerManagement';

import GalleryManagement from './pages/admin/GalleryManagement';
import BlogManagement from './pages/admin/BlogManagement';

function AppInner({ splashDone }: { splashDone: boolean }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isAdmin = pathname.startsWith('/admin');
  const prevPathname = useRef(pathname);

  // Hidden admin keyboard shortcuts:
  // - Ctrl + Shift + A / Cmd + Shift + A (Admin)
  // - Ctrl + Shift + T / Cmd + Shift + T (TRS)
  // - Ctrl + Alt + A / Cmd + Alt + A
  // - Alt + Shift + A / Alt + Shift + T
  // - Ctrl + Shift + L / Cmd + Shift + L (Login)
  // - Ctrl + ~ (Tilde/Backtick)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      const isShift = e.shiftKey;
      const isAlt = e.altKey;
      const keyStr = (e.key || '').toLowerCase();
      const code = e.code || '';

      const isKeyA = keyStr === 'a' || code === 'KeyA' || e.keyCode === 65 || e.which === 65;
      const isKeyT = keyStr === 't' || code === 'KeyT' || e.keyCode === 84 || e.which === 84;
      const isKeyL = keyStr === 'l' || code === 'KeyL' || e.keyCode === 76 || e.which === 76;
      const isTilde = keyStr === '~' || keyStr === '`' || code === 'Backquote' || e.keyCode === 192;

      const isShortcutTriggered =
        (isCtrlOrCmd && isShift && (isKeyA || isKeyT || isKeyL)) ||
        (isCtrlOrCmd && isAlt && (isKeyA || isKeyT)) ||
        (isAlt && isShift && (isKeyA || isKeyT)) ||
        (isCtrlOrCmd && isTilde);

      if (isShortcutTriggered) {
        const target = e.target as HTMLElement | null;
        if (target) {
          const isInputField =
            target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable ||
            (typeof target.closest === 'function' && Boolean(target.closest('input, textarea, select, [contenteditable="true"]')));

          if (isInputField) {
            return;
          }
        }

        e.preventDefault();
        e.stopPropagation();
        navigate('/admin');
      }
    };

    // Attach in capture phase on both window and document
    window.addEventListener('keydown', handleKey, true);
    document.addEventListener('keydown', handleKey, true);

    return () => {
      window.removeEventListener('keydown', handleKey, true);
      document.removeEventListener('keydown', handleKey, true);
    };
  }, [navigate]);

  // Reset scroll to the very top the instant the route changes
  if (prevPathname.current !== pathname) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    prevPathname.current = pathname;
  }

  // Browsers restore the previous scroll offset on back/forward by default
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Update dynamic document.title per route for SEO and tab usability
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'The Robotics Society — Sathyabama',
      '/about': 'About | The Robotics Society — Sathyabama',
      '/team': 'Team & Divisions | The Robotics Society — Sathyabama',
      '/events': 'Events & Workshops | The Robotics Society — Sathyabama',
      '/gallery': 'Gallery | The Robotics Society — Sathyabama',
      '/blog': 'Blogs & Research | The Robotics Society — Sathyabama',
      '/join': 'Join TRS | Membership Intake',
      '/login': 'Admin Portal | TRS Sathyabama',
      '/admin': 'Admin Dashboard | TRS',
      '/admin/team': 'Team Management | TRS Admin',
      '/admin/events': 'Events Management | TRS Admin',
      '/admin/gallery': 'Gallery Management | TRS Admin',
      '/admin/blog': 'Blog Management | TRS Admin',
      '/admin/badges': 'Badges Management | TRS Admin',
      '/admin/about': 'About CMS | TRS Admin',
      '/admin/settings': 'Settings | TRS Admin',
      '/admin/join-requests': 'Join Responses | TRS Admin',
      '/admin/joiners': 'Join Responses | TRS Admin',
    };

    if (titles[pathname]) {
      document.title = titles[pathname];
    } else if (pathname.startsWith('/admin')) {
      document.title = 'Admin Portal | TRS';
    } else if (!pathname.startsWith('/blog/')) {
      document.title = 'The Robotics Society — Sathyabama';
    }
  }, [pathname]);

  // Second safety net for the same reset
  useLayoutEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);

  // Recompute every trigger's start/end position
  useLayoutEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <>
      {/* Website navbar — hidden on all /admin/* routes */}
      {!isAdmin && <Navbar />}

      <Suspense fallback={null}>
        <Routes>
          {/* ── Website routes ── */}
          <Route path="/" element={<Home splashDone={splashDone} />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/join" element={<Join />} />
          <Route path="/login" element={<Login />} />

          {/* ── Admin routes — nested inside AdminLayout (sidebar) ── */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="team" element={<TeamManagement />} />
            <Route path="events" element={<EventsManagement />} />
            <Route path="gallery" element={<GalleryManagement />} />
            <Route path="blog" element={<BlogManagement />} />
            <Route path="badges" element={<BadgesManagement />} />
            <Route path="about" element={<AboutContentManagement />} />
            <Route path="settings" element={<Settings />} />
            <Route path="joiners" element={<NewJoiners />} />
            <Route path="join-requests" element={<NewJoiners />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  const [splashDone, setSplashDone] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('trs-loader-shown') === 'true';
    } catch {
      return false;
    }
  });

  const handleSplashDone = useCallback(() => {
    try {
      sessionStorage.setItem('trs-loader-shown', 'true');
    } catch {
      // Ignore sessionStorage exceptions in restricted sandbox environments
    }
    setSplashDone(true);
  }, []);

  return (
    <AuthProvider>
      {!splashDone && <SplashLoader onDone={handleSplashDone} />}
      <AppInner splashDone={splashDone} />
    </AuthProvider>
  );
}
