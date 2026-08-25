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
 * Login via /api/auth/login
 */
export async function loginUser(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await axiosInstance.post<LoginResponse>(
    '/auth/login',
    payload
  );
  return data;
}


