import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Blog from '../models/Blog';
import { AuthRequest } from '../utils/tokenPayload';
import { safeDevDetail } from '../utils/envConfig';

const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

const toValidMemberId = (id: unknown): string | null =>
  typeof id === 'string' && mongoose.Types.ObjectId.isValid(id) ? id : null;

// GET /api/blogs - Fetch all blogs (published for public, all for authenticated admin if requested)
export const getBlogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { admin, category, status } = req.query;
    const filter: any = {};

    const isAdminRequest = admin === 'true' && req.user?.role === 'admin';
    if (!isAdminRequest) {
      filter.status = 'Published';
    } else if (typeof status === 'string' && (status === 'Published' || status === 'Draft')) {
      filter.status = status;
    }

    if (typeof category === 'string' && category && category !== 'All') {
      filter.category = category;
    }

    const blogs = await Blog.find(filter)
      .populate('memberId', 'name role photo division dept team')
      .populate('authors.memberId', 'name role photo division dept team')
      .sort({ createdAt: -1 })
      .lean();

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
};

// GET /api/blogs/:id - Fetch single blog post
export const getBlogById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    let blog = await Blog.findOne({ blogId: id as string })
      .populate('memberId', 'name role photo division dept team')
      .populate('authors.memberId', 'name role photo division dept team')
      .lean();

    if (!blog && mongoose.Types.ObjectId.isValid(id as string)) {
      blog = await Blog.findById(id as string)
        .populate('memberId', 'name role photo division dept team')
        .populate('authors.memberId', 'name role photo division dept team')
        .lean();
    }

    if (!blog || (blog.status !== 'Published' && req.user?.role !== 'admin')) {
      res.status(404).json({ error: 'Blog post not found' });
      return;
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blog post' });
  }
};

// Helper to normalize authors list
function processAuthorsInput(authors?: any[], primaryAuthor?: any, coAuthors?: any[]): any[] {
  let list: any[] = [];

  if (primaryAuthor) {
    list.push({
      authorType: primaryAuthor.authorType || 'manual',
      memberId: primaryAuthor.authorType === 'team' ? toValidMemberId(primaryAuthor.memberId) : null,
      authorName: primaryAuthor.authorType === 'manual' ? (primaryAuthor.authorName || 'TRS Author') : '',
      authorRole: primaryAuthor.authorType === 'manual' ? (primaryAuthor.authorRole || '') : '',
      authorPhoto: primaryAuthor.authorType === 'manual' ? (primaryAuthor.authorPhoto || '') : '',
      roleInPost: 'primary',
    });
    if (Array.isArray(coAuthors)) {
      coAuthors.forEach(ca => {
        if (ca && (ca.memberId || ca.authorName)) {
          list.push({
            authorType: ca.authorType || 'manual',
            memberId: ca.authorType === 'team' ? toValidMemberId(ca.memberId) : null,
            authorName: ca.authorType === 'manual' ? (ca.authorName || 'Co-Author') : '',
            authorRole: ca.authorType === 'manual' ? (ca.authorRole || '') : '',
            authorPhoto: ca.authorType === 'manual' ? (ca.authorPhoto || '') : '',
            roleInPost: 'co-author',
          });
        }
      });
    }
  } else if (Array.isArray(authors) && authors.length > 0) {
    list = authors.map((a: any, idx: number) => ({
      authorType: a.authorType || 'manual',
      memberId: a.authorType === 'team' ? toValidMemberId(a.memberId) : null,
      authorName: a.authorType === 'manual' ? (a.authorName || (idx === 0 ? 'TRS Author' : 'Co-Author')) : '',
      authorRole: a.authorType === 'manual' ? (a.authorRole || '') : '',
      authorPhoto: a.authorType === 'manual' ? (a.authorPhoto || '') : '',
      roleInPost: idx === 0 ? 'primary' : 'co-author',
    }));
  }

  return list;
}

// POST /api/blogs - Create new blog post
export const createBlog = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      title,
      description,
      content,
      featuredImage,
      category,
      status,
      authors,
      primaryAuthor,
      coAuthors,
      authorType,
      memberId,
      authorName,
      authorRole,
      authorPhoto,
    } = req.body;

    if (!title || !content) {
      res.status(400).json({ error: 'Title and Content are required' });
      return;
    }

    let processedAuthors = processAuthorsInput(authors, primaryAuthor, coAuthors);

    // Fallback if no authors array provided
    if (processedAuthors.length === 0) {
      processedAuthors = [{
        authorType: authorType || 'manual',
        memberId: authorType === 'team' ? toValidMemberId(memberId) : null,
        authorName: authorType === 'manual' ? (authorName || 'TRS Contributor') : '',
        authorRole: authorType === 'manual' ? (authorRole || '') : '',
        authorPhoto: authorType === 'manual' ? (authorPhoto || '') : '',
        roleInPost: 'primary',
      }];
    }

    const blogId = generateId('blog');
    const primary = processedAuthors[0];

    const newBlog = await Blog.create({
      blogId,
      title: title.trim(),
      description: description || '',
      content,
      featuredImage: featuredImage || '',
      category: category || 'General',
      status: status || 'Published',
      authors: processedAuthors,
      // Backward compatibility fields set to primary author
      authorType: primary.authorType,
      memberId: primary.memberId,
      authorName: primary.authorName,
      authorRole: primary.authorRole,
      authorPhoto: primary.authorPhoto,
    });

    const populated = await Blog.findById(newBlog._id)
      .populate('memberId', 'name role photo division dept team')
      .populate('authors.memberId', 'name role photo division dept team');

    res.status(201).json(populated);
  } catch (error) {
    console.error('createBlog error:', error);
    res.status(500).json({ error: 'Failed to create blog post', details: safeDevDetail(error) });
  }
};

// PUT /api/blogs/:id - Update blog post
export const updateBlog = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      content,
      featuredImage,
      category,
      status,
      authors,
      primaryAuthor,
      coAuthors,
      authorType,
      memberId,
      authorName,
      authorRole,
      authorPhoto,
    } = req.body;

    const query = mongoose.Types.ObjectId.isValid(id as string)
      ? { $or: [{ blogId: id as string }, { _id: id as string }] }
      : { blogId: id as string };

    let processedAuthors: any[] | undefined = undefined;
    if (primaryAuthor || (Array.isArray(authors) && authors.length > 0)) {
      processedAuthors = processAuthorsInput(authors, primaryAuthor, coAuthors);
    } else if (Array.isArray(coAuthors)) {
      const existing = await Blog.findOne(query).lean();
      if (existing) {
        const existingPrimary = existing.authors?.[0] || {
          authorType: existing.authorType || 'manual',
          memberId: existing.memberId,
          authorName: existing.authorName,
          authorRole: existing.authorRole,
          authorPhoto: existing.authorPhoto,
        };
        processedAuthors = processAuthorsInput(undefined, existingPrimary, coAuthors);
      }
    }

    const primary = processedAuthors?.[0];

    if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
      res.status(400).json({ error: 'Title cannot be empty' });
      return;
    }
    if (content !== undefined && (typeof content !== 'string' || !content.trim())) {
      res.status(400).json({ error: 'Content cannot be empty' });
      return;
    }

    const updated = await Blog.findOneAndUpdate(
      query,
      {
        ...(typeof title === 'string' && { title: title.trim() }),
        ...(description !== undefined && { description }),
        ...(typeof content === 'string' && { content }),
        ...(featuredImage !== undefined && { featuredImage }),
        ...(category && { category }),
        ...(status && { status }),
        ...(processedAuthors && { authors: processedAuthors }),
        ...(primary && {
          authorType: primary.authorType,
          memberId: primary.memberId,
          authorName: primary.authorName,
          authorRole: primary.authorRole,
          authorPhoto: primary.authorPhoto,
        }),
        ...(!primary && authorType && {
          authorType,
          memberId: authorType === 'team' ? toValidMemberId(memberId) : null,
          authorName: authorType === 'manual' ? (authorName || '') : '',
          authorRole: authorType === 'manual' ? (authorRole || '') : '',
          authorPhoto: authorType === 'manual' ? (authorPhoto || '') : '',
        }),
      },
      { returnDocument: 'after' }
    )
      .populate('memberId', 'name role photo division dept team')
      .populate('authors.memberId', 'name role photo division dept team');

    if (!updated) {
      res.status(404).json({ error: 'Blog post not found' });
      return;
    }

    res.json(updated);
  } catch (error) {
    console.error('updateBlog error:', error);
    res.status(500).json({ error: 'Failed to update blog post', details: safeDevDetail(error) });
  }
};

// DELETE /api/blogs/:id - Delete blog post
export const deleteBlog = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const query = mongoose.Types.ObjectId.isValid(id as string)
      ? { $or: [{ blogId: id as string }, { _id: id as string }] }
      : { blogId: id as string };

    const deleted = await Blog.findOneAndDelete(query);
    if (!deleted) {
      res.status(404).json({ error: 'Blog post not found' });
      return;
    }

    res.json({ message: 'Blog post deleted successfully', id });
  } catch (error) {
    console.error('deleteBlog error:', error);
    res.status(500).json({ error: 'Failed to delete blog post', details: safeDevDetail(error) });
  }
};

