import mongoose, { Schema, Document } from 'mongoose';
import { OFFICIAL_TEAMS, normalizeTeam, type OfficialTeam } from '../constants/teams';

export type Division = OfficialTeam | string;
export type Department = 'AIML' | 'AIR' | 'AIDS' | 'CS' | 'BCT' | string;
export type YearOfStudy = '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | string;

export interface IMember extends Document {
  name:      string;
  dept:      Department;
  year:      YearOfStudy;
  division:  Division;
  team?:     Division;
  skills:    string[];
  photo:     string;       // base64 data URL or Cloudinary URL
  role?:     string;
  linkedin?:  string;
  instagram?: string;
  github?:    string;
  isActive:  boolean;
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
      enum: ['Admin', 'Technical', 'Management', 'Design & Media', 'Logistics'],
      required: true,
      trim: true,
    },
    team: {
      type: String,
      enum: ['Admin', 'Technical', 'Management', 'Design & Media', 'Logistics'],
      trim: true,
    },
    skills:   { type: [String], default: [] },
    photo:    { type: String, default: '' },
    role:     { type: String, default: '' },
    linkedin: { type: String, default: '' },
    instagram:{ type: String, default: '' },
    github:   { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Pre-validate hook to ensure division and team are always perfectly synchronized
MemberSchema.pre('validate', function() {
  if (this.division && !this.team) {
    this.team = normalizeTeam(this.division);
    this.division = this.team;
  } else if (this.team && !this.division) {
    this.division = normalizeTeam(this.team);
    this.team = this.division;
  } else if (this.division && this.team) {
    this.division = normalizeTeam(this.division);
    this.team = this.division;
  }
});

MemberSchema.index({ isActive: 1, createdAt: -1 });
MemberSchema.index({ division: 1, isActive: 1, createdAt: -1 });

export default mongoose.model<IMember>('Member', MemberSchema);

