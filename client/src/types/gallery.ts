export interface GalleryItem {
  _id?: string;
  galleryId: string;
  eventId?: string;
  title: string;
  eventDate?: string;
  description?: string;
  coverImage?: string;
  createdAt: string;
  imageCount?: number;
}

export interface GalleryImageItem {
  _id?: string;
  imageId: string;
  galleryId: string;
  eventId?: string;
  title: string;
  caption?: string;
  url: string;
  thumbnail?: string;
  category: 'Photos' | 'Posters' | 'Certificates' | 'Videos';
  tags: string[];
  uploadedBy: string;
  uploadedAt: string;
  displayOrder: number;
}

export interface GalleryStats {
  totalGalleries: number;
  totalImages: number;
  storageUsedMB: string;
  recentlyUploadedCount: number;
}

export interface GalleriesResponse {
  galleries: GalleryItem[];
  stats: GalleryStats;
}

export interface EventGalleryResponse {
  gallery: GalleryItem;
  images: GalleryImageItem[];
  totalImages: number;
}
