import { Schema, model, Document } from 'mongoose';

export interface IJoinRequest extends Document {
  name: string;
  email: string;
  phone: string;
  year: string;
  branch?: string;
  team?: string;
  reason?: string;
  createdAt: Date;
}

const JoinRequestSchema = new Schema<IJoinRequest>({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, index: true, maxlength: 150 },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  year: { type: String, required: true, trim: true },
  branch: { type: String, trim: true },
  team: { type: String, trim: true },
  reason: { type: String, maxlength: 2000 },
  createdAt: { type: Date, default: Date.now }
});

JoinRequestSchema.index({ createdAt: -1 });

export default model<IJoinRequest>('JoinRequest', JoinRequestSchema);
