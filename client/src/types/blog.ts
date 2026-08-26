import type { TeamMember } from './index';

export interface BlogAuthor {
  authorType: 'team' | 'manual';
  memberId?: TeamMember | string | null;
  authorName?: string;
  authorRole?: string;
  authorPhoto?: string;
  roleInPost?: 'primary' | 'co-author';
}

export interface BlogItem {
  _id?: string;
  blogId: string;
  title: string;
  description?: string;
  content: string;
  featuredImage?: string;
  category: string;
  status: 'Draft' | 'Published';
  authors?: BlogAuthor[];
  authorType?: 'team' | 'manual';
  memberId?: TeamMember | string | null;
  authorName?: string;
  authorRole?: string;
  authorPhoto?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPayload {
  title: string;
  description?: string;
  content: string;
  featuredImage?: string;
  category?: string;
  status?: 'Draft' | 'Published';
  authors?: BlogAuthor[];
  primaryAuthor?: BlogAuthor;
  coAuthors?: BlogAuthor[];
  authorType?: 'team' | 'manual';
  memberId?: string | null;
  authorName?: string;
  authorRole?: string;
  authorPhoto?: string;
}

