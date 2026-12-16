import axiosInstance, { UPLOAD_TIMEOUT_MS } from './axiosInstance';
import type {
  GalleriesResponse,
  EventGalleryResponse,
  GalleryItem,
  GalleryImageItem,
} from '../types/gallery';

// Public endpoints
export const fetchGalleries = async (params?: { month?: number; year?: number }): Promise<GalleriesResponse> => {
  const { data } = await axiosInstance.get<GalleriesResponse>('/gallery', { params });
  return data;
};

export const fetchGalleryByEvent = async (eventId: string): Promise<EventGalleryResponse> => {
  const { data } = await axiosInstance.get<EventGalleryResponse>(`/gallery/${eventId}`);
  return data;
};

// Admin endpoints
export const createGallery = async (payload: {
  title: string;
  eventDate?: string;
  description?: string;
  eventId?: string;
  coverImage?: string;
}): Promise<GalleryItem> => {
  const { data } = await axiosInstance.post<GalleryItem>('/gallery', payload);
  return data;
};

export const updateGallery = async (
  galleryId: string,
  payload: Partial<GalleryItem>
): Promise<GalleryItem> => {
  const { data } = await axiosInstance.put<GalleryItem>(`/gallery/${galleryId}`, payload);
  return data;
};

export const deleteGallery = async (galleryId: string): Promise<{ message: string }> => {
  const { data } = await axiosInstance.delete<{ message: string }>(`/gallery/${galleryId}`);
  return data;
};

export const uploadGalleryImages = async (payload: {
  images: Array<{
    title?: string;
    caption?: string;
    url: string;
    thumbnail?: string;
    category?: 'Photos' | 'Posters' | 'Certificates' | 'Videos';
    tags?: string[] | string;
    eventId?: string;
  }>;
  galleryId?: string;
  eventId?: string;
  eventDate?: string;
}): Promise<{ message: string; images: GalleryImageItem[]; galleryId: string }> => {
  const { data } = await axiosInstance.post('/gallery/upload', payload, {
    timeout: UPLOAD_TIMEOUT_MS,
  });
  return data;
};

export const updateGalleryImage = async (
  imageId: string,
  payload: Partial<GalleryImageItem>
): Promise<GalleryImageItem> => {
  const { data } = await axiosInstance.put<GalleryImageItem>(`/gallery/image/${imageId}`, payload);
  return data;
};

export const deleteGalleryImage = async (imageId: string): Promise<{ message: string }> => {
  const { data } = await axiosInstance.delete<{ message: string }>(`/gallery/image/${imageId}`);
  return data;
};

export const bulkDeleteGalleryImages = async (imageIds: string[]): Promise<{ message: string }> => {
  const { data } = await axiosInstance.post<{ message: string }>('/gallery/bulk-delete', { imageIds });
  return data;
};

export const bulkMoveGalleryImages = async (
  imageIds: string[],
  targetGalleryId: string
): Promise<{ message: string }> => {
  const { data } = await axiosInstance.post<{ message: string }>('/gallery/bulk-move', {
    imageIds,
    targetGalleryId,
  });
  return data;
};
