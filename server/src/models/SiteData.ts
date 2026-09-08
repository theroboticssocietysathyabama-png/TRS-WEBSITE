import mongoose, { Schema, Document } from 'mongoose';

export interface ISiteData extends Document {
  key: string;
  value: unknown;
  createdAt: Date;
  updatedAt: Date;
}

const SiteDataSchema = new Schema<ISiteData>(
  {
    key: { type: String, required: true, unique: true, trim: true, index: true },
    value: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<ISiteData>('SiteData', SiteDataSchema);
