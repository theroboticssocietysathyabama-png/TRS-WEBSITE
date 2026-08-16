/**
 * Public API helpers used by website pages.
 * All requests go through axiosInstance (base URL from VITE_API_BASE).
 */
import axiosInstance from '../axiosInstance';

function getToken(): string {
  return sessionStorage.getItem('trs_jwt') ?? '';
}

function authHeaders() {
  const t = getToken();
  return t ? { Authorization: 'Bearer ' + t } : {};
}

// ── Public reads ──────────────────────────────────────
export const fetchTeam = () => axiosInstance.get('/members').then(r => r.data);
export const fetchBlog = () => axiosInstance.get('/blogs').then(r => r.data);
export const fetchEvents = () => axiosInstance.get('/events').then(r => r.data);
export const fetchGallery = () => axiosInstance.get('/gallery').then(r => r.data);
export const fetchMembers = () => axiosInstance.get('/members').then(r => r.data);
export const fetchSiteData = (): Promise<Record<string, unknown>> =>
  axiosInstance.get('/site-data').then(r => r.data).catch(() => ({}));
export const fetchHealth = () => axiosInstance.get('/health').then(r => r.data);

// ── Auth ──────────────────────────────────────────────
export const login = (email: string, password: string) =>
  axiosInstance.post('/auth/login', { email, password }).then(r => r.data);

// ── Admin writes ──────────────────────────────────────
export const createTeamMember = (data: unknown) =>
  axiosInstance.post('/members', data, { headers: authHeaders() }).then(r => r.data);
export const updateTeamMember = (id: string, data: unknown) =>
  axiosInstance.put('/members/' + id, data, { headers: authHeaders() }).then(r => r.data);
export const deleteTeamMember = (id: string) =>
  axiosInstance.delete('/members/' + id, { headers: authHeaders() }).then(r => r.data);

export const createBlogPost = (data: unknown) =>
  axiosInstance.post('/blogs', data, { headers: authHeaders() }).then(r => r.data);
export const updateBlogPost = (id: string, data: unknown) =>
  axiosInstance.put('/blogs/' + id, data, { headers: authHeaders() }).then(r => r.data);
export const deleteBlogPost = (id: string) =>
  axiosInstance.delete('/blogs/' + id, { headers: authHeaders() }).then(r => r.data);

export const createEvent = (data: unknown) =>
  axiosInstance.post('/events', data, { headers: authHeaders() }).then(r => r.data);
export const updateEvent = (id: string, data: unknown) =>
  axiosInstance.put('/events/' + id, data, { headers: authHeaders() }).then(r => r.data);
export const deleteEvent = (id: string) =>
  axiosInstance.delete('/events/' + id, { headers: authHeaders() }).then(r => r.data);

export const appendSiteData = (key: string, item: unknown) =>
  axiosInstance.post('/site-data/' + encodeURIComponent(key) + '/append', { item }).then(r => r.data);
export const putSiteData = (key: string, value: unknown) =>
  axiosInstance.put('/site-data/' + encodeURIComponent(key), { value }, { headers: authHeaders() }).then(r => r.data);

// ── Join Requests ─────────────────────────────────────
export const submitJoinRequest = (data: unknown) =>
  axiosInstance.post('/join-requests', data).then(r => r.data);
export const fetchJoinRequests = () =>
  axiosInstance.get('/join-requests', { headers: authHeaders() }).then(r => r.data);
