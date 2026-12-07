import mongoose, { Schema, Document } from 'mongoose';

export interface IGallery extends Document {
  galleryId: string;
  eventId?: string;
  title: string;
  eventDate?: string;
  description?: string;
  coverImage?: string;
  createdAt: Date;
}

const GallerySchema: Schema = new Schema({
  galleryId: { type: String, required: true, unique: true },
  eventId: { type: String, default: '' },
  title: { type: String, required: true },
  eventDate: { type: String, default: '' },
  description: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

GallerySchema.index({ createdAt: -1 });
GallerySchema.index({ eventId: 1 });

export default mongoose.model<IGallery>('Gallery', GallerySchema);
