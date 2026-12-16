import axiosInstance, { setCsrfToken } from '../axiosInstance';

export interface ProfilePayload {
  name: string;
  email: string;
}

export interface ProfileResponse {
  message: string;
  role: 'superadmin' | 'admin' | 'editor' | 'viewer' | 'user';
  email: string;
  name: string;
  csrfToken: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponse {
  message: string;
  role?: 'superadmin' | 'admin' | 'editor' | 'viewer' | 'user';
  email?: string;
  name?: string;
  csrfToken?: string;
}

/**
 * Update active administrator profile (rotates HttpOnly session cookie + CSRF token).
 */
export async function updateAdminProfile(payload: ProfilePayload): Promise<ProfileResponse> {
  const { data } = await axiosInstance.put<ProfileResponse>(
    '/settings/profile',
    payload
  );
  if (data.csrfToken) setCsrfToken(data.csrfToken);
  return data;
}

/**
 * Update active administrator password (revokes all other sessions & rotates active cookie + CSRF token).
 */
export async function changeAdminPassword(payload: ChangePasswordPayload): Promise<ChangePasswordResponse> {
  const { data } = await axiosInstance.put<ChangePasswordResponse>(
    '/settings/change-password',
    payload
  );
  if (data.csrfToken) setCsrfToken(data.csrfToken);
  return data;
}
