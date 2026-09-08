import mongoose, { Schema, Document } from 'mongoose';

export interface IMediaAsset extends Document {
  originalName: string;
  contentType: string;
  size: number;
  data: Buffer;
  createdAt: Date;
  updatedAt: Date;
}

const MediaAssetSchema = new Schema<IMediaAsset>(
  {
    originalName: { type: String, required: true, trim: true },
    contentType: { type: String, required: true, trim: true },
    size: { type: Number, required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

MediaAssetSchema.index({ createdAt: -1 });

export default mongoose.model<IMediaAsset>('MediaAsset', MediaAssetSchema);
