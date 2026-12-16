import axiosInstance, { setCsrfToken, purgeLegacyAuthStorage } from './axiosInstance';

export interface LoginPayload {
  email:    string;
  password: string;
}

export interface LoginResponse {
  message:   string;
  role:      'superadmin' | 'admin' | 'editor' | 'viewer' | 'user';
  email:     string;
  name:      string;
  csrfToken: string;
}

export interface SessionResponse {
  authenticated: boolean;
  role:          'superadmin' | 'admin' | 'editor' | 'viewer' | 'user';
  email:         string;
  name:          string;
  csrfToken:     string;
}

/**
 * Login via POST /api/auth/login — server sets HttpOnly cookie and returns CSRF token.
 */
export async function loginUser(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await axiosInstance.post<LoginResponse>('/auth/login', payload);
  setCsrfToken(data.csrfToken);
  return data;
}

/**
 * Hydrate active admin session & CSRF token from HttpOnly cookie via GET /api/auth/me.
 */
export async function fetchCurrentSession(): Promise<SessionResponse | null> {
  try {
    const { data } = await axiosInstance.get<SessionResponse>('/auth/me');
    if (data?.authenticated && (data.role === 'admin' || data.role === 'superadmin')) {
      setCsrfToken(data.csrfToken);
      return data;
    }
    setCsrfToken(null);
    return null;
  } catch {
    setCsrfToken(null);
    return null;
  }
}

/**
 * Revoke session server-side and clear HttpOnly cookie via POST /api/auth/logout.
 */
export async function logoutUser(): Promise<void> {
  try {
    await axiosInstance.post('/auth/logout');
  } catch {
    // Always clear client session state even if network fails
  } finally {
    setCsrfToken(null);
    purgeLegacyAuthStorage();
  }
}
