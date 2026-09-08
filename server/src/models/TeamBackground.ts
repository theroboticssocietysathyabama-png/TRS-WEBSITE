import mongoose, { Schema, Document } from 'mongoose';

export interface ITeamBackgroundImage {
  url?: string;
  filename?: string;
  publicId?: string;
  gridFsFileId?: mongoose.Types.ObjectId | null;
  contentType?: string;
  size?: number;
}

export interface ITeamBackground extends Document {
  page: string;
  backgroundImage?: ITeamBackgroundImage;
  imageUrl?: string;
  enabled: boolean;
  position: string;
  positionHorizontal: 'left' | 'center' | 'right' | string;
  positionVertical: 'top' | '15%' | '25%' | '35%' | 'center' | 'bottom' | string;
  size: 'cover' | 'contain' | 'auto' | string;
  repeat: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y' | string;
  overlayOpacity: number;
  desktopFocalX?: number;
  mobileFocalX?: number;
  desktopHeight?: 'compact' | 'normal' | 'large';
  mobileHeight?: 'compact' | 'normal' | 'large';
  createdAt: Date;
  updatedAt: Date;
}

const TeamBackgroundSchema = new Schema<ITeamBackground>(
  {
    page: {
      type: String,
      required: true,
      default: 'team',
      unique: true,
      trim: true,
      index: true,
    },
    backgroundImage: {
      url: { type: String, default: '/assets/backgrounds/team-bg.png' },
      filename: { type: String, default: 'team-bg.png' },
      publicId: { type: String, default: '' },
      gridFsFileId: { type: Schema.Types.ObjectId, default: null },
      contentType: { type: String, default: 'image/png' },
      size: { type: Number, default: 0 },
    },
    imageUrl: {
      type: String,
      default: '/assets/backgrounds/team-bg.png',
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    position: {
      type: String,
      default: 'center 25%',
    },
    positionHorizontal: {
      type: String,
      default: 'center',
    },
    positionVertical: {
      type: String,
      default: '25%',
    },
    size: {
      type: String,
      default: 'cover',
    },
    repeat: {
      type: String,
      default: 'no-repeat',
    },
    overlayOpacity: {
      type: Number,
      default: 0.15,
      min: 0,
      max: 1,
    },
    desktopFocalX: {
      type: Number,
      default: 50,
      min: 0,
      max: 100,
    },
    mobileFocalX: {
      type: Number,
      default: 50,
      min: 0,
      max: 100,
    },
    desktopHeight: {
      type: String,
      enum: ['compact', 'normal', 'large'],
      default: 'normal',
    },
    mobileHeight: {
      type: String,
      enum: ['compact', 'normal', 'large'],
      default: 'normal',
    },
  },
  { timestamps: true }
);

export default mongoose.model<ITeamBackground>('TeamBackground', TeamBackgroundSchema);
