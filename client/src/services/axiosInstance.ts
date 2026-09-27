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
  const isBrowser = typeof window !== 'undefined';
  const hostname = isBrowser ? window.location.hostname : '';
  const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
  const isPrivateIP = /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.|127\.)/.test(hostname) || hostname.endsWith('.local');

  // Official production backend URL on Render
  const PRODUCTION_BACKEND_URL = 'https://trs-website.onrender.com';

  // 1. If an external production URL is explicitly configured (and is not localhost)
  if (envUrl && !envUrl.includes('localhost') && !envUrl.includes('127.0.0.1') && !envUrl.includes('0.0.0.0')) {
    let clean = envUrl.replace(/\/+$/, '').replace(/\/api\/?$/, '');
    // If the frontend is loaded over HTTPS, upgrade insecure http:// to https:// to prevent Mixed Content blocking
    if (isBrowser && window.location.protocol === 'https:' && clean.startsWith('http://')) {
      clean = clean.replace(/^http:\/\//, 'https://');
    }
    return `${clean}/api`;
  }

  // 2. In browser environment (Desktop or Mobile)
  if (isBrowser) {
    // If browsing via local dev server (localhost or phone on local Wi-Fi/LAN)
    // Relative '/api' leverages Vite's dev server proxy to forward to the backend seamlessly
    if (isLocalHost || isPrivateIP) {
      return '/api';
    }

    // If in production on a remote domain (Vercel, Netlify, custom domain)
    // If envUrl is set to something valid, use it; otherwise fallback to the production backend URL
    if (envUrl && !envUrl.includes('localhost')) {
      const clean = envUrl.replace(/\/+$/, '').replace(/\/api\/?$/, '');
      return `${clean}/api`;
    }

    // Default to the live production backend API on remote deployments
    return `${PRODUCTION_BACKEND_URL}/api`;
  }

  return `${PRODUCTION_BACKEND_URL}/api`;
}

const axiosInstance = axios.create({
  baseURL: getBaseUrl(),
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

/* ── Request interceptor — attach JWT if present ── */
axiosInstance.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('trs_jwt');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (config.data instanceof FormData && config.headers) {
      delete config.headers['Content-Type'];
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ── Response interceptor — unwrap data / handle connection failures ── */
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('trs_jwt');
      sessionStorage.removeItem('trs_adm');
      if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
        window.location.href = '/login?expired=1';
      }
    }

    // If server is unreachable or request timed out (common on poor mobile connections)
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
