const css = `
.bm-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Header & Control Bar */
.bm-header-title {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.05em;
}

.bm-action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  background: rgba(2, 5, 20, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.15);
  border-radius: 14px;
  padding: 1rem 1.25rem;
}

.bm-btn {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 8px 18px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.22s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.bm-btn-cyan {
  background: var(--accent);
  color: #010208;
  border-color: var(--accent);
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.35);
}
.bm-btn-cyan:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.6);
}

.bm-btn-ghost {
  background: rgba(0, 212, 255, 0.08);
  color: var(--accent);
  border-color: rgba(0, 212, 255, 0.25);
}
.bm-btn-ghost:hover {
  background: rgba(0, 212, 255, 0.2);
  border-color: var(--accent);
}

.bm-btn-danger {
  background: rgba(255, 80, 80, 0.15);
  color: #ff6060;
  border-color: rgba(255, 80, 80, 0.35);
}
.bm-btn-danger:hover {
  background: #ff5050;
  color: #ffffff;
}

/* Status Badges */
.bm-status-badge {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 3px 10px;
  border-radius: 20px;
  text-transform: uppercase;
  display: inline-block;
}
.bm-status-badge.published {
  color: #00ffa0;
  background: rgba(0, 255, 160, 0.12);
  border: 1px solid rgba(0, 255, 160, 0.3);
}
.bm-status-badge.draft {
  color: #ffd200;
  background: rgba(255, 210, 0, 0.12);
  border: 1px solid rgba(255, 210, 0, 0.3);
}

/* Dashboard Table */
.bm-table-wrap {
  background: rgba(3, 8, 28, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.18);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.bm-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.bm-table th, .bm-table td {
  padding: 1rem 1.25rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.08);
}

.bm-table th {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: var(--accent);
  text-transform: uppercase;
  background: rgba(2, 6, 22, 0.6);
}

.bm-blog-thumb {
  width: 56px;
  height: 40px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid rgba(0, 212, 255, 0.2);
}

.bm-author-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
.bm-author-img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgba(0, 212, 255, 0.3);
}
.bm-author-initial {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(0, 212, 255, 0.15);
  border: 1px solid rgba(0, 212, 255, 0.3);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.85rem;
}

.bm-authors-stack {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.bm-coauthor-card {
  background: rgba(0, 212, 255, 0.03);
  border: 1px solid rgba(0, 212, 255, 0.18);
  border-radius: 10px;
  padding: 0.85rem;
  margin-bottom: 0.75rem;
  position: relative;
}

/* Rich Text Toolbar */
.bm-rt-toolbar {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  background: rgba(1, 4, 15, 0.9);
  border: 1px solid rgba(0, 212, 255, 0.25);
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  padding: 6px;
}

.bm-rt-btn {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-dim);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 4px 10px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.bm-rt-btn:hover {
  color: #ffffff;
  background: rgba(0, 212, 255, 0.2);
  border-color: var(--accent);
}

.bm-textarea-rt {
  border-radius: 0 0 8px 8px !important;
  min-height: 220px;
  font-family: monospace, var(--font-body) !important;
}

/* Drag & Drop Featured Image Zone */
.bm-img-dropzone {
  border: 2px dashed rgba(0, 212, 255, 0.35);
  background: rgba(0, 212, 255, 0.03);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.25s ease;
}
.bm-img-dropzone:hover {
  border-color: var(--accent);
  background: rgba(0, 212, 255, 0.08);
}

/* Modal Popup */
.bm-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.88);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.bm-modal-box {
  background: rgba(3, 8, 28, 0.96);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 16px;
  padding: 1.75rem;
  width: 100%;
  max-width: 720px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.95);
}

.bm-input-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 1rem;
}

.bm-input-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.bm-input {
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: #ffffff;
  background: rgba(1, 4, 15, 0.8);
  border: 1px solid rgba(0, 212, 255, 0.25);
  padding: 8px 12px;
  border-radius: 8px;
  outline: none;
}
.bm-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
}

.bm-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 10005;
  background: var(--accent);
  color: #010208;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 800;
  padding: 10px 20px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}
`;

import { useEffect, useState, useRef } from 'react';
import Loader from '../../components/Loader';
import { fetchTeam } from '../../services/website/websiteService';
import {
  fetchBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from '../../services/blogService';
import type { TeamMember } from '../../types';
import type { BlogItem, BlogAuthor } from '../../types/blog';

interface FormAuthorItem {
  authorType: 'team' | 'manual';
  memberId: string;
  authorName: string;
  authorRole: string;
  authorPhoto: string;
}

export default function BlogManagement() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters & Search
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  // Modals & Toast State
  const [showEditorModal, setShowEditorModal] = useState<boolean>(false);
  const [editingBlog, setEditingBlog] = useState<BlogItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Form State
  const [formTitle, setFormTitle] = useState<string>('');
  const [formDesc, setFormDesc] = useState<string>('');
  const [formContent, setFormContent] = useState<string>('');
  const [formImage, setFormImage] = useState<string>('');
  const [formCategory, setFormCategory] = useState<string>('Robotics & AI');
  const [formStatus, setFormStatus] = useState<'Published' | 'Draft'>('Published');

  // Multi Co-Authors Form List
  const [formAuthors, setFormAuthors] = useState<FormAuthorItem[]>([
    { authorType: 'team', memberId: '', authorName: '', authorRole: '', authorPhoto: '' },
  ]);

  const contentTextAreaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [blogData, teamData] = await Promise.all([
        fetchBlogs({ admin: true }).catch(() => []),
        fetchTeam().then(d => d as TeamMember[]).catch(() => []),
      ]);
      setBlogs(blogData);
      setMembers(teamData);
      if (teamData[0]?._id && formAuthors[0] && !formAuthors[0].memberId) {
        setFormAuthors([
          { authorType: 'team', memberId: teamData[0]._id, authorName: '', authorRole: '', authorPhoto: '' },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const openCreateModal = () => {
    setEditingBlog(null);
    setFormTitle('');
    setFormDesc('');
    setFormContent('');
    setFormImage('');
    setFormCategory('Robotics & AI');
    setFormStatus('Published');
    setFormAuthors([
      { authorType: 'team', memberId: members[0]?._id || '', authorName: '', authorRole: '', authorPhoto: '' },
    ]);
    setShowEditorModal(true);
  };

  const openEditModal = (blog: BlogItem) => {
    setEditingBlog(blog);
    setFormTitle(blog.title);
    setFormDesc(blog.description || '');
    setFormContent(blog.content);
    setFormImage(blog.featuredImage || '');
    setFormCategory(blog.category || 'General');
    setFormStatus(blog.status);

    // Map authors list
    if (blog.authors && blog.authors.length > 0) {
      const mapped = blog.authors.map(a => ({
        authorType: a.authorType || 'manual',
        memberId: typeof a.memberId === 'object' ? (a.memberId as any)._id : a.memberId || '',
        authorName: a.authorName || '',
        authorRole: a.authorRole || '',
        authorPhoto: a.authorPhoto || '',
      }));
      setFormAuthors(mapped);
    } else {
      // Fallback from legacy fields
      const mId = typeof blog.memberId === 'object' ? (blog.memberId as any)._id : blog.memberId || '';
      setFormAuthors([
        {
          authorType: blog.authorType || 'manual',
          memberId: mId || members[0]?._id || '',
          authorName: blog.authorName || '',
          authorRole: blog.authorRole || '',
          authorPhoto: blog.authorPhoto || '',
        },
      ]);
    }

    setShowEditorModal(true);
  };

  const addCoAuthor = () => {
    setFormAuthors(prev => [
      ...prev,
      { authorType: 'team', memberId: members[0]?._id || '', authorName: '', authorRole: '', authorPhoto: '' },
    ]);
  };

  const removeAuthor = (index: number) => {
    if (formAuthors.length <= 1) return;
    setFormAuthors(prev => prev.filter((_, i) => i !== index));
  };

  const updateAuthorField = (index: number, field: keyof FormAuthorItem, val: string) => {
    setFormAuthors(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: val };
      return copy;
    });
  };

  // Image File Compression Canvas
  const handleImageFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX = 1400;
        let w = img.width;
        let h = img.height;
        if (w > h && w > MAX) {
          h = Math.round((h * MAX) / w);
          w = MAX;
        } else if (h > MAX) {
          w = Math.round((w * MAX) / h);
          h = MAX;
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h);
          setFormImage(canvas.toDataURL('image/jpeg', 0.78));
        } else {
          setFormImage(e.target?.result as string);
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Rich Text Insertion Helper
  const insertRichText = (tagBefore: string, tagAfter: string = '') => {
    const textarea = contentTextAreaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selText = formContent.substring(start, end) || 'text';
    const newText = formContent.substring(0, start) + tagBefore + selText + tagAfter + formContent.substring(end);
    setFormContent(newText);
  };

  const handleSaveBlog = async (statusOverride?: 'Published' | 'Draft') => {
    if (!formTitle.trim() || !formContent.trim()) {
      triggerToast('⚠️ Title and Content are required!');
      return;
    }

    const payload = {
      title: formTitle.trim(),
      description: formDesc.trim(),
      content: formContent,
      featuredImage: formImage,
      category: formCategory,
      status: statusOverride || formStatus,
      authors: formAuthors.map(a => ({
        authorType: a.authorType,
        memberId: a.authorType === 'team' ? a.memberId : null,
        authorName: a.authorType === 'manual' ? a.authorName : '',
        authorRole: a.authorType === 'manual' ? a.authorRole : '',
        authorPhoto: a.authorType === 'manual' ? a.authorPhoto : '',
      })),
      // Legacy fields set to primary author
      authorType: formAuthors[0]?.authorType || 'manual',
      memberId: formAuthors[0]?.authorType === 'team' ? formAuthors[0].memberId : null,
      authorName: formAuthors[0]?.authorType === 'manual' ? formAuthors[0].authorName : '',
      authorRole: formAuthors[0]?.authorType === 'manual' ? formAuthors[0].authorRole : '',
      authorPhoto: formAuthors[0]?.authorType === 'manual' ? formAuthors[0].authorPhoto : '',
    };

    try {
      if (editingBlog) {
        await updateBlog(editingBlog.blogId || (editingBlog as any)._id, payload);
        triggerToast('✏️ Blog post updated successfully!');
      } else {
        await createBlog(payload);
        triggerToast('🎉 Blog post published successfully!');
      }
      setShowEditorModal(false);
      loadData();
    } catch {
      triggerToast('❌ Failed to save blog post');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBlog(id);
      triggerToast('🗑️ Blog post deleted!');
      setConfirmDeleteId(null);
      loadData();
    } catch {
      triggerToast('❌ Failed to delete blog post');
    }
  };

  // Filter & Sort Roster
  const filteredBlogs = blogs
    .filter(b => {
      if (statusFilter !== 'All' && b.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && b.category !== categoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        let authorStr = b.authorName || '';
        if (b.authors && b.authors.length > 0) {
          authorStr = b.authors.map(a => {
            if (a.authorType === 'team' && a.memberId && typeof a.memberId === 'object') {
              return (a.memberId as TeamMember).name || '';
            }
            return a.authorName || '';
          }).join(' ');
        }
        return (
          b.title?.toLowerCase().includes(q) ||
          b.category?.toLowerCase().includes(q) ||
          authorStr.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => {
      const timeA = new Date(a.createdAt || 0).getTime();
      const timeB = new Date(b.createdAt || 0).getTime();
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });

  const getAuthorsDisplay = (b: BlogItem) => {
    let authorList: BlogAuthor[] = [];
    if (b.authors && b.authors.length > 0) {
      authorList = b.authors;
    } else {
      authorList = [{
        authorType: b.authorType || 'manual',
        memberId: b.memberId,
        authorName: b.authorName,
        authorRole: b.authorRole,
        authorPhoto: b.authorPhoto,
      }];
    }

    return (
      <div className="bm-authors-stack">
        {authorList.map((a, idx) => {
          let name = 'TRS Author';
          let role = 'Contributor';
          let photo = '';

          if (a.authorType === 'team' && a.memberId && typeof a.memberId === 'object') {
            const m = a.memberId as TeamMember;
            name = m.name || name;
            role = m.role || m.division || role;
            photo = m.photo || '';
          } else {
            name = a.authorName || name;
            role = a.authorRole || role;
            photo = a.authorPhoto || '';
          }

          const initial = name[0]?.toUpperCase() ?? 'T';

          return (
            <div key={idx} className="bm-author-cell">
              {photo ? (
                <img src={photo} alt={name} className="bm-author-img" />
              ) : (
                <div className="bm-author-initial">{initial}</div>
              )}
              <div>
                <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.84rem' }}>{name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--accent)' }}>{role}</div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bm-container">
      <style>{css}</style>

      {/* Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="bm-header-title">Blog Management</h1>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: 2 }}>
            PUBLIC TRANSMISSION LOG & EDITORIAL SYSTEM
          </div>
        </div>

        <button className="bm-btn bm-btn-cyan" onClick={openCreateModal}>
          ✍️ Create New Blog
        </button>
      </div>

      {/* Filter & Search Control Bar */}
      <div className="bm-action-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bm-input"
            style={{ width: '130px' }}
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>

          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="bm-input"
            style={{ width: '160px' }}
          >
            <option value="All">All Categories</option>
            <option value="Robotics & AI">Robotics & AI</option>
            <option value="Competitions">Competitions</option>
            <option value="Build Logs">Build Logs</option>
            <option value="Tutorials">Tutorials</option>
            <option value="General">General</option>
          </select>

          <input
            type="text"
            placeholder="🔍 Search title/category/author..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="bm-input"
            style={{ width: '220px' }}
          />
        </div>

        <select
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value as 'newest' | 'oldest')}
          className="bm-input"
          style={{ width: '140px' }}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {loading && <Loader fullScreen={false} />}

      {/* Blogs Roster Table */}
      {!loading && (
        <div className="bm-table-wrap">
          <table className="bm-table">
            <thead>
              <tr>
                <th>Cover</th>
                <th>Blog Details</th>
                <th>Category</th>
                <th>Author(s) & Co-Authors</th>
                <th>Status</th>
                <th>Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-dim)' }}>
                    📝 No blog posts found. Click "Create New Blog" to write a dispatch!
                  </td>
                </tr>
              ) : (
                filteredBlogs.map(b => (
                  <tr key={b.blogId || b._id}>
                    <td>
                      {b.featuredImage ? (
                        <img src={b.featuredImage} alt="" className="bm-blog-thumb" />
                      ) : (
                        <div className="bm-blog-thumb" style={{ background: '#020512', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>📝</div>
                      )}
                    </td>
                    <td>
                      <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.95rem' }}>{b.title}</div>
                      {b.description && (
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', maxWidth: '320px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {b.description}
                        </div>
                      )}
                    </td>
                    <td>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent)' }}>
                        {b.category || 'General'}
                      </span>
                    </td>
                    <td>{getAuthorsDisplay(b)}</td>
                    <td>
                      <span className={`bm-status-badge ${b.status.toLowerCase()}`}>
                        {b.status}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                      {new Date(b.createdAt).toLocaleDateString('en-GB')}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '6px' }}>
                        <a
                          href={`/blog/${b.blogId || b._id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bm-btn gm-btn-ghost"
                          style={{ padding: '4px 10px', fontSize: '0.7rem' }}
                        >
                          👁️ View
                        </a>
                        <button
                          className="bm-btn gm-btn-ghost"
                          style={{ padding: '4px 10px', fontSize: '0.7rem' }}
                          onClick={() => openEditModal(b)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="bm-btn gm-btn-danger"
                          style={{ padding: '4px 10px', fontSize: '0.7rem' }}
                          onClick={() => setConfirmDeleteId(b.blogId || (b as any)._id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Modal Editor Panel */}
      {showEditorModal && (
        <div className="bm-modal-overlay" onClick={() => setShowEditorModal(false)}>
          <div className="bm-modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', marginBottom: '1.2rem' }}>
              {editingBlog ? '✏️ Edit Blog Post' : '✍️ Create New Blog Post'}
            </h3>

            {/* Featured Image Drag & Drop */}
            <div className="bm-input-group">
              <label className="bm-input-label">Featured Image</label>
              {formImage ? (
                <div style={{ position: 'relative' }}>
                  <img src={formImage} alt="" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '10px', border: '1px solid var(--accent)' }} />
                  <div style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: '6px' }}>
                    <button
                      className="bm-btn gm-btn-ghost"
                      style={{ padding: '4px 10px', fontSize: '0.7rem', background: 'rgba(0,0,0,0.8)' }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      🔄 Replace
                    </button>
                    <button
                      className="bm-btn gm-btn-danger"
                      style={{ padding: '4px 10px', fontSize: '0.7rem' }}
                      onClick={() => setFormImage('')}
                    >
                      ❌ Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bm-img-dropzone" onClick={() => fileInputRef.current?.click()}>
                  <div style={{ fontSize: '2rem', color: 'var(--accent)' }}>🖼️</div>
                  <div style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '0.9rem', fontWeight: 700 }}>
                    Drag & Drop Featured Image or Click to Browse
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: 2 }}>
                    JPG, PNG, WEBP allowed (Auto-compressed)
                  </div>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/jpg"
                style={{ display: 'none' }}
                onChange={e => e.target.files?.[0] && handleImageFile(e.target.files[0])}
              />
            </div>

            {/* Blog Title & Category */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
              <div className="bm-input-group">
                <label className="bm-input-label">Blog Title *</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="e.g. Building Next-Gen Autonomous Rovers"
                  className="bm-input"
                />
              </div>

              <div className="bm-input-group">
                <label className="bm-input-label">Category</label>
                <select
                  value={formCategory}
                  onChange={e => setFormCategory(e.target.value)}
                  className="bm-input"
                >
                  <option value="Robotics & AI">Robotics & AI</option>
                  <option value="Competitions">Competitions</option>
                  <option value="Build Logs">Build Logs</option>
                  <option value="Tutorials">Tutorials</option>
                  <option value="General">General</option>
                </select>
              </div>
            </div>

            {/* Short Description */}
            <div className="bm-input-group">
              <label className="bm-input-label">Short Description / Excerpt</label>
              <textarea
                value={formDesc}
                onChange={e => setFormDesc(e.target.value)}
                placeholder="Brief summary displayed on blog roster cards..."
                className="bm-input"
                rows={2}
              />
            </div>

            {/* Multi Co-Authors Management Section */}
            <div className="bm-input-group">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label className="bm-input-label">Authors & Co-Authors System</label>
                <button type="button" className="bm-btn gm-btn-ghost" style={{ padding: '4px 10px', fontSize: '0.7rem' }} onClick={addCoAuthor}>
                  + Add Co-Author
                </button>
              </div>

              {formAuthors.map((auth, idx) => (
                <div key={idx} className="bm-coauthor-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 800, color: 'var(--accent)' }}>
                      {idx === 0 ? '👑 Primary Author' : `🤝 Co-Author #${idx + 1}`}
                    </span>
                    {formAuthors.length > 1 && (
                      <button
                        type="button"
                        className="bm-btn bm-btn-danger"
                        style={{ padding: '2px 8px', fontSize: '0.65rem' }}
                        onClick={() => removeAuthor(idx)}
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                      <input
                        type="radio"
                        name={`authorType_${idx}`}
                        value="team"
                        checked={auth.authorType === 'team'}
                        onChange={() => updateAuthorField(idx, 'authorType', 'team')}
                      />
                      Select Team Member
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                      <input
                        type="radio"
                        name={`authorType_${idx}`}
                        value="manual"
                        checked={auth.authorType === 'manual'}
                        onChange={() => updateAuthorField(idx, 'authorType', 'manual')}
                      />
                      Manual Author
                    </label>
                  </div>

                  {auth.authorType === 'team' ? (
                    <div>
                      <select
                        value={auth.memberId}
                        onChange={e => updateAuthorField(idx, 'memberId', e.target.value)}
                        className="bm-input"
                        style={{ width: '100%' }}
                      >
                        {members.map(m => (
                          <option key={m._id} value={m._id}>
                            {m.name} ({m.role || m.division || 'Member'})
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                      <input
                        type="text"
                        value={auth.authorName}
                        onChange={e => updateAuthorField(idx, 'authorName', e.target.value)}
                        placeholder="Author Full Name"
                        className="bm-input"
                      />
                      <input
                        type="text"
                        value={auth.authorRole}
                        onChange={e => updateAuthorField(idx, 'authorRole', e.target.value)}
                        placeholder="Author Designation/Role"
                        className="bm-input"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Rich Text Editor & Formatting Toolbar */}
            <div className="bm-input-group">
              <label className="bm-input-label">Blog Content (Markdown & Rich Format) *</label>

              {/* Rich Text Formatting Bar */}
              <div className="bm-rt-toolbar">
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('# ')} title="Heading 1">H1</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('## ')} title="Heading 2">H2</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('### ')} title="Heading 3">H3</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('**', '**')} title="Bold"><b>B</b></button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('*', '*')} title="Italic"><i>I</i></button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('<u>', '</u>')} title="Underline"><u>U</u></button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('- ')} title="Bullet List">• List</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('1. ')} title="Numbered List">1. List</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('> ')} title="Quote">“ Quote</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('```\n', '\n```')} title="Code Block">{"</>"}</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('[link text](', ')')} title="Link">🔗 Link</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('![alt text](', ')')} title="Image">🖼️ Image</button>
                <button type="button" className="bm-rt-btn" onClick={() => insertRichText('\n| Header 1 | Header 2 |\n| --- | --- |\n| Cell 1 | Cell 2 |\n')} title="Table">📊 Table</button>
              </div>

              <textarea
                ref={contentTextAreaRef}
                value={formContent}
                onChange={e => setFormContent(e.target.value)}
                placeholder="Write your blog post content here in markdown..."
                className="bm-input bm-textarea-rt"
                rows={10}
              />
            </div>

            {/* Modal Footer Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  type="button"
                  className={`bm-btn ${formStatus === 'Published' ? 'bm-btn-cyan' : 'bm-btn-ghost'}`}
                  onClick={() => setFormStatus('Published')}
                >
                  Published
                </button>
                <button
                  type="button"
                  className={`bm-btn ${formStatus === 'Draft' ? 'bm-btn-cyan' : 'bm-btn-ghost'}`}
                  onClick={() => setFormStatus('Draft')}
                >
                  Draft
                </button>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="bm-btn gm-btn-ghost" onClick={() => setShowEditorModal(false)}>
                  Cancel
                </button>
                <button type="button" className="bm-btn gm-btn-ghost" onClick={() => handleSaveBlog('Draft')}>
                  Save Draft
                </button>
                <button type="button" className="bm-btn bm-btn-cyan" onClick={() => handleSaveBlog('Published')}>
                  Publish Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog before Delete */}
      {confirmDeleteId && (
        <div className="bm-modal-overlay" onClick={() => setConfirmDeleteId(null)}>
          <div className="bm-modal-box" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ff6060', marginBottom: '0.5rem' }}>
              ⚠️ Confirm Delete Blog
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>
              Are you sure you want to permanently delete this blog post? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button className="bm-btn gm-btn-ghost" onClick={() => setConfirmDeleteId(null)}>
                Cancel
              </button>
              <button className="bm-btn bm-btn-danger" onClick={() => handleDelete(confirmDeleteId)}>
                Delete Blog
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && <div className="bm-toast">{toastMsg}</div>}
    </div>
  );
}
