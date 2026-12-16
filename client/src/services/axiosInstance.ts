import axios from 'axios';

/**
 * Robust API Base URL resolver:
 * - Works on Desktop (localhost / 127.0.0.1)
 * - Works on Mobile devices testing over Local Wi-Fi / LAN (192.168.x.x, 10.x.x.x, 172.x.x.x, *.local)
 * - Works in Production deployments (Vercel, Render, Cloudflare, Custom Domains)
 * - Guarantees mobile devices NEVER attempt connecting to phone-local 'localhost:5000'
 * - Prevents Mixed-Content blocking when frontend is served over HTTPS
 */
export function getBaseUrl(): string {
  const envUrl = (import.meta.env.VITE_API_BASE || import.meta.env.VITE_API_URL || '').trim();
  const allowCrossOriginOverride = import.meta.env.VITE_ALLOW_CROSS_ORIGIN_API === 'true';
  const isBrowser = typeof window !== 'undefined';
  const hostname = isBrowser ? window.location.hostname : '';
  const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
  const isPrivateIP = /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.|127\.)/.test(hostname) || hostname.endsWith('.local');
  const isVercelOrCustomDomain =
    hostname.endsWith('.vercel.app') ||
    /(?:^|\.)(theroboticssociety|trs-sathyabama)\.[a-z]{2,}$/i.test(hostname);

  // Official production backend URL on Render (used for non-browser environments or explicit proxy-disabled fallback)
  const PRODUCTION_BACKEND_URL = 'https://trs-website.onrender.com';

  // 0. Always route same-origin through '/api' in local dev or when VITE_API_BASE is '/api' or unset in browser
  if (import.meta.env.DEV && isBrowser && (isLocalHost || isPrivateIP)) {
    return '/api';
  }
  if (!envUrl || envUrl === '/' || envUrl.replace(/\/+$/, '') === '/api') {
    return isBrowser ? '/api' : `${PRODUCTION_BACKEND_URL}/api`;
  }

  // 1. On Vercel/custom domains, prefer same-origin '/api' rewrites so HttpOnly cookies remain strictly first-party
  if (isBrowser && (isLocalHost || isPrivateIP || (isVercelOrCustomDomain && !allowCrossOriginOverride))) {
    return '/api';
  }

  // 2. Explicit non-Vercel external API origin (sanitized against localhost/mixed-content in production)
  if (!envUrl.includes('localhost') && !envUrl.includes('127.0.0.1') && !envUrl.includes('0.0.0.0')) {
    let clean = envUrl.replace(/\/+$/, '').replace(/\/api\/?$/, '');
    if (isBrowser && window.location.protocol === 'https:' && clean.startsWith('http://')) {
      clean = clean.replace(/^http:\/\//, 'https://');
    }
    return `${clean}/api`;
  }

  return isBrowser ? '/api' : `${PRODUCTION_BACKEND_URL}/api`;
}

// Keep CSRF token strictly in JS memory (never persisted to sessionStorage/localStorage).
// The actual JWT lives exclusively in an HttpOnly cookie inaccessible to JavaScript.
let inMemoryCsrfToken: string | null = null;

export function setCsrfToken(token: string | null | undefined): void {
  inMemoryCsrfToken = typeof token === 'string' && token.trim() ? token.trim() : null;
}

export function getCsrfToken(): string | null {
  return inMemoryCsrfToken;
}

export function purgeLegacyAuthStorage(): void {
  try {
    sessionStorage.removeItem('trs_jwt');
    sessionStorage.removeItem('trs_adm');
    localStorage.removeItem('trs_jwt');
    localStorage.removeItem('trs_adm');
  } catch {
    // Ignore restricted storage exceptions
  }
}

// Immediately purge any legacy client-stored JWTs from previous versions
if (typeof window !== 'undefined') {
  purgeLegacyAuthStorage();
}

const MUTATING_METHODS = new Set(['post', 'put', 'patch', 'delete']);

const axiosInstance = axios.create({
  baseURL: getBaseUrl(),
  timeout: 15000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

/* ── Request interceptor — attach in-memory CSRF token on mutations ── */
axiosInstance.interceptors.request.use(
  (config) => {
    const method = (config.method || 'get').toLowerCase();
    if (inMemoryCsrfToken && MUTATING_METHODS.has(method) && config.headers) {
      config.headers['X-CSRF-Token'] = inMemoryCsrfToken;
    }
    if (config.data instanceof FormData && config.headers) {
      delete config.headers['Content-Type'];
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ── Response interceptor — handle expired/revoked sessions cleanly ── */
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const reqUrl = String(error.config?.url || '');
    const isSessionProbe = reqUrl.includes('/auth/me') || reqUrl.includes('/auth/login');

    if (error.response?.status === 401 && !isSessionProbe) {
      setCsrfToken(null);
      purgeLegacyAuthStorage();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('trs:auth-cleared'));
        if (window.location.pathname.startsWith('/admin')) {
          window.location.href = '/login?expired=1';
        }
      }
    }

    if (!error.response) {
      const isTimeout = error.code === 'ECONNABORTED' || error.message?.includes('timeout');
      const friendlyMsg = isTimeout
        ? 'Request timed out. Please check your network connection.'
        : 'Unable to connect to the server. Please check your internet connection and try again.';

      if (import.meta.env.DEV) {
        console.warn('[TRS API Warning]', error.message);
      }
      return Promise.reject(new Error(friendlyMsg));
    }

    return Promise.reject(
      new Error(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        'Request failed'
      )
    );
  }
);

export default axiosInstance;
