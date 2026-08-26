import axios from 'axios';

function getBaseUrl(): string {
  // If running on localhost or 127.0.0.1 in browser, use local proxy to avoid hitting stale cloud deploys
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return '/api';
  }

  const envUrl = (import.meta.env.VITE_API_BASE || import.meta.env.VITE_API_URL || '').trim();
  if (!envUrl) return '/api';
  // Remove trailing slashes and any trailing /api to avoid /api/api duplication
  const clean = envUrl.replace(/\/+$/, '').replace(/\/api\/?$/, '');
  return `${clean}/api`;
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

/* ── Response interceptor — unwrap data / handle 401 ── */
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('trs_jwt');
      sessionStorage.removeItem('trs_adm');
    }
    return Promise.reject(
      new Error(
        error.response?.data?.message ||
        error.message ||
        'Request failed'
      )
    );
  }
);

export default axiosInstance;
