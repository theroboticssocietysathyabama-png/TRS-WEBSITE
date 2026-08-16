import axios from 'axios';

function getBaseUrl(): string {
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
