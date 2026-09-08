import axiosInstance from '../axiosInstance';
import type { ClubEvent } from '../../types';

export interface DashboardStats {
  teamCount: number;
  eventsCount: number;
  upcomingCount: number;
  completedCount: number;
  eventsAll: ClubEvent[];
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const { data } = await axiosInstance.get<DashboardStats>('/dashboard/stats');
  return data;
}
