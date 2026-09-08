import axiosInstance from '../axiosInstance';
import type { TeamMember } from '../../types';

export interface CreateMemberPayload {
  name:      string;
  dept:      string;
  year:      string;
  division:  string;
  team?:     string;
  skills:    string[];
  photo?:    string;
  role?:     string;
  bio?:      string;
  linkedin?:  string;
  instagram?: string;
  github?:    string;
}

export interface UpdateMemberPayload extends Partial<CreateMemberPayload> {}

/** GET /api/team — fetch all team members */
export const fetchTeamMembers = (): Promise<TeamMember[]> =>
  axiosInstance.get<TeamMember[]>('/members').then(r => r.data);

/** POST /api/team — create a new team member */
export const createTeamMember = (payload: CreateMemberPayload): Promise<TeamMember> =>
  axiosInstance.post<TeamMember>('/members', payload).then(r => r.data);

/** PUT /api/team/:id — update a team member */
export const updateTeamMember = (id: string, payload: UpdateMemberPayload): Promise<TeamMember> =>
  axiosInstance.put<TeamMember>(`/members/${id}`, payload).then(r => r.data);

/** DELETE /api/team/:id — remove a team member */
export const deleteTeamMember = (id: string): Promise<void> =>
  axiosInstance.delete(`/members/${id}`).then(() => undefined);

/**
 * Convert a File object to a base64 data URL.
 * Backend will store or forward to Cloudinary later.
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
