import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  type?: string;
  category?: string;
  date?: string;
  time?: string;
  venue?: string;
  description?: string;
  regLink?: string;
  regClosed?: boolean;
}

const EventSchema = new Schema<IEvent>(
  {
    title:       { type: String, required: true, trim: true },
    type:        { type: String, trim: true },
    category:    { type: String, trim: true },
    date:        { type: String, trim: true },
    time:        { type: String, trim: true },
    venue:       { type: String, trim: true },
    description: { type: String, trim: true },
    regLink:     { type: String, trim: true },
    regClosed:   { type: Boolean, default: false },
  },
  { timestamps: true }
);

EventSchema.index({ createdAt: -1 });

export default mongoose.model<IEvent>('Event', EventSchema);
