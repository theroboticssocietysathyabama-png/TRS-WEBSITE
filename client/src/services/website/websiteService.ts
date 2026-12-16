/**
 * Public API helpers used by website pages.
 * All requests go through axiosInstance (HttpOnly cookie + in-memory CSRF token).
 */
import axiosInstance from '../axiosInstance';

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
  axiosInstance.post('/members', data).then(r => r.data);
export const updateTeamMember = (id: string, data: unknown) =>
  axiosInstance.put('/members/' + id, data).then(r => r.data);
export const deleteTeamMember = (id: string) =>
  axiosInstance.delete('/members/' + id).then(r => r.data);

export const createBlogPost = (data: unknown) =>
  axiosInstance.post('/blogs', data).then(r => r.data);
export const updateBlogPost = (id: string, data: unknown) =>
  axiosInstance.put('/blogs/' + id, data).then(r => r.data);
export const deleteBlogPost = (id: string) =>
  axiosInstance.delete('/blogs/' + id).then(r => r.data);

export const createEvent = (data: unknown) =>
  axiosInstance.post('/events', data).then(r => r.data);
export const updateEvent = (id: string, data: unknown) =>
  axiosInstance.put('/events/' + id, data).then(r => r.data);
export const deleteEvent = (id: string) =>
  axiosInstance.delete('/events/' + id).then(r => r.data);

export const appendSiteData = (key: string, item: unknown) =>
  axiosInstance.post('/site-data/' + encodeURIComponent(key) + '/append', { item }).then(r => r.data);
export const putSiteData = (key: string, value: unknown) =>
  axiosInstance.put('/site-data/' + encodeURIComponent(key), { value }).then(r => r.data);
export const deleteSiteData = (key: string) =>
  axiosInstance.delete('/site-data/' + encodeURIComponent(key)).then(r => r.data);

// ── Join Requests & Recruitment Status ──────────────────
export const fetchRecruitmentStatus = async (): Promise<{ isOpen: boolean; fee: number }> => {
  const res = await axiosInstance.get('/join-requests/status');
  if (res.data && typeof res.data.isOpen === 'boolean') {
    return {
      isOpen: res.data.isOpen,
      fee: typeof res.data.fee === 'number' ? res.data.fee : 650,
    };
  }
  throw new Error('Unable to verify recruitment status from server.');
};

export const updateRecruitmentStatus = async (
  isOpen: boolean
): Promise<{ message: string; status: { isOpen: boolean; fee: number } }> => {
  const payload = { isOpen, fee: 650 };
  const res = await axiosInstance.put(
    '/join-requests/status',
    { isOpen }
  );

  return {
    message: res.data?.message || `Recruitment ${isOpen ? 'opened' : 'closed'} successfully.`,
    status: res.data?.status ?? payload,
  };
};

export const submitJoinRequest = (data: FormData | Record<string, unknown> | unknown) => {
  const isFormData = typeof FormData !== 'undefined' && data instanceof FormData;
  return axiosInstance
    .post('/join-requests', data, isFormData ? { timeout: 120000 } : undefined)
    .then(r => r.data);
};

export const fetchJoinRequests = () =>
  axiosInstance.get('/join-requests').then(r => r.data);
