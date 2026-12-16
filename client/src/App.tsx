import { Suspense, lazy, useState, useCallback, useLayoutEffect, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import { ScrollTrigger } from './lib/gsapSetup';

// Website pages (Home kept eager for immediate initial render; secondary routes code-split)
import Home from './pages/website/Home';
const SplashLoader = lazy(() => import('./components/SplashLoader'));
const About = lazy(() => import('./pages/website/About'));
const Team = lazy(() => import('./pages/website/Team'));
const Events = lazy(() => import('./pages/website/Events'));
const Gallery = lazy(() => import('./pages/website/Gallery'));
const Blog = lazy(() => import('./pages/website/Blog'));
const BlogPost = lazy(() => import('./pages/website/BlogPost'));
const Join = lazy(() => import('./pages/website/Join'));
const Login = lazy(() => import('./pages/website/Login'));

// Admin pages (code-split separately so public visitors never download admin bundles)
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const TeamManagement = lazy(() => import('./pages/admin/TeamManagement'));
const EventsManagement = lazy(() => import('./pages/admin/EventsManagement'));
const Settings = lazy(() => import('./pages/admin/Settings'));
const NewJoiners = lazy(() => import('./pages/admin/NewJoiners'));
const AboutContentManagement = lazy(() => import('./pages/admin/AboutContentManagement'));
const BadgesManagement = lazy(() => import('./pages/admin/BadgesManagement'));
const GalleryManagement = lazy(() => import('./pages/admin/GalleryManagement'));
const BlogManagement = lazy(() => import('./pages/admin/BlogManagement'));

function AppInner({ splashDone }: { splashDone: boolean }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isAdmin = pathname.startsWith('/admin');

  // Hidden admin keyboard shortcuts:
  // - Ctrl + Shift + A / Cmd + Shift + A (Admin)
  // - Ctrl + Shift + T / Cmd + Shift + T (TRS)
  // - Ctrl + Alt + A / Cmd + Alt + A
  // - Alt + Shift + A / Alt + Shift + T
  // - Ctrl + Shift + L / Cmd + Shift + L (Login)
  // - Ctrl + ~ (Tilde/Backtick)
  useEffect(() => {
    if (isAdmin) return;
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
  }, [navigate, isAdmin]);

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

  // Reset scroll to the top immediately before paint and reinforce on next frame
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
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
      {!splashDone && (
        <Suspense fallback={null}>
          <SplashLoader onDone={handleSplashDone} />
        </Suspense>
      )}
      <AppInner splashDone={splashDone} />
    </AuthProvider>
  );
}
