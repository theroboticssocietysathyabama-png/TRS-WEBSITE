import axiosInstance from '../axiosInstance';

export interface ProfilePayload {
  name: string;
  email: string;
}

export interface ProfileResponse {
  message: string;
  token: string;
  role: 'admin' | 'user';
  email: string;
  name: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponse {
  message: string;
}

/**
 * Update active administrator profile.
 */
export async function updateAdminProfile(payload: ProfilePayload): Promise<ProfileResponse> {
  const { data } = await axiosInstance.put<ProfileResponse>(
    '/settings/profile',
    payload
  );
  return data;
}

/**
 * Update active administrator password.
 */
export async function changeAdminPassword(payload: ChangePasswordPayload): Promise<ChangePasswordResponse> {
  const { data } = await axiosInstance.put<ChangePasswordResponse>(
    '/settings/change-password',
    payload
  );
  return data;
}
