import mongoose, { Schema, Document } from 'mongoose';

export interface ITickerItem extends Document {
  type: 'event' | 'achievement' | 'recruitment' | 'performer' | 'announcement' | 'blog';
  title: string;
  priority: number;
  desc?: string;
  link?: string;
  expiry?: Date;
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TickerItemSchema = new Schema<ITickerItem>(
  {
    type: {
      type: String,
      required: true,
      enum: ['event', 'achievement', 'recruitment', 'performer', 'announcement', 'blog'],
      default: 'announcement',
    },
    title: { type: String, required: true, trim: true },
    priority: { type: Number, default: 5, min: 1, max: 10 },
    desc: { type: String, trim: true },
    link: { type: String, trim: true },
    expiry: { type: Date },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

TickerItemSchema.index({ enabled: 1, priority: 1, createdAt: -1 });
TickerItemSchema.index({ priority: 1, createdAt: -1 });

export default mongoose.model<ITickerItem>('TickerItem', TickerItemSchema);
