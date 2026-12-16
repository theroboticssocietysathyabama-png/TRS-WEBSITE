import { useEffect, useState, useRef, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import Loader from '../../components/Loader';
import {
  IconPlus,
  IconEdit,
  IconTrash,
  IconEye,
  IconImage,
  IconSearch,
  IconFile,
  IconUsers,
  IconAward,
  IconSave,
  IconSend,
  IconAlertTriangle,
  IconClose,
} from '../../components/admin/AdminIcons';
import { fetchTeam } from '../../services/website/websiteService';
import {
  fetchBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from '../../services/blogService';
import BlogCoverManager from '../../components/admin/BlogCoverManager';
import { parseBlogCover } from '../../utils/blogCover';
import { resolveMediaUrl } from '../../services/mediaUrl';
import type { TeamMember } from '../../types';
import type { BlogItem, BlogAuthor, BlogPayload } from '../../types/blog';

const css = `
.bm {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* ── Header ── */
.bm-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.25rem;
}
.bm-title {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 900;
  color: #fff;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.25);
}
.bm-sub {
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--text-dim);
  margin-top: 0.3rem;
}

/* ── Buttons ── */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.7rem 1.4rem;
  background: var(--accent);
  border: none;
  border-radius: 10px;
  color: #010208;
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(0, 212, 255, 0.2);
}
.btn-primary:hover:not(:disabled) {
  background: #fff;
  box-shadow: 0 6px 18px rgba(255, 255, 255, 0.3);
}
.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.65rem 1.2rem;
  background: transparent;
  border: 1px solid rgba(232, 240, 255, 0.15);
  border-radius: 10px;
  color: var(--text-dim);
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-secondary:hover {
  background: rgba(232, 240, 255, 0.05);
  border-color: rgba(232, 240, 255, 0.3);
  color: #fff;
}

.btn-edit {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0.45rem 0.85rem;
  background: transparent;
  border: 1px solid rgba(0, 212, 255, 0.25);
  border-radius: 8px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-edit:hover {
  background: rgba(0, 212, 255, 0.1);
  border-color: var(--accent);
  color: #fff;
}

.btn-danger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0.45rem 0.85rem;
  background: transparent;
  border: 1px solid rgba(255, 80, 80, 0.25);
  border-radius: 8px;
  color: #ff5050;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-danger:hover {
  background: rgba(255, 80, 80, 0.1);
  border-color: #ff5050;
  box-shadow: 0 0 10px rgba(255, 80, 80, 0.15);
}

/* ── Stats Summary Grid ── */
.bm-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.25rem;
}
.bm-stat-card {
  background: rgba(3, 8, 28, 0.65);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 212, 255, 0.15);
  border-radius: 14px;
  padding: 1.25rem 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
  position: relative;
  overflow: hidden;
}
.bm-stat-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.4), transparent);
}
.bm-stat-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
.bm-stat-val {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 900;
  color: #fff;
  line-height: 1;
}

/* ── Filter / Control Bar ── */
.bm-controls-card {
  background: rgba(3, 8, 28, 0.65);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 212, 255, 0.16);
  border-radius: 14px;
  padding: 1.2rem 1.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}
.bm-filter-left {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.85rem;
  flex: 1;
}

.bm-search-wrap {
  position: relative;
  min-width: 220px;
  flex: 1;
  max-width: 320px;
}
.bm-search-wrap svg {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 15px;
  height: 15px;
  color: rgba(0, 212, 255, 0.45);
  pointer-events: none;
}
.bm-input {
  background: rgba(1, 2, 8, 0.65);
  border: 1px solid rgba(0, 212, 255, 0.18);
  border-radius: 10px;
  padding: 0.65rem 0.95rem;
  color: #fff;
  font-family: var(--font-body);
  font-size: 0.9rem;
  outline: none;
  transition: all 0.25s ease;
  width: 100%;
}
.bm-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.12), 0 0 12px rgba(0, 212, 255, 0.15);
}
.bm-input option {
  background: #03081c;
  color: #fff;
}
.bm-search-input {
  padding-left: 2.25rem;
}

.bm-select {
  background: rgba(1, 2, 8, 0.65);
  border: 1px solid rgba(0, 212, 255, 0.18);
  border-radius: 10px;
  padding: 0.65rem 0.85rem;
  color: #fff;
  font-family: var(--font-body);
  font-size: 0.88rem;
  outline: none;
  cursor: pointer;
  transition: all 0.25s ease;
  min-width: 140px;
}
.bm-select:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.12);
}
.bm-select option {
  background: #03081c;
  color: #fff;
}

/* ── Blog Grid ── */
.bm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 1.5rem;
}
.bm-card {
  background: rgba(3, 8, 28, 0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 212, 255, 0.16);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
}
.bm-card:hover {
  border-color: rgba(0, 212, 255, 0.38);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.55), 0 0 20px rgba(0, 212, 255, 0.12);
  transform: translateY(-4px);
}
.bm-card-cover {
  width: 100%;
  height: 160px;
  object-fit: cover;
  background: rgba(2, 6, 22, 0.9);
  border-bottom: 1px solid rgba(0, 212, 255, 0.12);
}
.bm-card-cover-fallback {
  width: 100%;
  height: 160px;
  background: linear-gradient(135deg, rgba(2, 6, 22, 0.95), rgba(0, 212, 255, 0.08));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  font-size: 2.2rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.12);
}

.bm-card-body {
  padding: 1.35rem 1.4rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.9rem;
}
.bm-card-meta-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.bm-badge {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 3px 10px;
  border-radius: 20px;
  text-transform: uppercase;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.bm-badge-category {
  background: rgba(0, 212, 255, 0.1);
  color: var(--accent);
  border: 1px solid rgba(0, 212, 255, 0.25);
}
.bm-badge-published {
  background: rgba(0, 255, 160, 0.1);
  color: #00ffa0;
  border: 1px solid rgba(0, 255, 160, 0.3);
}
.bm-badge-draft {
  background: rgba(255, 210, 0, 0.1);
  color: #ffd200;
  border: 1px solid rgba(255, 210, 0, 0.3);
}

.bm-card-title {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.35;
  margin: 0;
  letter-spacing: 0.01em;
}
.bm-card-excerpt {
  font-size: 0.86rem;
  color: rgba(232, 240, 255, 0.65);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0;
}

.bm-card-authors {
  background: rgba(2, 6, 22, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.1);
  border-radius: 10px;
  padding: 0.75rem 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bm-author-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.bm-avatar-sm {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--accent);
  background: #010208;
  flex-shrink: 0;
}
.bm-avatar-fallback {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(0, 212, 255, 0.15);
  border: 1px solid var(--accent);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.75rem;
  flex-shrink: 0;
}

.bm-card-footer {
  padding-top: 0.9rem;
  border-top: 1px solid rgba(0, 212, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: auto;
}
.bm-date-text {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-dim);
}

/* ── Modal Dialogs ── */
.bm-modal-bg {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(1, 2, 8, 0.82);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  animation: bm-fade 0.22s ease-out;
}
@keyframes bm-fade { from { opacity: 0; } to { opacity: 1; } }

.bm-modal {
  background: rgba(3, 8, 28, 0.98);
  border: 1px solid rgba(0, 212, 255, 0.25);
  border-radius: 18px;
  width: 100%;
  max-width: 960px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 2rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85), 0 0 30px rgba(0, 212, 255, 0.15);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.bm-modal::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 16px; height: 16px;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.bm-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.15);
}
.bm-modal-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 800;
  color: #fff;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin: 0;
}
.bm-modal-close {
  background: none;
  border: none;
  color: var(--text-dim);
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
  transition: all 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bm-modal-close:hover {
  color: #ff5050;
  background: rgba(255, 80, 80, 0.08);
}

/* ── Editor Sections ── */
.bm-section {
  background: rgba(1, 4, 16, 0.65);
  border: 1px solid rgba(0, 212, 255, 0.15);
  border-radius: 12px;
  padding: 1.3rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.bm-section-heading {
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 800;
  color: var(--accent);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 8px;
}

.bm-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.bm-field-full {
  grid-column: 1 / -1;
}
.bm-form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.bm-form-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(232, 240, 255, 0.6);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.bm-field-error {
  border-color: #ff5050 !important;
  box-shadow: 0 0 10px rgba(255, 80, 80, 0.25) !important;
}
.bm-error-msg {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: #ff5050;
}

/* ── Author Cards inside Modal ── */
.bm-author-box {
  background: rgba(2, 6, 24, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.25);
  border-radius: 10px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.bm-coauthor-box {
  background: rgba(2, 6, 24, 0.45);
  border: 1px solid rgba(232, 240, 255, 0.12);
  border-radius: 10px;
  padding: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* ── Markdown Editor Workspace ── */
.bm-editor-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
.bm-mode-pills {
  display: flex;
  gap: 4px;
  background: rgba(0, 0, 0, 0.6);
  padding: 3px;
  border-radius: 8px;
  border: 1px solid rgba(0, 212, 255, 0.2);
}
.bm-mode-pill {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-dim);
  background: transparent;
  border: none;
  padding: 5px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.bm-mode-pill.active {
  background: rgba(0, 212, 255, 0.2);
  color: #ffffff;
}

.bm-rt-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  background: rgba(1, 4, 15, 0.9);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  padding: 6px 8px;
}
.bm-rt-btn {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-dim);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.bm-rt-btn:hover {
  color: #fff;
  background: rgba(0, 212, 255, 0.25);
  border-color: var(--accent);
}

.bm-editor-textarea {
  border-radius: 0 0 8px 8px !important;
  min-height: 260px;
  font-family: monospace, var(--font-body) !important;
  font-size: 0.92rem !important;
  line-height: 1.6 !important;
}

.bm-preview-box {
  background: rgba(2, 6, 22, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 8px;
  padding: 1.25rem;
  max-height: 380px;
  overflow-y: auto;
  font-size: 0.92rem;
  color: rgba(232, 240, 255, 0.85);
  line-height: 1.8;
}
.bm-preview-box h1, .bm-preview-box h2, .bm-preview-box h3 {
  color: #ffffff;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}
.bm-preview-box code {
  background: rgba(0, 212, 255, 0.1);
  color: var(--accent);
  padding: 2px 5px;
  border-radius: 4px;
  font-family: monospace;
}
.bm-preview-box blockquote {
  border-left: 3px solid var(--accent);
  padding-left: 10px;
  color: rgba(232, 240, 255, 0.7);
  font-style: italic;
}

/* ── Modal Footer ── */
.bm-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(0, 212, 255, 0.15);
}

/* Empty State */
.bm-empty {
  padding: 4.5rem 2rem;
  text-align: center;
  background: rgba(3, 8, 28, 0.45);
  border: 1px dashed rgba(0, 212, 255, 0.25);
  border-radius: 16px;
}
.bm-empty-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 1.25rem;
  color: rgba(0, 212, 255, 0.35);
}

.bm-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 10005;
  background: var(--accent);
  color: #010208;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 800;
  padding: 10px 20px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
  animation: bm-fade 0.2s ease;
}

@media (max-width: 768px) {
  .bm-form-grid { grid-template-columns: 1fr; }
  .bm-controls-card { flex-direction: column; align-items: stretch; }
  .bm-filter-left { flex-direction: column; align-items: stretch; }
  .bm-search-wrap { max-width: 100%; }
}
`;

interface FormAuthorItem {
  authorType: 'team' | 'manual';
  memberId: string;
  authorName: string;
  authorRole: string;
  authorPhoto: string;
}

const DEFAULT_CATEGORIES = [
  'Robotics & AI',
  'Competitions',
  'Build Logs',
  'Tutorials',
  'Research & Papers',
  'Hardware & Electronics',
  'Software & Autonomous Systems',
  'General',
];

export default function BlogManagement() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters & Search
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [authorFilter, setAuthorFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  // Modals & Toast State
  const [showEditorModal, setShowEditorModal] = useState<boolean>(false);
  const [previewModalBlog, setPreviewModalBlog] = useState<BlogItem | null>(null);
  const [standaloneCoverBlog, setStandaloneCoverBlog] = useState<BlogItem | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showUnsavedGuard, setShowUnsavedGuard] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Editor View Mode
  const [editorMode, setEditorMode] = useState<'write' | 'split' | 'preview'>('write');

  // Form State
  const [formTitle, setFormTitle] = useState<string>('');
  const [formDesc, setFormDesc] = useState<string>('');
  const [formContent, setFormContent] = useState<string>('');
  const [formImage, setFormImage] = useState<string>('');
  const [formCategory, setFormCategory] = useState<string>('Robotics & AI');
  const [formStatus, setFormStatus] = useState<'Published' | 'Draft'>('Published');

  // Primary Author + Co-Authors
  const [primaryAuthor, setPrimaryAuthor] = useState<FormAuthorItem>({
    authorType: 'team',
    memberId: '',
    authorName: '',
    authorRole: '',
    authorPhoto: '',
  });
  const [coAuthors, setCoAuthors] = useState<FormAuthorItem[]>([]);

  // Validation Errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isDirty, setIsDirty] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);

  const contentTextAreaRef = useRef<HTMLTextAreaElement>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [blogData, teamData] = await Promise.all([
        fetchBlogs({ admin: true }).catch(() => []),
        fetchTeam().then(d => d as TeamMember[]).catch(() => []),
      ]);
      setBlogs(blogData);
      setMembers(teamData);
      if (teamData[0]?._id && !primaryAuthor.memberId) {
        setPrimaryAuthor({
          authorType: 'team',
          memberId: teamData[0]._id,
          authorName: '',
          authorRole: '',
          authorPhoto: '',
        });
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

  // Open Create Modal
  const openCreateModal = () => {
    setEditingBlog(null);
    setFormTitle('');
    setFormDesc('');
    setFormContent('');
    setFormImage('');
    setFormCategory('Robotics & AI');
    setFormStatus('Published');
    setPrimaryAuthor({
      authorType: 'team',
      memberId: members[0]?._id || '',
      authorName: '',
      authorRole: '',
      authorPhoto: '',
    });
    setCoAuthors([]);
    setErrors({});
    setIsDirty(false);
    setEditorMode('write');
    setShowEditorModal(true);
  };

  // Open Edit Modal
  const openEditModal = (blog: BlogItem) => {
    setEditingBlog(blog);
    setFormTitle(blog.title || '');
    setFormDesc(blog.description || '');
    setFormContent(blog.content || '');
    setFormImage(blog.featuredImage || '');
    setFormCategory(blog.category || 'Robotics & AI');
    setFormStatus(blog.status || 'Published');

    const extractMemberId = (val: unknown): string => {
      if (!val) return '';
      if (typeof val === 'object' && '_id' in val) {
        return String((val as { _id?: unknown })._id || '');
      }
      return typeof val === 'string' ? val : '';
    };

    // Parse authors
    if (blog.authors && blog.authors.length > 0) {
      const first = blog.authors[0];
      setPrimaryAuthor({
        authorType: first.authorType || 'manual',
        memberId: extractMemberId(first.memberId),
        authorName: first.authorName || '',
        authorRole: first.authorRole || '',
        authorPhoto: first.authorPhoto || '',
      });

      const rest = blog.authors.slice(1).map(a => ({
        authorType: a.authorType || 'manual',
        memberId: extractMemberId(a.memberId),
        authorName: a.authorName || '',
        authorRole: a.authorRole || '',
        authorPhoto: a.authorPhoto || '',
      }));
      setCoAuthors(rest);
    } else {
      const mId = extractMemberId(blog.memberId);
      setPrimaryAuthor({
        authorType: blog.authorType || 'manual',
        memberId: mId || members[0]?._id || '',
        authorName: blog.authorName || '',
        authorRole: blog.authorRole || '',
        authorPhoto: blog.authorPhoto || '',
      });
      setCoAuthors([]);
    }

    setErrors({});
    setIsDirty(false);
    setEditorMode('write');
    setShowEditorModal(true);
  };

  const requestCloseEditor = () => {
    if (isDirty) {
      setShowUnsavedGuard(true);
    } else {
      setShowEditorModal(false);
    }
  };

  const addCoAuthor = () => {
    setIsDirty(true);
    setCoAuthors(prev => [
      ...prev,
      { authorType: 'team', memberId: members[0]?._id || '', authorName: '', authorRole: '', authorPhoto: '' },
    ]);
  };

  const removeCoAuthor = (idx: number) => {
    setIsDirty(true);
    setCoAuthors(prev => prev.filter((_, i) => i !== idx));
  };

  const updateCoAuthor = (idx: number, field: keyof FormAuthorItem, val: string) => {
    setIsDirty(true);
    setCoAuthors(prev => {
      const copy = [...prev];
      const next = { ...copy[idx], [field]: val };
      if (field === 'authorType' && val === 'team' && !next.memberId) {
        next.memberId = members[0]?._id || '';
      }
      copy[idx] = next;
      return copy;
    });
  };

  // Rich Text Insertion Helper
  const insertRichText = (tagBefore: string, tagAfter: string = '') => {
    setIsDirty(true);
    const textarea = contentTextAreaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selText = formContent.substring(start, end) || 'text';
    const newText = formContent.substring(0, start) + tagBefore + selText + tagAfter + formContent.substring(end);
    setFormContent(newText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + tagBefore.length, start + tagBefore.length + selText.length);
    }, 50);
  };

  // Save Blog
  const handleSaveBlog = async (statusOverride?: 'Published' | 'Draft') => {
    if (saving) return;
    const errs: Record<string, string> = {};
    if (!formTitle.trim()) errs.title = 'Title is required';
    if (!formContent.trim()) errs.content = 'Content is required';
    if (primaryAuthor.authorType === 'manual' && !primaryAuthor.authorName.trim()) {
      errs.primaryAuthor = 'Author Name is required for manual author';
    }
    if (primaryAuthor.authorType === 'team' && !primaryAuthor.memberId) {
      errs.primaryAuthor = 'Please select a team member or switch to Manual author';
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      triggerToast('Please fix the highlighted errors');
      return;
    }

    setSaving(true);

    const payload: BlogPayload = {
      title: formTitle.trim(),
      description: formDesc.trim(),
      content: formContent,
      featuredImage: formImage,
      category: formCategory,
      status: statusOverride || formStatus,
      primaryAuthor: {
        authorType: primaryAuthor.authorType,
        memberId: primaryAuthor.authorType === 'team' ? primaryAuthor.memberId : null,
        authorName: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorName : '',
        authorRole: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorRole : '',
        authorPhoto: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorPhoto : '',
        roleInPost: 'primary',
      },
      coAuthors: coAuthors.map(c => ({
        authorType: c.authorType,
        memberId: c.authorType === 'team' ? c.memberId : null,
        authorName: c.authorType === 'manual' ? c.authorName : '',
        authorRole: c.authorType === 'manual' ? c.authorRole : '',
        authorPhoto: c.authorType === 'manual' ? c.authorPhoto : '',
        roleInPost: 'co-author',
      })),
      authors: [
        {
          authorType: primaryAuthor.authorType,
          memberId: primaryAuthor.authorType === 'team' ? primaryAuthor.memberId : null,
          authorName: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorName : '',
          authorRole: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorRole : '',
          authorPhoto: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorPhoto : '',
          roleInPost: 'primary',
        },
        ...coAuthors.map(c => ({
          authorType: c.authorType,
          memberId: c.authorType === 'team' ? c.memberId : null,
          authorName: c.authorType === 'manual' ? c.authorName : '',
          authorRole: c.authorType === 'manual' ? c.authorRole : '',
          authorPhoto: c.authorType === 'manual' ? c.authorPhoto : '',
          roleInPost: 'co-author' as const,
        })),
      ],
      authorType: primaryAuthor.authorType,
      memberId: primaryAuthor.authorType === 'team' ? primaryAuthor.memberId : null,
      authorName: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorName : '',
      authorRole: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorRole : '',
      authorPhoto: primaryAuthor.authorType === 'manual' ? primaryAuthor.authorPhoto : '',
    };

    try {
      if (editingBlog) {
        await updateBlog(editingBlog.blogId || (editingBlog as any)._id, payload);
        triggerToast('Blog post updated successfully!');
      } else {
        await createBlog(payload);
        triggerToast('Blog post saved successfully!');
      }
      setIsDirty(false);
      setShowEditorModal(false);
      loadData();
    } catch (err: any) {
      const msg = err.response?.data?.message || err.response?.data?.error || err.message || 'Failed to save blog post. Please check required fields and try again.';
      triggerToast(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (deleting) return;
    setDeleting(true);
    try {
      await deleteBlog(id);
      triggerToast('Blog post deleted!');
      setConfirmDeleteId(null);
      loadData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to delete blog post';
      triggerToast(msg);
    } finally {
      setDeleting(false);
    }
  };

  const filteredBlogs = useMemo(() => {
    return blogs
      .filter(b => {
        if (statusFilter !== 'All' && b.status !== statusFilter) return false;
        if (categoryFilter !== 'All' && b.category !== categoryFilter) return false;

        if (authorFilter !== 'All') {
          const authIds = (b.authors || []).map(a => typeof a.memberId === 'object' ? (a.memberId as any)?._id : a.memberId);
          if (b.memberId) authIds.push(typeof b.memberId === 'object' ? (b.memberId as any)?._id : b.memberId);
          if (!authIds.includes(authorFilter)) return false;
        }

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
            b.description?.toLowerCase().includes(q) ||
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
  }, [blogs, statusFilter, categoryFilter, authorFilter, searchQuery, sortOrder]);

  const stats = useMemo(() => {
    const total = blogs.length;
    const published = blogs.filter(b => b.status === 'Published').length;
    const drafts = blogs.filter(b => b.status === 'Draft').length;
    return { total, published, drafts };
  }, [blogs]);

  const getPrimaryAuthorInfo = (b: BlogItem) => {
    let primary: BlogAuthor | undefined = b.authors?.[0];
    if (!primary) {
      primary = {
        authorType: b.authorType || 'manual',
        memberId: b.memberId,
        authorName: b.authorName,
        authorRole: b.authorRole,
        authorPhoto: b.authorPhoto,
      };
    }

    let pName = 'TRS Author';
    let pRole = 'Contributor';
    let pPhoto = '';

    if (primary?.authorType === 'team' && primary.memberId && typeof primary.memberId === 'object') {
      const m = primary.memberId as TeamMember;
      pName = m.name || pName;
      pRole = m.role || (m as any).division || (m as any).team || pRole;
      pPhoto = m.photo || '';
    } else if (primary) {
      pName = primary.authorName || pName;
      pRole = primary.authorRole || pRole;
      pPhoto = primary.authorPhoto || '';
    }

    const coCount = b.authors && b.authors.length > 1 ? b.authors.length - 1 : 0;
    return { pName, pRole, pPhoto, pInitial: pName[0]?.toUpperCase() ?? 'T', coCount };
  };

  return (
    <div className="bm">
      <style>{css}</style>

      {/* ── Header ── */}
      <div className="bm-header">
        <div>
          <div className="bm-title">Blog Management</div>
          <div className="bm-sub">
            {blogs.length} article{blogs.length !== 1 ? 's' : ''} in repository • {stats.published} published • {stats.drafts} drafts
          </div>
        </div>

        <button className="btn-primary" onClick={openCreateModal}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Create New Blog
        </button>
      </div>

      {/* ── Stats Summary Grid ── */}
      <div className="bm-stats-grid">
        <div className="bm-stat-card">
          <span className="bm-stat-label">Total Articles</span>
          <span className="bm-stat-val">{stats.total}</span>
        </div>
        <div className="bm-stat-card">
          <span className="bm-stat-label" style={{ color: '#00ffa0' }}>Published</span>
          <span className="bm-stat-val" style={{ color: '#00ffa0' }}>{stats.published}</span>
        </div>
        <div className="bm-stat-card">
          <span className="bm-stat-label" style={{ color: '#ffd200' }}>Drafts</span>
          <span className="bm-stat-val" style={{ color: '#ffd200' }}>{stats.drafts}</span>
        </div>
      </div>

      {/* ── Filter & Search Bar ── */}
      <div className="bm-controls-card">
        <div className="bm-filter-left">
          <div className="bm-search-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search title, excerpt, author..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bm-input bm-search-input"
            />
          </div>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bm-select"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>

          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="bm-select"
          >
            <option value="All">All Categories</option>
            {DEFAULT_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={authorFilter}
            onChange={e => setAuthorFilter(e.target.value)}
            className="bm-select"
          >
            <option value="All">All Authors</option>
            {members.map(m => (
              <option key={m._id} value={m._id}>
                {m.name} ({m.role || (m as any).division || (m as any).team || 'Member'})
              </option>
            ))}
          </select>
        </div>

        <select
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value as 'newest' | 'oldest')}
          className="bm-select"
          style={{ minWidth: 130 }}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {loading && <Loader fullScreen={false} />}

      {/* ── Blog Cards Grid ── */}
      {!loading && filteredBlogs.length === 0 && (
        <div className="bm-empty">
          <div className="bm-empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.05rem', margin: '0 0 0.4rem 0' }}>
            No Articles Found
          </h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.86rem', margin: 0 }}>
            {searchQuery || statusFilter !== 'All' || categoryFilter !== 'All' || authorFilter !== 'All'
              ? 'No blog posts match your search filters.'
              : 'Start by creating your first blog article!'}
          </p>
        </div>
      )}

      {!loading && filteredBlogs.length > 0 && (
        <div className="bm-grid">
          {filteredBlogs.map(b => {
            const { pName, pRole, pPhoto, pInitial, coCount } = getPrimaryAuthorInfo(b);
            const isPub = b.status === 'Published';

            return (
              <div key={b.blogId || b._id} className="bm-card">
                {(() => {
                  const cover = parseBlogCover(b.featuredImage, b.title);
                  return cover.src ? (
                    <img
                      src={resolveMediaUrl(cover.src)}
                      alt={cover.alt || b.title}
                      className="bm-card-cover"
                      style={{ objectFit: cover.fit, objectPosition: cover.position }}
                    />
                  ) : (
                    <div className="bm-card-cover-fallback">
                      <IconFile size={32} />
                    </div>
                  );
                })()}

                <div className="bm-card-body">
                  <div className="bm-card-meta-top">
                    <span className="bm-badge bm-badge-category">
                      {b.category || 'Robotics'}
                    </span>
                    <span className={`bm-badge ${isPub ? 'bm-badge-published' : 'bm-badge-draft'}`}>
                      {isPub ? '● Published' : '○ Draft'}
                    </span>
                  </div>

                  <h3 className="bm-card-title">{b.title}</h3>
                  {b.description && <p className="bm-card-excerpt">{b.description}</p>}

                  {/* Primary Author + Co-Authors */}
                  <div className="bm-card-authors">
                    <div className="bm-author-row">
                      {pPhoto ? (
                        <img src={resolveMediaUrl(pPhoto)} alt={pName} className="bm-avatar-sm" />
                      ) : (
                        <div className="bm-avatar-fallback">{pInitial}</div>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.82rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {pName}
                        </div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--accent)' }}>
                          Author {pRole ? `• ${pRole}` : ''}
                        </div>
                      </div>
                    </div>

                    {coCount > 0 && (
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'rgba(232, 240, 255, 0.75)', paddingLeft: 36, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <IconUsers size={12} /> +{coCount} Co-Author{coCount > 1 ? 's' : ''}
                      </div>
                    )}
                  </div>

                  <div className="bm-card-footer">
                    <span className="bm-date-text">
                      {new Date(b.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>

                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn-edit"
                        style={{ padding: '0.35rem 0.65rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        onClick={() => setPreviewModalBlog(b)}
                        title="Preview Article"
                      >
                        <IconEye size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn-edit"
                        style={{ padding: '0.35rem 0.65rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        onClick={() => setStandaloneCoverBlog(b)}
                        title="Manage Cover Image"
                      >
                        <IconImage size={14} /> Cover
                      </button>
                      <button
                        type="button"
                        className="btn-edit"
                        style={{ padding: '0.35rem 0.65rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        onClick={() => openEditModal(b)}
                        title="Edit Article"
                      >
                        <IconEdit size={14} /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn-danger"
                        style={{ padding: '0.35rem 0.65rem', display: 'inline-flex', alignItems: 'center' }}
                        onClick={() => setConfirmDeleteId(b.blogId || (b as any)._id)}
                        title="Delete Article"
                      >
                        <IconTrash size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Editor Modal (Create / Edit) ── */}
      {showEditorModal && (
        <div className="bm-modal-bg" onClick={requestCloseEditor}>
          <div className="bm-modal" onClick={e => e.stopPropagation()}>
            <div className="bm-modal-header">
              <h2 className="bm-modal-title">
                {editingBlog ? 'Edit Blog Article' : 'Create New Blog Article'}
              </h2>
              <button type="button" className="bm-modal-close" onClick={requestCloseEditor}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* 1. Basic Information Section */}
            <div className="bm-section">
              <div className="bm-section-heading">1. Article Details</div>

              <div className="bm-form-grid">
                <div className="bm-form-field bm-field-full">
                  <label className="bm-form-label">
                    <span>Article Title *</span>
                    {errors.title && <span className="bm-error-msg">{errors.title}</span>}
                  </label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={e => {
                      setFormTitle(e.target.value);
                      setIsDirty(true);
                      if (errors.title) setErrors(prev => ({ ...prev, title: '' }));
                    }}
                    placeholder="Enter an engaging article title..."
                    className={`bm-input ${errors.title ? 'bm-field-error' : ''}`}
                    style={{ fontSize: '1.05rem', fontWeight: 700 }}
                  />
                </div>

                <div className="bm-form-field bm-field-full">
                  <label className="bm-form-label">
                    <span>Short Excerpt / Summary</span>
                    <span>{formDesc.length}/280</span>
                  </label>
                  <textarea
                    value={formDesc}
                    onChange={e => {
                      setFormDesc(e.target.value);
                      setIsDirty(true);
                    }}
                    maxLength={280}
                    rows={2}
                    placeholder="Brief description displayed on cards and previews..."
                    className="bm-input"
                  />
                </div>

                <div className="bm-form-field">
                  <label className="bm-form-label">Category</label>
                  <select
                    value={formCategory}
                    onChange={e => {
                      setFormCategory(e.target.value);
                      setIsDirty(true);
                    }}
                    className="bm-input"
                  >
                    {DEFAULT_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="bm-form-field">
                  <label className="bm-form-label">Publication Status</label>
                  <select
                    value={formStatus}
                    onChange={e => {
                      setFormStatus(e.target.value as 'Published' | 'Draft');
                      setIsDirty(true);
                    }}
                    className="bm-input"
                  >
                    <option value="Published">Published (Public)</option>
                    <option value="Draft">Draft (Internal)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 2. Featured Cover Image Section */}
            <div className="bm-section">
              <div className="bm-section-heading">2. Featured Cover Image</div>
              <BlogCoverManager
                value={formImage}
                onChange={val => {
                  setFormImage(val);
                  setIsDirty(true);
                }}
                onSaveDirect={editingBlog ? async (val) => {
                  await updateBlog(editingBlog.blogId || (editingBlog as any)._id, { featuredImage: val });
                  setBlogs(prev =>
                    prev.map(b =>
                      (b.blogId === editingBlog.blogId || b._id === editingBlog._id)
                        ? { ...b, featuredImage: val }
                        : b
                    )
                  );
                } : undefined}
                title={formTitle}
              />
            </div>

            {/* 3. Authorship Section */}
            <div className="bm-section">
              <div className="bm-section-heading">3. Authorship & Collaborators</div>

              {/* Primary Author */}
              <div className="bm-author-box">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 800, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <IconAward size={14} /> PRIMARY AUTHOR (Required)
                  </span>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#fff', cursor: 'pointer', fontSize: '0.76rem' }}>
                      <input
                        type="radio"
                        name="primaryAuthorType"
                        checked={primaryAuthor.authorType === 'team'}
                        onChange={() => {
                          setPrimaryAuthor(prev => ({ ...prev, authorType: 'team', memberId: prev.memberId || members[0]?._id || '' }));
                          setIsDirty(true);
                        }}
                      />
                      TRS Member
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#fff', cursor: 'pointer', fontSize: '0.76rem' }}>
                      <input
                        type="radio"
                        name="primaryAuthorType"
                        checked={primaryAuthor.authorType === 'manual'}
                        onChange={() => {
                          setPrimaryAuthor(prev => ({ ...prev, authorType: 'manual' }));
                          setIsDirty(true);
                        }}
                      />
                      External / Manual
                    </label>
                  </div>
                </div>

                {primaryAuthor.authorType === 'team' ? (
                  <select
                    value={primaryAuthor.memberId}
                    onChange={e => {
                      setPrimaryAuthor(prev => ({ ...prev, memberId: e.target.value }));
                      setIsDirty(true);
                    }}
                    className="bm-input"
                  >
                    {members.map(m => (
                      <option key={m._id} value={m._id}>
                        {m.name} — {(m as any).division || (m as any).team || 'General'} ({m.dept || m.role || 'Member'})
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="bm-form-grid">
                    <input
                      type="text"
                      value={primaryAuthor.authorName}
                      onChange={e => {
                        setPrimaryAuthor(prev => ({ ...prev, authorName: e.target.value }));
                        setIsDirty(true);
                      }}
                      placeholder="Author Full Name *"
                      className={`bm-input ${errors.primaryAuthor ? 'bm-field-error' : ''}`}
                    />
                    <input
                      type="text"
                      value={primaryAuthor.authorRole}
                      onChange={e => {
                        setPrimaryAuthor(prev => ({ ...prev, authorRole: e.target.value }));
                        setIsDirty(true);
                      }}
                      placeholder="Designation (e.g. Lead Researcher)"
                      className="bm-input"
                    />
                  </div>
                )}
              </div>

              {/* Co-Authors List */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.4rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 800, color: 'rgba(232, 240, 255, 0.85)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <IconUsers size={14} /> CO-AUTHOR(S) (Optional)
                </span>
                <button type="button" className="btn-edit" onClick={addCoAuthor}>
                  + Add Co-Author
                </button>
              </div>

              {coAuthors.length === 0 ? (
                <div style={{ padding: '0.75rem', textAlign: 'center', background: 'rgba(0,0,0,0.25)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.1)', color: 'var(--text-dim)', fontSize: '0.78rem' }}>
                  No co-authors added yet. Click "+ Add Co-Author" to add collaborators.
                </div>
              ) : (
                coAuthors.map((co, idx) => (
                  <div key={idx} className="bm-coauthor-box">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)' }}>
                        Co-Author #{idx + 1}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#fff', cursor: 'pointer', fontSize: '0.72rem' }}>
                          <input
                            type="radio"
                            name={`coAuthorType_${idx}`}
                            checked={co.authorType === 'team'}
                            onChange={() => updateCoAuthor(idx, 'authorType', 'team')}
                          />
                          Member
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#fff', cursor: 'pointer', fontSize: '0.72rem' }}>
                          <input
                            type="radio"
                            name={`coAuthorType_${idx}`}
                            checked={co.authorType === 'manual'}
                            onChange={() => updateCoAuthor(idx, 'authorType', 'manual')}
                          />
                          Manual
                        </label>
                        <button
                          type="button"
                          className="btn-danger"
                          style={{ padding: '2px 8px', fontSize: '0.65rem' }}
                          onClick={() => removeCoAuthor(idx)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {co.authorType === 'team' ? (
                      <select
                        value={co.memberId}
                        onChange={e => updateCoAuthor(idx, 'memberId', e.target.value)}
                        className="bm-input"
                      >
                        {members.map(m => (
                          <option key={m._id} value={m._id}>
                            {m.name} — {(m as any).division || (m as any).team || 'General'} ({m.dept || m.role || 'Member'})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="bm-form-grid">
                        <input
                          type="text"
                          value={co.authorName}
                          onChange={e => updateCoAuthor(idx, 'authorName', e.target.value)}
                          placeholder="Co-Author Name"
                          className="bm-input"
                        />
                        <input
                          type="text"
                          value={co.authorRole}
                          onChange={e => updateCoAuthor(idx, 'authorRole', e.target.value)}
                          placeholder="Co-Author Role / Dept"
                          className="bm-input"
                        />
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* 4. Content & Markdown Editor */}
            <div className="bm-section">
              <div className="bm-editor-top">
                <div className="bm-section-heading">
                  <span>4. Content & Formatting *</span>
                  {errors.content && <span className="bm-error-msg">{errors.content}</span>}
                </div>

                <div className="bm-mode-pills">
                  <button
                    type="button"
                    className={`bm-mode-pill ${editorMode === 'write' ? 'active' : ''}`}
                    onClick={() => setEditorMode('write')}
                  >
                    Write
                  </button>
                  <button
                    type="button"
                    className={`bm-mode-pill ${editorMode === 'split' ? 'active' : ''}`}
                    onClick={() => setEditorMode('split')}
                  >
                    Split
                  </button>
                  <button
                    type="button"
                    className={`bm-mode-pill ${editorMode === 'preview' ? 'active' : ''}`}
                    onClick={() => setEditorMode('preview')}
                  >
                    Preview
                  </button>
                </div>
              </div>

              {editorMode !== 'preview' && (
                <div className="bm-rt-bar">
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('# ')} title="Heading 1">H1</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('## ')} title="Heading 2">H2</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('### ')} title="Heading 3">H3</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('**', '**')} title="Bold"><b>B</b></button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('*', '*')} title="Italic"><i>I</i></button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('<u>', '</u>')} title="Underline"><u>U</u></button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('~~', '~~')} title="Strikethrough"><s>S</s></button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('- ')} title="Bullet List">• List</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('1. ')} title="Numbered List">1. List</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('> ')} title="Quote">“ Quote</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('`', '`')} title="Inline Code">Code</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('```\n', '\n```')} title="Code Block">Block</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('[Link Text](', ')')} title="Link">Link</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('![Image Alt](', ')')} title="Image">Image</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('\n| Column 1 | Column 2 |\n| --- | --- |\n| Data 1 | Data 2 |\n')} title="Table">Table</button>
                  <button type="button" className="bm-rt-btn" onClick={() => insertRichText('\n---\n')} title="Divider">─ HR</button>
                </div>
              )}

              {editorMode === 'write' && (
                <textarea
                  ref={contentTextAreaRef}
                  value={formContent}
                  onChange={e => {
                    setFormContent(e.target.value);
                    setIsDirty(true);
                    if (errors.content) setErrors(prev => ({ ...prev, content: '' }));
                  }}
                  placeholder="Write your article content here in markdown..."
                  className={`bm-input bm-editor-textarea ${errors.content ? 'bm-field-error' : ''}`}
                  rows={14}
                />
              )}

              {editorMode === 'split' && (
                <div className="bm-form-grid">
                  <textarea
                    ref={contentTextAreaRef}
                    value={formContent}
                    onChange={e => {
                      setFormContent(e.target.value);
                      setIsDirty(true);
                      if (errors.content) setErrors(prev => ({ ...prev, content: '' }));
                    }}
                    placeholder="Write markdown..."
                    className={`bm-input bm-editor-textarea ${errors.content ? 'bm-field-error' : ''}`}
                    rows={14}
                  />
                  <div className="bm-preview-box">
                    {formContent ? (
                      <ReactMarkdown>{formContent}</ReactMarkdown>
                    ) : (
                      <div style={{ color: 'var(--text-dim)', fontStyle: 'italic' }}>Live preview renders here...</div>
                    )}
                  </div>
                </div>
              )}

              {editorMode === 'preview' && (
                <div className="bm-preview-box" style={{ maxHeight: '480px' }}>
                  {formContent ? (
                    <ReactMarkdown>{formContent}</ReactMarkdown>
                  ) : (
                    <div style={{ color: 'var(--text-dim)', fontStyle: 'italic' }}>Nothing to preview. Write something in the editor!</div>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-dim)' }}>
                <span>Words: {formContent.trim() ? formContent.trim().split(/\s+/).length : 0}</span>
                <span>Characters: {formContent.length}</span>
              </div>
            </div>

            {/* ── Modal Footer / Actions ── */}
            <div className="bm-modal-footer">
              <button type="button" className="btn-secondary" onClick={requestCloseEditor}>
                Discard / Cancel
              </button>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ color: '#ffd200', borderColor: 'rgba(255, 210, 0, 0.4)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  disabled={saving}
                  onClick={() => handleSaveBlog('Draft')}
                >
                  <IconSave size={14} /> {saving ? 'Saving...' : 'Save Draft'}
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  disabled={saving}
                  onClick={() => handleSaveBlog(editingBlog ? undefined : 'Published')}
                >
                  <IconSend size={14} /> {saving ? 'Saving...' : editingBlog ? 'Save Changes' : 'Publish Article'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Standalone Live Preview Modal ── */}
      {previewModalBlog && (
        <div className="bm-modal-bg" onClick={() => setPreviewModalBlog(null)}>
          <div className="bm-modal" style={{ maxWidth: 840 }} onClick={e => e.stopPropagation()}>
            <div className="bm-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className={`bm-badge ${(previewModalBlog.status || 'Published') === 'Published' ? 'bm-badge-published' : 'bm-badge-draft'}`}>
                  {previewModalBlog.status || 'Published'}
                </span>
                <span className="bm-badge bm-badge-category">
                  {previewModalBlog.category || 'General'}
                </span>
              </div>
              <button type="button" className="bm-modal-close" onClick={() => setPreviewModalBlog(null)}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {(() => {
              const cover = parseBlogCover(previewModalBlog.featuredImage, previewModalBlog.title);
              return cover.src ? (
                <img
                  src={resolveMediaUrl(cover.src)}
                  alt={cover.alt || previewModalBlog.title}
                  style={{
                    width: '100%',
                    maxHeight: '280px',
                    objectFit: cover.fit,
                    objectPosition: cover.position,
                    borderRadius: '12px',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                  }}
                />
              ) : null;
            })()}

            <h1 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.6rem', lineHeight: 1.25, margin: 0 }}>
              {previewModalBlog.title}
            </h1>

            {previewModalBlog.description && (
              <p style={{ fontSize: '0.98rem', color: 'rgba(232, 240, 255, 0.75)', fontStyle: 'italic', lineHeight: 1.7, margin: 0 }}>
                {previewModalBlog.description}
              </p>
            )}

            <div className="bm-preview-box" style={{ maxHeight: '400px' }}>
              <ReactMarkdown>{previewModalBlog.content}</ReactMarkdown>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                onClick={() => {
                  const b = previewModalBlog;
                  setPreviewModalBlog(null);
                  openEditModal(b);
                }}
              >
                <IconEdit size={14} /> Edit This Article
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Standalone Cover Management Modal ── */}
      {standaloneCoverBlog && (
        <div className="bm-modal-bg" onClick={() => setStandaloneCoverBlog(null)}>
          <div className="bm-modal" style={{ maxWidth: 680 }} onClick={e => e.stopPropagation()}>
            <div className="bm-modal-header">
              <h2 className="bm-modal-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IconImage size={18} /> Cover • {standaloneCoverBlog.title}
              </h2>
              <button
                type="button"
                className="bm-modal-close"
                onClick={() => setStandaloneCoverBlog(null)}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div style={{ padding: '0.75rem 0' }}>
              <BlogCoverManager
                value={standaloneCoverBlog.featuredImage}
                onChange={() => {}}
                onSaveDirect={async (newCover) => {
                  await updateBlog(standaloneCoverBlog.blogId || (standaloneCoverBlog as any)._id, {
                    featuredImage: newCover,
                  });
                  setBlogs(prev =>
                    prev.map(item =>
                      (item.blogId === standaloneCoverBlog.blogId || item._id === standaloneCoverBlog._id)
                        ? { ...item, featuredImage: newCover }
                        : item
                    )
                  );
                  setStandaloneCoverBlog(prev => prev ? { ...prev, featuredImage: newCover } : null);
                }}
                title={standaloneCoverBlog.title}
              />
            </div>
            <div className="bm-modal-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setStandaloneCoverBlog(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Unsaved Changes Confirmation ── */}
      {showUnsavedGuard && (
        <div className="bm-modal-bg" style={{ zIndex: 10002 }} onClick={() => setShowUnsavedGuard(false)}>
          <div className="bm-modal" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd200', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconAlertTriangle size={18} /> Unsaved Changes
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'rgba(232, 240, 255, 0.8)', lineHeight: 1.6, margin: 0 }}>
              You have unsaved changes in this article. Are you sure you want to discard your work and close the editor?
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button type="button" className="btn-secondary" onClick={() => setShowUnsavedGuard(false)}>
                Keep Editing
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => {
                  setShowUnsavedGuard(false);
                  setIsDirty(false);
                  setShowEditorModal(false);
                }}
              >
                Discard & Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirmation Dialog ── */}
      {confirmDeleteId && (
        <div className="bm-modal-bg" onClick={() => setConfirmDeleteId(null)}>
          <div className="bm-modal" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ff5050', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconAlertTriangle size={18} /> Confirm Delete
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', lineHeight: 1.6, margin: 0 }}>
              Are you sure you want to permanently delete this blog post? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button type="button" className="btn-secondary" onClick={() => setConfirmDeleteId(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => handleDelete(confirmDeleteId)}
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMsg && <div className="bm-toast">{toastMsg}</div>}
    </div>
  );
}
