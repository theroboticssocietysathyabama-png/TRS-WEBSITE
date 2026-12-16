import mongoose, { Schema, Document } from 'mongoose';
import { OFFICIAL_TEAMS, tryNormalizeTeam, type OfficialTeam } from '../constants/teams';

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
      enum: [...OFFICIAL_TEAMS],
      required: true,
      trim: true,
    },
    team: {
      type: String,
      enum: [...OFFICIAL_TEAMS],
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
    const resolved = tryNormalizeTeam(this.division) ?? this.division;
    this.team = resolved;
    this.division = resolved;
  } else if (this.team && !this.division) {
    const resolved = tryNormalizeTeam(this.team) ?? this.team;
    this.division = resolved;
    this.team = resolved;
  } else if (this.division && this.team) {
    if (this.isModified('team') && !this.isModified('division')) {
      const resolved = tryNormalizeTeam(this.team) ?? this.team;
      this.team = resolved;
      this.division = resolved;
    } else {
      const resolved = tryNormalizeTeam(this.division) ?? this.division;
      this.division = resolved;
      this.team = resolved;
    }
  }
});

MemberSchema.index({ isActive: 1, createdAt: -1 });
MemberSchema.index({ division: 1, isActive: 1, createdAt: -1 });

export default mongoose.model<IMember>('Member', MemberSchema);

