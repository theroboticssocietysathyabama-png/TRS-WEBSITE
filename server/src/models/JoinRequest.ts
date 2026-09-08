import { Schema, model, Document } from 'mongoose';

export interface IJoinRequest extends Document {
  name: string;
  email: string;
  phone: string;
  year: string;
  branch: string;
  team: string;
  skills: string;
  interestReason: string;
  reason?: string;
  resumeUrl: string;
  resumeName: string;
  feeAmount: number;
  createdAt: Date;
}

const JoinRequestSchema = new Schema<IJoinRequest>({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, index: true, maxlength: 150 },
  phone: { type: String, required: true, trim: true, maxlength: 25 },
  year: { type: String, required: true, trim: true },
  branch: { type: String, required: true, trim: true, maxlength: 120 },
  team: { type: String, required: true, trim: true, maxlength: 100 },
  skills: { type: String, required: true, trim: true, maxlength: 1000 },
  interestReason: { type: String, required: true, trim: true, maxlength: 3000 },
  reason: { type: String, maxlength: 3000 },
  resumeUrl: { type: String, required: true, trim: true },
  resumeName: { type: String, required: true, trim: true },
  feeAmount: { type: Number, default: 650 },
  createdAt: { type: Date, default: Date.now }
});

JoinRequestSchema.index({ createdAt: -1 });

export default model<IJoinRequest>('JoinRequest', JoinRequestSchema);
