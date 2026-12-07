import mongoose, { Schema, Document } from 'mongoose';

export interface IBlogAuthor {
  authorType: 'team' | 'manual';
  memberId?: mongoose.Types.ObjectId | string;
  authorName?: string;
  authorRole?: string;
  authorPhoto?: string;
  roleInPost?: 'primary' | 'co-author';
}

export interface IBlog extends Document {
  blogId: string;
  title: string;
  description: string;
  content: string;
  featuredImage?: string;
  category: string;
  status: 'Draft' | 'Published';
  authors: IBlogAuthor[];
  authorType?: 'team' | 'manual';
  memberId?: mongoose.Types.ObjectId | string;
  authorName?: string;
  authorRole?: string;
  authorPhoto?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BlogAuthorSchema = new Schema(
  {
    authorType: { type: String, enum: ['team', 'manual'], default: 'manual' },
    memberId: { type: Schema.Types.ObjectId, ref: 'Member', default: null },
    authorName: { type: String, default: '' },
    authorRole: { type: String, default: '' },
    authorPhoto: { type: String, default: '' },
    roleInPost: { type: String, enum: ['primary', 'co-author'], default: 'co-author' },
  },
  { _id: false }
);

const BlogSchema: Schema = new Schema(
  {
    blogId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    content: { type: String, required: true },
    featuredImage: { type: String, default: '' },
    category: { type: String, default: 'General' },
    status: { type: String, enum: ['Draft', 'Published'], default: 'Published' },
    authors: { type: [BlogAuthorSchema], default: [] },
    // Backward compatibility fields
    authorType: { type: String, enum: ['team', 'manual'], default: 'manual' },
    memberId: { type: Schema.Types.ObjectId, ref: 'Member', default: null },
    authorName: { type: String, default: '' },
    authorRole: { type: String, default: '' },
    authorPhoto: { type: String, default: '' },
  },
  { timestamps: true }
);

BlogSchema.index({ status: 1, createdAt: -1 });
BlogSchema.index({ category: 1, status: 1, createdAt: -1 });

export default mongoose.model<IBlog>('Blog', BlogSchema);
