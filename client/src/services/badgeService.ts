import axiosInstance from './axiosInstance';
import type { Badge, AssignBadgePayload } from '../types/badge';

export const getBadges = async (): Promise<Badge[]> => {
  const res = await axiosInstance.get('/badges');
  return res.data;
};

export const assignBadge = async (payload: AssignBadgePayload): Promise<Badge> => {
  const res = await axiosInstance.post('/badges/assign', payload);
  return res.data;
};

export const deleteBadge = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/badges/${id}`);
};

export const clearAllBadges = async (): Promise<void> => {
  await axiosInstance.delete('/badges/clear');
};
