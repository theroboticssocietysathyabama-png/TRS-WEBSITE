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
export const deleteSiteData = (key: string) =>
  axiosInstance.delete('/site-data/' + encodeURIComponent(key), { headers: authHeaders() }).then(r => r.data);

// ── Join Requests & Recruitment Status ──────────────────
export const fetchRecruitmentStatus = async (): Promise<{ isOpen: boolean; fee: number }> => {
  try {
    const res = await axiosInstance.get('/join-requests/status');
    if (res.data && typeof res.data.isOpen === 'boolean') {
      return { isOpen: res.data.isOpen, fee: res.data.fee ?? 650 };
    }
  } catch {
    // try fallback
  }

  try {
    const sDoc = await axiosInstance.get('/site-data/recruitment_status');
    if (sDoc.data && sDoc.data.value && typeof sDoc.data.value.isOpen === 'boolean') {
      return { isOpen: sDoc.data.value.isOpen, fee: sDoc.data.value.fee ?? 650 };
    }
  } catch {
    // try legacy key
  }

  try {
    const lDoc = await axiosInstance.get('/site-data/recruitment');
    if (lDoc.data && lDoc.data.value && typeof lDoc.data.value.isOpen === 'boolean') {
      return { isOpen: lDoc.data.value.isOpen, fee: lDoc.data.value.fee ?? 650 };
    }
  } catch {
    // default
  }

  return { isOpen: true, fee: 650 };
};

export const updateRecruitmentStatus = async (
  isOpen: boolean
): Promise<{ message: string; status: { isOpen: boolean; fee: number } }> => {
  const payload = { isOpen, fee: 650 };
  let resultMsg = `Recruitment ${isOpen ? 'opened' : 'closed'} successfully.`;

  // 1. Update site-data key recruitment_status
  try {
    await axiosInstance.put(
      '/site-data/recruitment_status',
      { value: payload },
      { headers: authHeaders() }
    );
  } catch (err) {
    console.warn('siteData recruitment_status put error:', err);
  }

  // 2. Mirror to legacy recruitment key
  try {
    await axiosInstance.put(
      '/site-data/recruitment',
      { value: payload },
      { headers: authHeaders() }
    );
  } catch {
    // ignore
  }

  // 3. Update dedicated join-requests status endpoint
  try {
    const res = await axiosInstance.put(
      '/join-requests/status',
      { isOpen },
      { headers: authHeaders() }
    );
    if (res.data?.message) resultMsg = res.data.message;
  } catch (err) {
    console.warn('join-requests status put error:', err);
  }

  return { message: resultMsg, status: payload };
};

export const submitJoinRequest = (data: FormData | Record<string, unknown> | unknown) => {
  if (typeof window !== 'undefined' && data instanceof FormData) {
    return axiosInstance.post('/join-requests', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }).then(r => r.data);
  }
  return axiosInstance.post('/join-requests', data).then(r => r.data);
};

export const fetchJoinRequests = () =>
  axiosInstance.get('/join-requests', { headers: authHeaders() }).then(r => r.data);
