import mongoose, { Schema, Document } from 'mongoose';

export interface IBadge extends Document {
  memberId?: mongoose.Types.ObjectId;
  memberName: string;
  badgeType: 'future-builder' | 'event-architect' | 'innovation-builder' | 'top-performer' | 'hall-of-innovators';
  badgeLabel: string;
  assignedAt: Date;
}

const BadgeSchema = new Schema<IBadge>(
  {
    memberId: { type: Schema.Types.ObjectId, ref: 'Member', required: false },
    memberName: { type: String, required: true, trim: true },
    badgeType: {
      type: String,
      required: true,
      enum: ['future-builder', 'event-architect', 'innovation-builder', 'top-performer', 'hall-of-innovators'],
    },
    badgeLabel: { type: String, required: true, trim: true },
    assignedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

BadgeSchema.index({ assignedAt: -1 });

export default mongoose.model<IBadge>('Badge', BadgeSchema);
