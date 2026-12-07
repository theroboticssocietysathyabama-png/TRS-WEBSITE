import mongoose, { Schema, Document } from 'mongoose';

export interface IGalleryImage extends Document {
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
  uploadedAt: Date;
  displayOrder: number;
}

const GalleryImageSchema: Schema = new Schema({
  imageId: { type: String, required: true, unique: true },
  galleryId: { type: String, required: true },
  eventId: { type: String, default: '' },
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  url: { type: String, required: true },
  thumbnail: { type: String, default: '' },
  category: {
    type: String,
    enum: ['Photos', 'Posters', 'Certificates', 'Videos'],
    default: 'Photos',
  },
  tags: { type: [String], default: [] },
  uploadedBy: { type: String, default: 'TRS Admin' },
  uploadedAt: { type: Date, default: Date.now },
  displayOrder: { type: Number, default: 0 },
});

GalleryImageSchema.index({ galleryId: 1, displayOrder: 1, uploadedAt: -1 });
GalleryImageSchema.index({ eventId: 1, displayOrder: 1, uploadedAt: -1 });

export default mongoose.model<IGalleryImage>('GalleryImage', GalleryImageSchema);
