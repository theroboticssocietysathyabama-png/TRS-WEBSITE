import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Blog from '../models/Blog';
import { AuthRequest } from '../utils/tokenPayload';
import { safeDevDetail } from '../utils/envConfig';
import { isPrivilegedAdminRole } from '../middleware/requireAuth';
import { isSafeImageOrDataUrl } from '../utils/fileSignatures';

const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

const toValidMemberId = (id: unknown): string | null => {
  if (!id) return null;
  if (id instanceof mongoose.Types.ObjectId) return id.toString();
  if (typeof id === 'string' && mongoose.Types.ObjectId.isValid(id)) return id;
  if (typeof id === 'object' && '_id' in id) {
    return toValidMemberId((id as { _id?: unknown })._id);
  }
  return null;
};

const safeStr = (val: unknown, fallback = ''): string =>
  typeof val === 'string' ? val : fallback;

const isSafeImageRef = (val: unknown): boolean => {
  if (val === undefined || val === null || val === '') return true;
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return true;
  // Blog cover may be a JSON metadata string { src, fit, position, alt }
  if (trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed) as { src?: unknown };
      if (parsed && typeof parsed === 'object' && 'src' in parsed) {
        return isSafeImageOrDataUrl(parsed.src);
      }
    } catch {
      return false;
    }
  }
  return isSafeImageOrDataUrl(trimmed);
};

// GET /api/blogs - Fetch all blogs (published for public, all for authenticated admin if requested)
export const getBlogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    res.vary('Cookie');
    res.vary('Authorization');
    const { admin, category, status } = req.query;
    const filter: any = {};

    const isAdmin = isPrivilegedAdminRole(req.user?.role);
    if (isAdmin || admin === 'true') {
      res.setHeader('Cache-Control', 'no-store');
    }
    if (admin === 'true' && !isAdmin) {
      res.status(401).json({ error: 'Admin authentication required to view draft blogs' });
      return;
    }

    const isAdminRequest = admin === 'true' && isAdmin;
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
    res.vary('Cookie');
    res.vary('Authorization');
    if (isPrivilegedAdminRole(req.user?.role)) {
      res.setHeader('Cache-Control', 'no-store');
    }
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

    if (blog && blog.status !== 'Published') {
      res.setHeader('Cache-Control', 'no-store');
    }

    if (!blog || (blog.status !== 'Published' && !isPrivilegedAdminRole(req.user?.role))) {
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

  if (primaryAuthor && typeof primaryAuthor === 'object' && !Array.isArray(primaryAuthor)) {
    const pType = primaryAuthor.authorType === 'team' ? 'team' : 'manual';
    const pPhoto = safeStr(primaryAuthor.authorPhoto);
    list.push({
      authorType: pType,
      memberId: pType === 'team' ? toValidMemberId(primaryAuthor.memberId) : null,
      authorName: pType === 'manual' ? (safeStr(primaryAuthor.authorName).trim() || 'TRS Author') : '',
      authorRole: pType === 'manual' ? safeStr(primaryAuthor.authorRole).trim() : '',
      authorPhoto: pType === 'manual' && isSafeImageRef(pPhoto) ? pPhoto : '',
      roleInPost: 'primary',
    });
    if (Array.isArray(coAuthors)) {
      coAuthors.forEach(ca => {
        if (ca && typeof ca === 'object' && !Array.isArray(ca) && (ca.memberId || (typeof ca.authorName === 'string' && ca.authorName.trim()))) {
          const cType = ca.authorType === 'team' ? 'team' : 'manual';
          const cPhoto = safeStr(ca.authorPhoto);
          list.push({
            authorType: cType,
            memberId: cType === 'team' ? toValidMemberId(ca.memberId) : null,
            authorName: cType === 'manual' ? (safeStr(ca.authorName).trim() || 'Co-Author') : '',
            authorRole: cType === 'manual' ? safeStr(ca.authorRole).trim() : '',
            authorPhoto: cType === 'manual' && isSafeImageRef(cPhoto) ? cPhoto : '',
            roleInPost: 'co-author',
          });
        }
      });
    }
  } else if (Array.isArray(authors) && authors.length > 0) {
    list = authors
      .filter((a: any) => a && typeof a === 'object' && !Array.isArray(a))
      .map((a: any, idx: number) => {
        const aType = a.authorType === 'team' ? 'team' : 'manual';
        const aPhoto = safeStr(a.authorPhoto);
        return {
          authorType: aType,
          memberId: aType === 'team' ? toValidMemberId(a.memberId) : null,
          authorName: aType === 'manual' ? (safeStr(a.authorName).trim() || (idx === 0 ? 'TRS Author' : 'Co-Author')) : '',
          authorRole: aType === 'manual' ? safeStr(a.authorRole).trim() : '',
          authorPhoto: aType === 'manual' && isSafeImageRef(aPhoto) ? aPhoto : '',
          roleInPost: idx === 0 ? 'primary' : 'co-author',
        };
      });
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

    if (typeof title !== 'string' || !title.trim() || typeof content !== 'string' || !content.trim()) {
      res.status(400).json({ error: 'Title and Content are required' });
      return;
    }

    if (status !== undefined && status !== 'Published' && status !== 'Draft') {
      res.status(400).json({ error: 'Status must be either Published or Draft' });
      return;
    }
    if (description !== undefined && typeof description !== 'string') {
      res.status(400).json({ error: 'Description must be a string' });
      return;
    }
    if (category !== undefined && typeof category !== 'string') {
      res.status(400).json({ error: 'Category must be a string' });
      return;
    }
    if (!isSafeImageRef(featuredImage)) {
      res.status(400).json({ error: 'Invalid featuredImage URL' });
      return;
    }

    let processedAuthors = processAuthorsInput(authors, primaryAuthor, coAuthors);

    // Fallback if no authors array provided
    if (processedAuthors.length === 0) {
      const resolvedType = authorType === 'team' ? 'team' : 'manual';
      const safePhoto = safeStr(authorPhoto);
      processedAuthors = [{
        authorType: resolvedType,
        memberId: resolvedType === 'team' ? toValidMemberId(memberId) : null,
        authorName: resolvedType === 'manual' ? (safeStr(authorName).trim() || 'TRS Contributor') : '',
        authorRole: resolvedType === 'manual' ? safeStr(authorRole).trim() : '',
        authorPhoto: resolvedType === 'manual' && isSafeImageRef(safePhoto) ? safePhoto : '',
        roleInPost: 'primary',
      }];
    }

    const blogId = generateId('blog');
    const primary = processedAuthors[0];

    const newBlog = await Blog.create({
      blogId,
      title: title.trim(),
      description: safeStr(description),
      content,
      featuredImage: safeStr(featuredImage),
      category: safeStr(category).trim() || 'General',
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
    if (status !== undefined && status !== 'Published' && status !== 'Draft') {
      res.status(400).json({ error: 'Status must be either Published or Draft' });
      return;
    }
    if (description !== undefined && typeof description !== 'string') {
      res.status(400).json({ error: 'Description must be a string' });
      return;
    }
    if (category !== undefined && typeof category !== 'string') {
      res.status(400).json({ error: 'Category must be a string' });
      return;
    }
    if (featuredImage !== undefined && !isSafeImageRef(featuredImage)) {
      res.status(400).json({ error: 'Invalid featuredImage URL' });
      return;
    }
    if (authorType !== undefined && authorType !== 'team' && authorType !== 'manual') {
      res.status(400).json({ error: 'authorType must be either team or manual' });
      return;
    }

    const safeLegacyPhoto = safeStr(authorPhoto);
    const updated = await Blog.findOneAndUpdate(
      query,
      {
        ...(typeof title === 'string' && { title: title.trim() }),
        ...(typeof description === 'string' && { description }),
        ...(typeof content === 'string' && { content }),
        ...(typeof featuredImage === 'string' && { featuredImage }),
        ...(typeof category === 'string' && category.trim() && { category: category.trim() }),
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
          authorName: authorType === 'manual' ? safeStr(authorName).trim() : '',
          authorRole: authorType === 'manual' ? safeStr(authorRole).trim() : '',
          authorPhoto: authorType === 'manual' && isSafeImageRef(safeLegacyPhoto) ? safeLegacyPhoto : '',
        }),
      },
      { returnDocument: 'after', runValidators: true }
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

