import axiosInstance, { UPLOAD_TIMEOUT_MS } from '../axiosInstance';
import type { AboutHeroMediaItem } from '../../types';

interface MediaUploadResponse {
  media: Array<AboutHeroMediaItem & { id: string; url: string }>;
}

export async function uploadMediaFiles(files: File[]): Promise<AboutHeroMediaItem[]> {
  const form = new FormData();
  files.forEach(file => form.append('files', file));

  const { data } = await axiosInstance.post<MediaUploadResponse>('/media', form, {
    timeout: UPLOAD_TIMEOUT_MS,
  });

  return data.media.map(item => ({
    type: item.type,
    src: item.url,
    title: item.title,
    focalX: 50,
    focalY: 50,
    zoom: 1,
  }));
}
