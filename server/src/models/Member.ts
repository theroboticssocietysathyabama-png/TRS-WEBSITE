import mongoose, { Schema, Document } from 'mongoose';

export type Division = 'Admin' | 'Technical' | 'Management' | 'Design & Media' | 'Events' | string;
export type Department = 'AIML' | 'AIR' | 'AIDS' | 'CS' | 'BCT' | string;
export type YearOfStudy = '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | string;

export interface IMember extends Document {
  name:     string;
  dept:     Department;
  year:     YearOfStudy;
  division: Division;
  skills:   string[];
  photo:    string;       // base64 data URL or Cloudinary URL
  role?:    string;
  linkedin?: string;
  instagram?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MemberSchema = new Schema<IMember>(
  {
    name:     { type: String, required: true, trim: true, index: true },
    dept:     { type: String, required: true, trim: true },
    year:     { type: String, default: '' },
    division: {
      type: String,
      enum: ['Admin', 'Technical', 'Management', 'Design & Media', 'Events', 'Design and Media', 'Design', 'Media', 'Logistics', 'Hardware'],
      required: true,
    },
    skills:   { type: [String], default: [] },
    photo:    { type: String, default: '' },
    role:     { type: String, default: '' },
    linkedin: { type: String, default: '' },
    instagram:{ type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model<IMember>('Member', MemberSchema);
