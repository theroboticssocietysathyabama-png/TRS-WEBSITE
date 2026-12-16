import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Blog from '../models/Blog';
import Member from '../models/Member';
import { AuthRequest } from '../utils/tokenPayload';
import { safeDevDetail } from '../utils/envConfig';
import { isPrivilegedAdminRole } from '../middleware/requireAuth';
import { isSafeImageOrDataUrl } from '../utils/fileSignatures';

const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

const extractValidMemberId = (id: unknown): { present: boolean; valid: boolean; memberId: string | null } => {
  if (id === undefined || id === null || id === '') {
    return { present: false, valid: false, memberId: null };
  }
  if (id instanceof mongoose.Types.ObjectId) {
    return { present: true, valid: true, memberId: id.toString() };
  }
  if (typeof id === 'string') {
    const trimmed = id.trim();
    if (!trimmed) return { present: false, valid: false, memberId: null };
    return mongoose.Types.ObjectId.isValid(trimmed)
      ? { present: true, valid: true, memberId: trimmed }
      : { present: true, valid: false, memberId: null };
  }
  if (typeof id === 'object' && !Array.isArray(id) && '_id' in id) {
    return extractValidMemberId((id as { _id?: unknown })._id);
  }
  return { present: true, valid: false, memberId: null };
};

interface NormalizedBlogAuthor {
  authorType: 'team' | 'manual';
  memberId: string | null;
  authorName: string;
  authorRole: string;
  authorPhoto: string;
  roleInPost: 'primary' | 'co-author';
}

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

function normalizeAuthorEntry(
  raw: unknown,
  roleInPost: 'primary' | 'co-author',
  fallbackManualName: string,
  allowBlankManualCoAuthor = false
): { status?: number; error?: string; author?: NormalizedBlogAuthor | null } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { status: 400, error: `Invalid ${roleInPost} author entry: expected an object` };
  }
  const obj = raw as Record<string, unknown>;
  if (obj.authorType !== undefined && obj.authorType !== 'team' && obj.authorType !== 'manual') {
    return { status: 400, error: `Invalid authorType for ${roleInPost} author: must be 'team' or 'manual'` };
  }

  const aType: 'team' | 'manual' = obj.authorType === 'team' ? 'team' : 'manual';
  if (aType === 'team') {
    const memberCheck = extractValidMemberId(obj.memberId);
    if (!memberCheck.present || !memberCheck.valid || !memberCheck.memberId) {
      return { status: 400, error: `A valid team memberId is required for ${roleInPost} team author` };
    }
    return {
      author: {
        authorType: 'team',
        memberId: memberCheck.memberId,
        authorName: '',
        authorRole: '',
        authorPhoto: '',
        roleInPost,
      },
    };
  }

  if (obj.authorName !== undefined && typeof obj.authorName !== 'string') {
    return { status: 400, error: `authorName must be a string for ${roleInPost} manual author` };
  }
  if (obj.authorRole !== undefined && typeof obj.authorRole !== 'string') {
    return { status: 400, error: `authorRole must be a string for ${roleInPost} manual author` };
  }
  const cleanName = safeStr(obj.authorName).trim();
  const cleanRole = safeStr(obj.authorRole).trim();
  const cleanPhoto = safeStr(obj.authorPhoto).trim();
  if (obj.authorPhoto !== undefined && typeof obj.authorPhoto !== 'string') {
    return { status: 400, error: `authorPhoto must be a string for ${roleInPost} manual author` };
  }
  if (!isSafeImageRef(cleanPhoto)) {
    return { status: 400, error: `Invalid authorPhoto URL for ${roleInPost} manual author` };
  }

  if (allowBlankManualCoAuthor && !cleanName && !cleanRole && !cleanPhoto) {
    return { author: null };
  }

  return {
    author: {
      authorType: 'manual',
      memberId: null,
      authorName: cleanName || fallbackManualName,
      authorRole: cleanRole,
      authorPhoto: cleanPhoto,
      roleInPost,
    },
  };
}

async function verifyTeamMemberIds(memberIds: string[]): Promise<{ status: number; error: string } | null> {
  const uniqueIds = Array.from(new Set(memberIds.filter(Boolean)));
  if (uniqueIds.length === 0) return null;

  if (mongoose.connection.readyState !== 1) {
    return { status: 503, error: 'Database unavailable to validate team author members' };
  }

  const foundMembers = await Member.find({ _id: { $in: uniqueIds }, isActive: true })
    .select('_id')
    .lean();
  const foundSet = new Set((foundMembers || []).map((m) => String(m._id)));
  for (const id of uniqueIds) {
    if (!foundSet.has(id)) {
      return { status: 400, error: `Referenced team author member does not exist or is inactive: ${id}` };
    }
  }
  return null;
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
    if (authors !== undefined && !Array.isArray(authors)) {
      res.status(400).json({ error: 'authors must be an array' });
      return;
    }
    if (coAuthors !== undefined && !Array.isArray(coAuthors)) {
      res.status(400).json({ error: 'coAuthors must be an array' });
      return;
    }
    if (primaryAuthor !== undefined && (!primaryAuthor || typeof primaryAuthor !== 'object' || Array.isArray(primaryAuthor))) {
      res.status(400).json({ error: 'primaryAuthor must be an object' });
      return;
    }
    if (authorType !== undefined && authorType !== 'team' && authorType !== 'manual') {
      res.status(400).json({ error: 'authorType must be either team or manual' });
      return;
    }

    const processedAuthors: NormalizedBlogAuthor[] = [];

    if (primaryAuthor !== undefined) {
      const pRes = normalizeAuthorEntry(primaryAuthor, 'primary', 'TRS Author');
      if (pRes.error || !pRes.author) {
        res.status(pRes.status || 400).json({ error: pRes.error || 'Invalid primaryAuthor' });
        return;
      }
      processedAuthors.push(pRes.author);

      if (Array.isArray(coAuthors)) {
        for (const ca of coAuthors) {
          const cRes = normalizeAuthorEntry(ca, 'co-author', 'Co-Author', true);
          if (cRes.error) {
            res.status(cRes.status || 400).json({ error: cRes.error });
            return;
          }
          if (cRes.author) processedAuthors.push(cRes.author);
        }
      }
    } else if (Array.isArray(authors)) {
      if (authors.length === 0) {
        res.status(400).json({ error: 'Authors array cannot be empty' });
        return;
      }
      for (let i = 0; i < authors.length; i++) {
        const roleInPost: 'primary' | 'co-author' = i === 0 ? 'primary' : 'co-author';
        const fallbackName = i === 0 ? 'TRS Author' : 'Co-Author';
        const aRes = normalizeAuthorEntry(authors[i], roleInPost, fallbackName);
        if (aRes.error || !aRes.author) {
          res.status(aRes.status || 400).json({ error: aRes.error || 'Invalid author entry' });
          return;
        }
        processedAuthors.push(aRes.author);
      }
    } else {
      const legacyPrimaryRes = normalizeAuthorEntry(
        {
          authorType: authorType || 'manual',
          memberId,
          authorName,
          authorRole,
          authorPhoto,
        },
        'primary',
        'TRS Contributor'
      );
      if (legacyPrimaryRes.error || !legacyPrimaryRes.author) {
        res.status(legacyPrimaryRes.status || 400).json({ error: legacyPrimaryRes.error || 'Invalid author details' });
        return;
      }
      processedAuthors.push(legacyPrimaryRes.author);

      if (Array.isArray(coAuthors)) {
        for (const ca of coAuthors) {
          const cRes = normalizeAuthorEntry(ca, 'co-author', 'Co-Author', true);
          if (cRes.error) {
            res.status(cRes.status || 400).json({ error: cRes.error });
            return;
          }
          if (cRes.author) processedAuthors.push(cRes.author);
        }
      }
    }

    const memberErr = await verifyTeamMemberIds(
      processedAuthors.filter((a) => a.authorType === 'team').map((a) => a.memberId || '')
    );
    if (memberErr) {
      res.status(memberErr.status).json({ error: memberErr.error });
      return;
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
      authors: processedAuthors.map((a) => ({
        authorType: a.authorType,
        ...(a.memberId ? { memberId: a.memberId } : {}),
        authorName: a.authorName,
        authorRole: a.authorRole,
        authorPhoto: a.authorPhoto,
        roleInPost: a.roleInPost,
      })),
      // Backward compatibility fields set to primary author
      authorType: primary.authorType,
      ...(primary.memberId ? { memberId: primary.memberId } : {}),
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
    if (authors !== undefined && !Array.isArray(authors)) {
      res.status(400).json({ error: 'authors must be an array' });
      return;
    }
    if (coAuthors !== undefined && !Array.isArray(coAuthors)) {
      res.status(400).json({ error: 'coAuthors must be an array' });
      return;
    }
    if (primaryAuthor !== undefined && (!primaryAuthor || typeof primaryAuthor !== 'object' || Array.isArray(primaryAuthor))) {
      res.status(400).json({ error: 'primaryAuthor must be an object' });
      return;
    }
    if (authorType !== undefined && authorType !== 'team' && authorType !== 'manual') {
      res.status(400).json({ error: 'authorType must be either team or manual' });
      return;
    }

    const query = mongoose.Types.ObjectId.isValid(id as string)
      ? { $or: [{ blogId: id as string }, { _id: id as string }] }
      : { blogId: id as string };

    let processedAuthors: NormalizedBlogAuthor[] | undefined = undefined;
    let legacyFlatAuthor: NormalizedBlogAuthor | undefined = undefined;
    const teamIdsToVerify: string[] = [];

    if (primaryAuthor !== undefined) {
      const pRes = normalizeAuthorEntry(primaryAuthor, 'primary', 'TRS Author');
      if (pRes.error || !pRes.author) {
        res.status(pRes.status || 400).json({ error: pRes.error || 'Invalid primaryAuthor' });
        return;
      }
      processedAuthors = [pRes.author];
      if (pRes.author.authorType === 'team' && pRes.author.memberId) {
        teamIdsToVerify.push(pRes.author.memberId);
      }

      if (Array.isArray(coAuthors)) {
        for (const ca of coAuthors) {
          const cRes = normalizeAuthorEntry(ca, 'co-author', 'Co-Author', true);
          if (cRes.error) {
            res.status(cRes.status || 400).json({ error: cRes.error });
            return;
          }
          if (cRes.author) {
            processedAuthors.push(cRes.author);
            if (cRes.author.authorType === 'team' && cRes.author.memberId) {
              teamIdsToVerify.push(cRes.author.memberId);
            }
          }
        }
      }
    } else if (Array.isArray(authors)) {
      if (authors.length === 0) {
        res.status(400).json({ error: 'Authors array cannot be empty' });
        return;
      }
      processedAuthors = [];
      for (let i = 0; i < authors.length; i++) {
        const roleInPost: 'primary' | 'co-author' = i === 0 ? 'primary' : 'co-author';
        const fallbackName = i === 0 ? 'TRS Author' : 'Co-Author';
        const aRes = normalizeAuthorEntry(authors[i], roleInPost, fallbackName);
        if (aRes.error || !aRes.author) {
          res.status(aRes.status || 400).json({ error: aRes.error || 'Invalid author entry' });
          return;
        }
        processedAuthors.push(aRes.author);
        if (aRes.author.authorType === 'team' && aRes.author.memberId) {
          teamIdsToVerify.push(aRes.author.memberId);
        }
      }
    } else if (Array.isArray(coAuthors)) {
      const normalizedCoAuthors: NormalizedBlogAuthor[] = [];
      for (const ca of coAuthors) {
        const cRes = normalizeAuthorEntry(ca, 'co-author', 'Co-Author', true);
        if (cRes.error) {
          res.status(cRes.status || 400).json({ error: cRes.error });
          return;
        }
        if (cRes.author) {
          normalizedCoAuthors.push(cRes.author);
          if (cRes.author.authorType === 'team' && cRes.author.memberId) {
            teamIdsToVerify.push(cRes.author.memberId);
          }
        }
      }

      const existing = await Blog.findOne(query).lean();
      if (!existing) {
        res.status(404).json({ error: 'Blog post not found' });
        return;
      }

      const existingPrimarySource = existing.authors?.[0] || {
        authorType: existing.authorType || 'manual',
        memberId: existing.memberId,
        authorName: existing.authorName,
        authorRole: existing.authorRole,
        authorPhoto: existing.authorPhoto,
      };
      const pRes = normalizeAuthorEntry(existingPrimarySource, 'primary', 'TRS Author');
      if (pRes.error || !pRes.author) {
        res.status(400).json({ error: pRes.error || 'Existing primary author is invalid; please specify a primaryAuthor' });
        return;
      }
      processedAuthors = [pRes.author, ...normalizedCoAuthors];
    } else if (authorType !== undefined) {
      const flatRes = normalizeAuthorEntry(
        { authorType, memberId, authorName, authorRole, authorPhoto },
        'primary',
        ''
      );
      if (flatRes.error || !flatRes.author) {
        res.status(flatRes.status || 400).json({ error: flatRes.error || 'Invalid author details' });
        return;
      }
      legacyFlatAuthor = flatRes.author;
      if (legacyFlatAuthor.authorType === 'team' && legacyFlatAuthor.memberId) {
        teamIdsToVerify.push(legacyFlatAuthor.memberId);
      }
    }

    const memberErr = await verifyTeamMemberIds(teamIdsToVerify);
    if (memberErr) {
      res.status(memberErr.status).json({ error: memberErr.error });
      return;
    }

    const primary = processedAuthors?.[0];
    const updateDoc: Record<string, unknown> = {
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
      ...(legacyFlatAuthor && {
        authorType: legacyFlatAuthor.authorType,
        memberId: legacyFlatAuthor.memberId,
        authorName: legacyFlatAuthor.authorName,
        authorRole: legacyFlatAuthor.authorRole,
        authorPhoto: legacyFlatAuthor.authorPhoto,
      }),
    };

    const updated = await Blog.findOneAndUpdate(
      query,
      updateDoc,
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

