import axiosInstance from './axiosInstance';

export interface LoginPayload {
  email:    string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token?:  string;
  role:    'admin' | 'user';
  email:   string;
  name:    string;
}

export interface RegisterPayload {
  name:      string;
  email:     string;
  password:  string;
  role?:     'admin' | 'user';
}

export interface RegisterResponse {
  message: string;
  id:      string;
  email:   string;
  name:    string;
  role:    string;
}

/**
 * Login via the new v1 controller endpoint.
 * Falls back to the legacy /api/auth/login if v1 fails.
 */
export async function loginUser(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await axiosInstance.post<LoginResponse>(
    '/auth/login',
    payload
  );
  return data;
}

/**
 * Register a new user (admin-protected — requires JWT in header).
 */
export async function registerUser(payload: RegisterPayload): Promise<RegisterResponse> {
  const { data } = await axiosInstance.post<RegisterResponse>(
    '/v1/auth/register',
    payload
  );
  return data;
}


