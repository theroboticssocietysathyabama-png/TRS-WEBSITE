import mongoose, { Schema, Document } from 'mongoose';

export interface IEventCoordinator {
  memberId?: mongoose.Types.ObjectId | string;
  name?: string;
  role?: string;
  phone?: string;
  email?: string;
  photo?: string;
  division?: string;
  team?: string;
}

export interface IEvent extends Document {
  title: string;
  type?: string;
  category?: string;
  date?: string;
  time?: string;
  venue?: string;
  description?: string;
  desc?: string;
  regLink?: string;
  regClosed?: boolean;
  coordinators?: IEventCoordinator[];
}

const EventSchema = new Schema<IEvent>(
  {
    title:        { type: String, required: true, trim: true },
    type:         { type: String, trim: true },
    category:     { type: String, trim: true },
    date:         { type: String, trim: true },
    time:         { type: String, trim: true },
    venue:        { type: String, trim: true },
    description:  { type: String, trim: true },
    regLink:      { type: String, trim: true },
    regClosed:    { type: Boolean, default: false },
    coordinators: [
      {
        memberId: { type: Schema.Types.Mixed },
        name:     { type: String, trim: true },
        role:     { type: String, trim: true },
        phone:    { type: String, trim: true },
        email:    { type: String, trim: true },
        photo:    { type: String, trim: true },
        division: { type: String, trim: true },
        team:     { type: String, trim: true },
      }
    ],
  },
  { timestamps: true }
);

EventSchema.index({ createdAt: -1 });

export default mongoose.model<IEvent>('Event', EventSchema);
