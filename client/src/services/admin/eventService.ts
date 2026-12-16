import axiosInstance from '../axiosInstance';
import type { ClubEvent } from '../../types';

export const getEvents = (): Promise<ClubEvent[]> =>
  axiosInstance.get<ClubEvent[]>('/events').then(r => r.data);

export const addEvent = (d: Partial<ClubEvent> | Record<string, unknown>): Promise<ClubEvent> =>
  axiosInstance.post<ClubEvent>('/events', d).then(r => r.data);

export const editEvent = (id: string, d: Partial<ClubEvent> | Record<string, unknown>): Promise<ClubEvent> =>
  axiosInstance.put<ClubEvent>(`/events/${id}`, d).then(r => r.data);

export const delEvent = (id: string): Promise<void> =>
  axiosInstance.delete(`/events/${id}`).then(() => undefined);
