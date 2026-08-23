import { useEffect, useRef, useState } from 'react';
import {
  fetchTeamMembers, createTeamMember, updateTeamMember,
  deleteTeamMember, fileToBase64,
} from '../../services/admin/teamService';
import ImageCropper from '../../components/ImageCropper';
import type { TeamMember } from '../../types';
import Loader from '../../components/Loader';

/* ── Divisions (Exactly Four Valid Divisions) ── */
const DIVISIONS = ['Admin', 'Technical', 'Management', 'Design & Media'];

const DIVISION_COLORS: Record<string, string> = {
  Admin:             'rgba(0, 212, 255, 0.12)',
  Technical:         'rgba(0, 212, 255, 0.08)',
  Management:        'rgba(79, 212, 110, 0.08)',
  'Design & Media':  'rgba(255, 80, 200, 0.08)',
  // Fallbacks for legacy records
  Events:            'rgba(212, 166, 74, 0.08)',
  Design:            'rgba(255, 80, 200, 0.08)',
  Logistics:         'rgba(212, 166, 74, 0.08)',
  Media:             'rgba(138, 79, 255, 0.08)',
};
const DIVISION_TEXT: Record<string, string> = {
  Admin:             '#00d4ff',
  Technical:         '#00d4ff',
  Management:        '#4fd46e',
  'Design & Media':  '#ff50c8',
  // Fallbacks for legacy records
  Events:            '#d4a64a',
  Design:            '#ff50c8',
  Logistics:         '#d4a64a',
  Media:             '#8a4fff',
};

const DIVISION_BORDERS: Record<string, string> = {
  Admin:             '1px solid rgba(0, 212, 255, 0.4)',
  Technical:         '1px solid rgba(0, 212, 255, 0.25)',
  Management:        '1px solid rgba(79, 212, 110, 0.25)',
  'Design & Media':  '1px solid rgba(255, 80, 200, 0.25)',
  // Fallbacks for legacy records
  Events:            '1px solid rgba(212, 166, 74, 0.25)',
  Design:            '1px solid rgba(255, 80, 200, 0.25)',
  Logistics:         '1px solid rgba(212, 166, 74, 0.25)',
  Media:             '1px solid rgba(138, 79, 255, 0.25)',
};

const emptyForm = {
  name: '', dept: '', year: '', division: 'Technical',
  skills: '', photo: '', role: '',
  linkedin: '', instagram: '',
};

const css = `
.tm { display:flex; flex-direction:column; gap:2rem; }

/* Header */
.tm-header { display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:1.25rem; }
.tm-title  { 
  font-family: var(--font-display);
  font-size: 1.6rem; 
  font-weight: 900; 
  color: #fff; 
  letter-spacing: -0.01em; 
  text-transform: uppercase;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.25);
}
.tm-sub    { 
  font-family: var(--font-body);
  font-size: .95rem; 
  color: var(--text-dim); 
  margin-top: .3rem; 
}
.tm-header-actions { display:flex; align-items:center; gap:1rem; }

/* Search */
.tm-search-wrap { position:relative; }
.tm-search-wrap svg { 
  position:absolute; 
  left:12px; 
  top:50%; 
  transform:translateY(-50%); 
  width:14px; 
  height:14px; 
  color: rgba(0, 212, 255, 0.4); 
  pointer-events:none; 
  transition: color 0.2s;
}
.tm-search { 
  background: rgba(1, 2, 8, 0.6); 
  border: 1px solid rgba(0, 212, 255, 0.16); 
  border-radius: 10px; 
  padding:.6rem .85rem .6rem 2.25rem; 
  color:#fff; 
  font-family: var(--font-body);
  font-size:.9rem; 
  outline:none; 
  width:230px; 
  transition: all .25s ease; 
}
.tm-search:focus { 
  border-color: var(--accent); 
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.15);
  width: 260px;
}
.tm-search:focus + svg {
  color: var(--accent);
}
.tm-search::placeholder { color: rgba(232, 240, 255, 0.25); }

/* Buttons */
.btn-p { 
  display:inline-flex; 
  align-items:center; 
  gap:8px; 
  padding:.7rem 1.3rem; 
  background: var(--accent); 
  border:none; 
  border-radius:10px; 
  color:#010208; 
  font-family: var(--font-display);
  font-size:.8rem; 
  font-weight:700; 
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor:pointer; 
  transition: all .25s ease; 
  flex-shrink:0; 
  box-shadow: 0 4px 12px rgba(0, 212, 255, 0.2);
}
.btn-p:hover:not(:disabled) { 
  background: #fff; 
  box-shadow: 0 6px 18px rgba(255, 255, 255, 0.3);
  transform: translateY(-1px);
}
.btn-p:disabled { opacity:.5; cursor:not-allowed; }
.btn-p svg { width:14px; height:14px; }

.btn-s { 
  display:inline-flex; 
  align-items:center; 
  gap:8px; 
  padding:.7rem 1.2rem; 
  background:transparent; 
  border: 1px solid rgba(232, 240, 255, 0.15); 
  border-radius:10px; 
  color: var(--text-dim); 
  font-family: var(--font-display);
  font-size:.8rem; 
  font-weight:600; 
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor:pointer; 
  transition:all .2s ease; 
}
.btn-s:hover { 
  background: rgba(232, 240, 255, 0.05); 
  border-color: rgba(232, 240, 255, 0.3); 
  color: #fff; 
}

.btn-e { 
  padding:.45rem .85rem; 
  background:transparent; 
  border:1px solid rgba(0, 212, 255, 0.2); 
  border-radius:8px; 
  color: var(--accent); 
  font-family: var(--font-mono);
  font-size:.72rem; 
  font-weight:600; 
  text-transform: uppercase;
  cursor:pointer; 
  transition:all .2s ease; 
}
.btn-e:hover { 
  background:rgba(0, 212, 255, 0.08); 
  border-color: var(--accent); 
  color:#fff; 
}

.btn-d { 
  padding:.45rem .85rem; 
  background:transparent; 
  border:1px solid rgba(255,80,80,.25); 
  border-radius:8px; 
  color:#ff5050; 
  font-family: var(--font-mono);
  font-size:.72rem; 
  font-weight:600; 
  text-transform: uppercase;
  cursor:pointer; 
  transition:all .2s ease; 
}
.btn-d:hover { 
  background:rgba(255,80,80,.1); 
  border-color:#ff5050; 
  box-shadow: 0 0 10px rgba(255,80,80,0.15);
}

/* Table Wrapper */
.tm-table-wrap { 
  background: rgba(3, 8, 28, 0.65); 
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border:1px solid var(--border); 
  border-radius:16px; 
  overflow:hidden; 
  box-shadow:0 8px 32px rgba(0,0,0,.4); 
  animation: tm-up .3s both;
}
.tm-table { width:100%; border-collapse:collapse; }
.tm-table thead { background: rgba(1, 2, 8, 0.7); }
.tm-table th { 
  padding: 1.1rem 1.25rem; 
  text-align:left; 
  font-family: var(--font-mono);
  font-size:.7rem; 
  font-weight:700; 
  letter-spacing:.15em; 
  text-transform:uppercase; 
  color: var(--text-dim); 
  white-space:nowrap; 
  border-bottom: 1px solid var(--border);
}
.tm-table td { 
  padding: 1rem 1.25rem; 
  border-top:1px solid var(--border); 
  font-size:.9rem; 
  color: rgba(232, 240, 255, 0.85); 
  vertical-align:middle; 
}
.tm-table tbody tr { transition:background .15s; }
.tm-table tbody tr:hover td { background: rgba(0, 212, 255, 0.02); }

/* Member cell */
.tm-member-cell { display:flex; align-items:center; gap:1rem; }
.tm-photo {
  width:42px; height:42px; border-radius:50%;
  object-fit:cover; border:1px solid rgba(0, 212, 255, 0.25); flex-shrink:0;
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.15);
}
.tm-photo-init {
  width:42px; height:42px; border-radius:50%;
  background: rgba(1, 2, 8, 0.6); 
  border:1px solid rgba(0, 212, 255, 0.2);
  display:flex; align-items:center; justify-content:center;
  font-family: var(--font-mono);
  font-size:.85rem; font-weight:700; color: var(--accent); flex-shrink:0;
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.1);
}
.tm-member-name { font-family: var(--font-display); font-weight:700; color:#fff; font-size:.9rem; letter-spacing: 0.02em; }
.tm-member-dept { font-size:.78rem; color: var(--text-dim); margin-top:3px; }

/* Division badge */
.tm-div-badge {
  display:inline-block; 
  padding:3px 12px;
  border-radius:20px; 
  font-family: var(--font-mono);
  font-size:.62rem; 
  font-weight:700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* Actions */
.tm-row-actions { display:flex; gap:.6rem; }

/* Empty state */
.tm-empty { padding:5rem 2rem; text-align:center; }
.tm-empty-ico { width:48px; height:48px; margin:0 auto 1.25rem; color: rgba(0, 212, 255, 0.25); }
.tm-empty-ico svg { width:48px; height:48px; }
.tm-empty-t { 
  font-family: var(--font-display);
  font-size: 1rem; 
  font-weight:700; 
  color:#fff; 
  margin-bottom:.4rem; 
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.tm-empty-s { font-size:.88rem; color: var(--text-dim); }

/* Modal */
.tm-modal-bg {
  position:fixed; inset:0; z-index:200;
  background: rgba(1, 2, 8, 0.75);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display:flex; align-items:center; justify-content:center;
  padding:1rem;
  animation:tm-fade .22s ease-out;
}
@keyframes tm-fade{from{opacity:0;}to{opacity:1;}}
.tm-modal {
  background: rgba(3, 8, 28, 0.95); 
  border: 1px solid rgba(0, 212, 255, 0.22); 
  border-radius: 18px;
  width:100%; max-width:680px;
  padding:1.5rem 1.75rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 212, 255, 0.15);
  animation:tm-up-modal .28s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
}
.tm-form-error {
  grid-column: 1/-1;
  background: rgba(255, 80, 80, 0.08);
  color: #ff5050;
  border: 1px solid rgba(255, 80, 80, 0.25);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  padding: 0.6rem 0.95rem;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}
@keyframes tm-up-modal{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:none;}}

.tm-modal::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 16px; height: 16px;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.tm-modal-hdr { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.15rem; }
.tm-modal-title { 
  font-family: var(--font-display);
  font-size: 1.05rem; 
  font-weight:800; 
  color:#fff; 
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.tm-modal-close { 
  background:none; 
  border:none; 
  color: var(--text-dim); 
  cursor:pointer; 
  padding:4px; 
  border-radius:6px; 
  transition:all .15s; 
  display: flex;
  align-items: center;
  justify-content: center;
}
.tm-modal-close:hover { color:#ff5050; background:rgba(255,80,80,0.08); }
.tm-modal-close svg { width:18px; height:18px; }

/* Photo upload */
.tm-photo-upload {
  display:flex; align-items:center; gap:1rem; margin-bottom:1.15rem;
  padding:0.75rem 1rem; 
  background: rgba(1, 2, 8, 0.4); 
  border:1px solid rgba(0, 212, 255, 0.12);
  border-radius:12px;
}
.tm-photo-preview-wrap {
  position:relative; width:85px; height:72px; flex-shrink:0; cursor:pointer;
}
.tm-photo-preview {
  width:85px; height:72px; border-radius:10px;
  border:1px solid rgba(0, 212, 255, 0.2); 
  overflow:hidden;
  display:flex; align-items:center; justify-content:center;
  background: rgba(1, 2, 8, 0.8); 
  color: rgba(0, 212, 255, 0.4);
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.1);
  transition: all 0.25s;
}
.tm-photo-preview-wrap:hover .tm-photo-preview {
  border-color: var(--accent);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.25);
}
.tm-photo-preview img { width:100%; height:100%; object-fit:cover; }
.tm-photo-preview svg { width:28px; height:28px; }

/* Edit overlay */
.tm-photo-edit-overlay {
  position:absolute; inset:0; border-radius:10px;
  background:rgba(1, 2, 8, 0.65);
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  gap:3px;
  opacity:0; transition:opacity .2s ease;
  pointer-events:none;
}
.tm-photo-preview-wrap:hover .tm-photo-edit-overlay { opacity:1; }
.tm-photo-edit-overlay svg { width:16px; height:16px; color:#fff; }
.tm-photo-edit-overlay span { 
  font-family: var(--font-mono);
  font-size:.56rem; font-weight:600; color:#fff; letter-spacing:.08em; text-transform:uppercase; 
}
.tm-photo-info { flex:1; }
.tm-photo-label { font-family: var(--font-display); font-size:.85rem; font-weight:700; color:#fff; margin-bottom:.3rem; letter-spacing: 0.04em; }
.tm-photo-hint  { font-size:.78rem; color: var(--text-dim); }
.tm-photo-pick  {
  display:inline-flex; align-items:center; gap:6px;
  margin-top:.5rem; 
  padding:.45rem .9rem;
  background:transparent; 
  border:1px solid rgba(0, 212, 255, 0.2);
  border-radius:8px; 
  color: var(--accent); 
  font-family: var(--font-mono);
  font-size:.74rem;
  font-weight: 600;
  text-transform: uppercase;
  cursor:pointer; 
  transition:all .2s;
}
.tm-photo-pick:hover { 
  background: rgba(0, 212, 255, 0.08); 
  border-color: var(--accent); 
  color:#fff; 
}
.tm-photo-pick svg { width:13px; height:13px; }

/* Form fields */
.tm-form-grid { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
.tm-form-full  { grid-column:1/-1; }
.tm-form-field { display:flex; flex-direction:column; gap:.4rem; }
.tm-form-label { 
  font-family: var(--font-mono);
  font-size:.65rem; 
  font-weight:700; 
  letter-spacing:.12em; 
  text-transform:uppercase; 
  color: rgba(232, 240, 255, 0.5); 
}
.tm-form-input {
  background: rgba(1, 2, 8, 0.6); 
  border:1px solid rgba(0, 212, 255, 0.16); 
  border-radius:10px;
  padding:.7rem .95rem; 
  color:#fff; 
  font-family: var(--font-body);
  font-size:.9rem;
  outline:none; 
  transition: all .25s ease; 
  width:100%;
}
.tm-form-input:focus { 
  border-color: var(--accent); 
  box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1), 0 0 12px rgba(0, 212, 255, 0.1);
}
.tm-form-input::placeholder { color: rgba(232, 240, 255, 0.25); }
.tm-form-input option { background:#03081c; color:#fff; }

/* Modal footer */
.tm-modal-ftr { 
  display:flex; 
  gap:.75rem; 
  justify-content:flex-end; 
  margin-top:2rem; 
  padding-top:1.25rem; 
  border-top:1px solid var(--border); 
}

@media(max-width:600px) {
  .tm-form-grid { grid-template-columns:1fr; }
  .tm-table th:nth-child(n+4), .tm-table td:nth-child(n+4) { display:none; }
}
`;

export default function TeamManagement() {
  const [members,  setMembers]  = useState<TeamMember[]>([]);
  const [query,    setQuery]    = useState('');
  const [modal,    setModal]    = useState(false);
  const [editId,   setEditId]   = useState<string | null>(null);
  const [form,     setForm]     = useState<Record<string, string>>(emptyForm);
  const [preview,  setPreview]  = useState<string>('');
  const [rawSrc,   setRawSrc]   = useState<string>('');   // raw upload for cropper
  const [cropping, setCropping] = useState(false);        // show cropper modal
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<{ id: string; name: string } | null>(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => fetchTeamMembers().then(setMembers).catch(() => null);

  useEffect(() => {
    load().finally(() => {
      setPageLoading(false);
    });
  }, []);

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    (m.division ?? '').toLowerCase().includes(query.toLowerCase()) ||
    (m.dept ?? '').toLowerCase().includes(query.toLowerCase())
  );

  /* ── Open modals ── */
  const openNew = () => {
    setForm(emptyForm); setPreview(''); setEditId(null); setFormError(null); setModal(true);
  };
  const openEdit = (m: TeamMember) => {
    setForm({
      name: m.name, dept: m.dept ?? '', year: m.year ?? '',
      division: m.division ?? 'Technical', skills: (m.skills ?? []).join(', '),
      photo: m.photo ?? '', role: m.role ?? '',
      linkedin:  m.linkedin ?? '',
      instagram: m.instagram ?? '',
    });
    setPreview(m.photo ? parsePhotoSrc(m.photo) : '');
    setEditId(m._id); setFormError(null); setModal(true);
  };

  /* ── Photo pick → open cropper ── */
  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert('Photo must be under 5 MB.'); return; }
    const b64 = await fileToBase64(file);
    setRawSrc(b64);
    setCropping(true);           // open the crop/adjust modal
    e.target.value = '';
  };

  /* Called by ImageCropper when user clicks "Use This Photo" */
  const handleCropConfirm = (croppedDataUrl: string) => {
    setPreview(croppedDataUrl);
    setForm(f => ({ ...f, photo: croppedDataUrl }));
    setCropping(false);
    setRawSrc('');
  };

  const handleCropCancel = () => {
    setCropping(false);
    setRawSrc('');
  };

  /* ── Save ── */
  const save = async () => {
    const trimmedName = form.name.trim();
    if (!trimmedName) {
      setFormError('Full Name is required.');
      return;
    }
    if (trimmedName.length < 3) {
      setFormError('Full Name must be at least 3 characters.');
      return;
    }
    if (!form.dept) {
      setFormError('Please select a department.');
      return;
    }
    if (!form.year) {
      setFormError('Please select a year of study.');
      return;
    }
    if (form.linkedin.trim() && !/^https?:\/\/([a-z0-9-]+\.)?linkedin\.com\/.+$/i.test(form.linkedin.trim())) {
      setFormError('Please enter a valid LinkedIn URL starting with http:// or https://');
      return;
    }
    if (form.instagram.trim() && !/^https?:\/\/([a-z0-9-]+\.)?instagram\.com\/.+$/i.test(form.instagram.trim())) {
      setFormError('Please enter a valid Instagram URL starting with http:// or https://');
      return;
    }

    setFormError(null);
    setPageLoading(true);
    try {
      const payload = {
        name:      form.name.trim(),
        dept:      form.dept.trim(),
        year:      form.year.trim(),
        division:  form.division,
        skills:    form.skills.split(',').map(s => s.trim()).filter(Boolean),
        photo:     form.photo || undefined,
        role:      form.role.trim()      || undefined,
        linkedin:  form.linkedin.trim()  || undefined,
        instagram: form.instagram.trim() || undefined,
      };
      if (editId) await updateTeamMember(editId, payload);
      else        await createTeamMember(payload);
      await load();
      setModal(false);
    } catch (err) {
      console.error('Error saving team member:', err);
      setFormError((err as Error).message || 'Server error while saving. Please try again.');
    } finally { setPageLoading(false); }
  };

  /* ── Delete ── */
  const remove = async (id: string, name: string) => {
    setMemberToDelete({ id, name });
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!memberToDelete) return;
    setDeleteConfirmOpen(false);
    setPageLoading(true);
    try {
      await deleteTeamMember(memberToDelete.id);
      await load();
    } catch { /* fail silently */ }
    setMemberToDelete(null);
    setPageLoading(false);
  };

  const initials = (n: string) =>
    n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  if (pageLoading) {
    return <Loader fullScreen={false} />;
  }

  return (
    <>
      <style>{css}</style>
      <div className="tm">

        {/* Header */}
        <div className="tm-header">
          <div>
            <div className="tm-title">Team Management</div>
            <div className="tm-sub">{members.length} member{members.length !== 1 ? 's' : ''} in the directory</div>
          </div>
          <div className="tm-header-actions">
            <div className="tm-search-wrap">
              <input
                className="tm-search"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <button className="btn-p" onClick={openNew}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add Member
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="tm-table-wrap">
          <table className="tm-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Department</th>
                <th>Division</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="tm-empty">
                      <div className="tm-empty-ico">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                          <circle cx="9" cy="7" r="4"/>
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                      </div>
                      <div className="tm-empty-t">{query ? 'No results found.' : 'No team members yet.'}</div>
                      <div className="tm-empty-s">{query ? 'Try a different search query.' : 'Add your first member to get started.'}</div>
                    </div>
                  </td>
                </tr>
              ) : filtered.map(m => {
                const src = m.photo ? parsePhotoSrc(m.photo) : '';
                return (
                  <tr key={m._id}>
                    <td>
                      <div className="tm-member-cell">
                        {src
                          ? <img src={src} className="tm-photo" alt={m.name} />
                          : <div className="tm-photo-init">{initials(m.name)}</div>
                        }
                        <div>
                          <div className="tm-member-name">{m.name}</div>
                          <div className="tm-member-dept">{m.role ?? 'Member'}</div>
                        </div>
                      </div>
                    </td>
                    <td>{m.dept ?? '—'}</td>
                    <td>
                      <span
                        className="tm-div-badge"
                        style={{
                          background:  DIVISION_COLORS[m.division ?? ''] ?? 'rgba(100,100,100,.1)',
                          color:       DIVISION_TEXT[m.division ?? '']   ?? '#888',
                          border:      DIVISION_BORDERS[m.division ?? '']  ?? '1px solid rgba(100,100,100,.2)',
                          textShadow: `0 0 6px ${DIVISION_TEXT[m.division ?? ''] ?? 'transparent'}`,
                        }}
                      >
                        {m.division ?? '—'}
                      </span>
                    </td>
                    <td>{m.year ?? '—'}</td>
                    <td>
                      <div className="tm-row-actions">
                        <button className="btn-e" onClick={() => openEdit(m)}>Edit</button>
                        <button className="btn-d" onClick={() => remove(m._id, m.name)}>Remove</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Modal ── */}
      {modal && (
        <div
          className="tm-modal-bg"
          onClick={e => { if (e.target === e.currentTarget) setModal(false); }}
        >
          <div className="tm-modal">
            <div className="tm-modal-hdr">
              <div className="tm-modal-title">{editId ? 'Edit Member' : 'Add New Member'}</div>
              <button className="tm-modal-close" onClick={() => setModal(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Photo upload */}
            <div className="tm-photo-upload">
              {/* Clickable avatar with edit overlay */}
              <div
                className="tm-photo-preview-wrap"
                onClick={() => fileRef.current?.click()}
                title="Click to change photo"
              >
                <div className="tm-photo-preview">
                  {preview
                    ? <img src={preview} alt="Preview" />
                    : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                  }
                </div>
                <div className="tm-photo-edit-overlay">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  <span>Edit</span>
                </div>
              </div>

              <div className="tm-photo-info">
                <div className="tm-photo-label">Profile Photo</div>
                <div className="tm-photo-hint">JPG or PNG · max 5 MB</div>
                <div style={{ display:'flex', gap:'.4rem', marginTop:'.5rem', flexWrap:'wrap' }}>
                  <button type="button" className="tm-photo-pick" onClick={() => fileRef.current?.click()}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    {preview ? 'Change' : 'Upload Photo'}
                  </button>
                  {/* Adjust button — reopens cropper with current image */}
                  {preview && (
                    <button
                      type="button" className="tm-photo-pick"
                      style={{ borderColor:'var(--accent)', color:'var(--accent)' }}
                      onClick={() => { setRawSrc(preview); setCropping(true); }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                      Adjust
                    </button>
                  )}
                </div>
                <input
                  ref={fileRef} type="file"
                  accept="image/jpeg,image/png,image/webp"
                  style={{ display: 'none' }}
                  onChange={handleFilePick}
                />
              </div>

              {preview && (
                <button
                  type="button" className="btn-d"
                  style={{ alignSelf:'flex-start', padding:'6px 10px', fontSize:'.72rem' }}
                  onClick={() => { setPreview(''); setForm(f => ({ ...f, photo: '' })); }}
                >
                  Remove
                </button>
              )}
            </div>

            {/* Fields */}
            <div className="tm-form-grid">
              {formError && <div className="tm-form-error">{formError}</div>}

              <div className="tm-form-field">
                <label className="tm-form-label">Full Name *</label>
                <input
                  className="tm-form-input"
                  value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                />
              </div>

              <div className="tm-form-field">
                <label className="tm-form-label">Role / Designation</label>
                <input
                  className="tm-form-input"
                  value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                />
              </div>

              <div className="tm-form-field">
                <label className="tm-form-label">Department</label>
                <input
                  type="text"
                  className="tm-form-input"
                  placeholder="e.g. AIML, CSE, ECE, Mechanical..."
                  value={form.dept}
                  onChange={e => setForm(f => ({ ...f, dept: e.target.value }))}
                />
              </div>

              <div className="tm-form-field">
                <label className="tm-form-label">Year of Study</label>
                <select
                  className="tm-form-input"
                  value={form.year} onChange={e => setForm(f => ({ ...f, year: e.target.value }))}
                >
                  <option value="">Select year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

              <div className="tm-form-field">
                <label className="tm-form-label">Division</label>
                <select
                  className="tm-form-input"
                  value={form.division} onChange={e => setForm(f => ({ ...f, division: e.target.value }))}
                >
                  {DIVISIONS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>

              <div className="tm-form-field">
                <label className="tm-form-label">Skills <span style={{ color:'rgba(232,240,255,0.25)', textTransform:'none', letterSpacing:0 }}>(comma separated)</span></label>
                <input
                  className="tm-form-input"
                  value={form.skills} onChange={e => setForm(f => ({ ...f, skills: e.target.value }))}
                />
              </div>

              {/* Social links — optional */}
              <div className="tm-form-field">
                <label className="tm-form-label">
                  LinkedIn URL
                  <span style={{ color:'rgba(232,240,255,0.25)', textTransform:'none', letterSpacing:0, marginLeft:4 }}>(optional)</span>
                </label>
                <div style={{ position:'relative' }}>
                  <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'rgba(0, 212, 255, 0.4)', pointerEvents:'none', display:'flex' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                      <rect x="2" y="9" width="4" height="12"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  </span>
                  <input
                    className="tm-form-input"
                    style={{ paddingLeft:'2.25rem' }}
                    value={form.linkedin}
                    onChange={e => setForm(f => ({ ...f, linkedin: e.target.value }))}
                  />
                </div>
              </div>

              <div className="tm-form-field">
                <label className="tm-form-label">
                  Instagram URL
                  <span style={{ color:'rgba(232,240,255,0.25)', textTransform:'none', letterSpacing:0, marginLeft:4 }}>(optional)</span>
                </label>
                <div style={{ position:'relative' }}>
                  <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'rgba(0, 212, 255, 0.4)', pointerEvents:'none', display:'flex' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </span>
                  <input
                    className="tm-form-input"
                    style={{ paddingLeft:'2.25rem' }}
                    value={form.instagram}
                    onChange={e => setForm(f => ({ ...f, instagram: e.target.value }))}
                  />
                </div>
              </div>

            </div>

            <div className="tm-modal-ftr">
              <button className="btn-s" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn-p" onClick={save} disabled={!form.name.trim()}>
                {editId ? 'Save Changes' : 'Add Member'}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ── Image Cropper (opens after photo selected) ── */}
      {cropping && rawSrc && (
        <ImageCropper
          src={rawSrc}
          onConfirm={handleCropConfirm}
          onCancel={handleCropCancel}
        />
      )}

      {/* ── Custom Deletion Confirmation Modal ── */}
      {deleteConfirmOpen && memberToDelete && (
        <div className="tm-modal-bg" onClick={e => { if (e.target === e.currentTarget) { setDeleteConfirmOpen(false); setMemberToDelete(null); } }}>
          <div className="tm-modal" style={{ maxWidth: '440px' }}>
            <div className="tm-modal-hdr">
              <div className="tm-modal-title" style={{ color: '#ff5050', textShadow: '0 0 10px rgba(255,80,80,0.3)' }}>Confirm Deletion</div>
              <button className="tm-modal-close" onClick={() => { setDeleteConfirmOpen(false); setMemberToDelete(null); }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ color: '#e8f0ff', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Are you sure you want to remove <strong style={{ color: 'var(--accent)', textShadow: '0 0 8px rgba(0,212,255,0.2)' }}>{memberToDelete.name}</strong> from the team?
              </p>
              <p style={{ color: 'rgba(232, 240, 255, 0.45)', fontSize: '0.8rem', lineHeight: '1.5', fontFamily: 'var(--font-mono)' }}>
                ◈ WARNING: This action is permanent and cannot be undone.
              </p>
            </div>

            <div className="tm-modal-ftr" style={{ marginTop: '1.5rem' }}>
              <button className="btn-s" onClick={() => { setDeleteConfirmOpen(false); setMemberToDelete(null); }}>Cancel</button>
              <button 
                className="btn-p" 
                style={{ background: '#ff5050', color: '#010208', boxShadow: '0 4px 12px rgba(255,80,80,0.2)' }}
                onClick={confirmDelete}
              >
                Delete Member
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* Parse stored photo — handles JSON envelope or plain base64/URL */
function parsePhotoSrc(val: string): string {
  if (!val) return '';
  try {
    const p = JSON.parse(val) as { src?: string };
    if (p?.src) return p.src;
  } catch { /* */ }
  return val;
}
