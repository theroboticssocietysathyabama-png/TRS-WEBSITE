import { useEffect, useRef, useState } from 'react';
import {
  fetchTeamMembers, createTeamMember, updateTeamMember,
  deleteTeamMember, fileToBase64,
} from '../../services/admin/teamService';
import ImageCropper from '../../components/ImageCropper';
import type { TeamMember } from '../../types';
import Loader from '../../components/Loader';
import TeamHeroManager from './TeamHeroManager';
import { IconUsers, IconImage } from '../../components/admin/AdminIcons';
import { OFFICIAL_TEAMS, normalizeTeam } from '../../constants/teams';
import { resolveMediaUrl } from '../../services/mediaUrl';

/* ── Divisions (Official TRS Teams) ── */
const DIVISIONS = OFFICIAL_TEAMS;

const DIVISION_COLORS: Record<string, string> = {
  Admin:                      'rgba(0, 212, 255, 0.12)',
  Technical:                  'rgba(0, 212, 255, 0.08)',
  'Research and Development': 'rgba(167, 139, 250, 0.1)',
  Management:                 'rgba(79, 212, 110, 0.08)',
  'Design & Media':           'rgba(255, 80, 200, 0.08)',
  Logistics:                  'rgba(212, 166, 74, 0.08)',
};
const DIVISION_TEXT: Record<string, string> = {
  Admin:                      '#00d4ff',
  Technical:                  '#00d4ff',
  'Research and Development': '#a78bfa',
  Management:                 '#4fd46e',
  'Design & Media':           '#ff50c8',
  Logistics:                  '#d4a64a',
};

const DIVISION_BORDERS: Record<string, string> = {
  Admin:                      '1px solid rgba(0, 212, 255, 0.4)',
  Technical:                  '1px solid rgba(0, 212, 255, 0.25)',
  'Research and Development': '1px solid rgba(167, 139, 250, 0.3)',
  Management:                 '1px solid rgba(79, 212, 110, 0.25)',
  'Design & Media':           '1px solid rgba(255, 80, 200, 0.25)',
  Logistics:                  '1px solid rgba(212, 166, 74, 0.25)',
};

const emptyForm = {
  name: '', dept: '', year: '', division: 'Technical', team: 'Technical',
  skills: '', photo: '', role: '',
  linkedin: '', instagram: '', github: '',
};

const css = `
.tm { display:flex; flex-direction:column; gap:2rem; }

.tm-subtabs {
  display: flex;
  gap: 0.75rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.15);
  padding-bottom: 0.85rem;
  flex-wrap: wrap;
}
.tm-subtab {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 0.65rem 1.35rem;
  border-radius: 8px;
  background: rgba(4, 12, 34, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.22);
  color: #e8f0ff;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.tm-subtab:hover {
  background: rgba(0, 212, 255, 0.12);
  border-color: #00d4ff;
  color: #fff;
}
.tm-subtab.active {
  background: #00d4ff;
  border-color: #00d4ff;
  color: #010208;
  font-weight: 800;
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.4);
}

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
.tm-header-actions { display:flex; align-items:center; gap:1rem; flex-wrap:wrap; }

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
.tm-search::placeholder { color: rgba(232, 240, 255, 0.25); }

/* Table */
.tm-table-wrap {
  background: rgba(3, 8, 28, 0.7);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow-x: auto;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
}
.tm-table { 
  width:100%; 
  border-collapse:collapse; 
  font-size:.88rem; 
}
.tm-table th {
  text-align:left; 
  padding:.9rem 1.25rem;
  color: rgba(0, 212, 255, 0.85); 
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: .72rem;
  letter-spacing: .1em; 
  text-transform:uppercase;
  background: rgba(0, 212, 255, 0.04);
  border-bottom: 1px solid var(--border);
}
.tm-table td {
  padding: .95rem 1.25rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.08);
  color: #fff;
  vertical-align:middle;
  transition: background 0.15s ease;
}
.tm-table tr:last-child td { border-bottom:none; }
.tm-table tr:hover td { 
  background: rgba(0, 212, 255, 0.03); 
}

/* Member cell */
.tm-member-cell { display:flex; align-items:center; gap:.85rem; }
.tm-photo { 
  width:40px; 
  height:40px; 
  border-radius:50%; 
  object-fit:cover; 
  border: 1.5px solid var(--accent);
  flex-shrink:0; 
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.25);
}
.tm-photo-init {
  width:40px; 
  height:40px; 
  border-radius:50%;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(79, 212, 110, 0.1));
  border: 1.5px solid rgba(0, 212, 255, 0.3);
  display:flex; 
  align-items:center; 
  justify-content:center;
  font-family: var(--font-mono); 
  font-size:.82rem; 
  font-weight:800; 
  color: var(--accent);
  flex-shrink:0;
}
.tm-member-name { font-weight:700; color:#fff; font-size:.95rem; }
.tm-member-dept { 
  font-size:.78rem; 
  color: var(--text-dim); 
  margin-top:.15rem; 
  font-family: var(--font-mono); 
}

/* Division badge */
.tm-div-badge {
  display:inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: .74rem;
  font-weight: 700;
  letter-spacing: .04em;
}

/* Actions */
.tm-row-actions { display:flex; align-items:center; gap:.5rem; }
.btn-e, .btn-d {
  padding: 6px 12px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: .75rem;
  font-weight: 700;
  cursor: pointer;
  transition: all .2s ease;
  border: none;
}
.btn-e {
  background: rgba(0, 212, 255, 0.08);
  border: 1px solid rgba(0, 212, 255, 0.25);
  color: var(--accent);
}
.btn-e:hover {
  background: var(--accent);
  color: #010208;
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.4);
}
.btn-d {
  background: rgba(255, 80, 80, 0.08);
  border: 1px solid rgba(255, 80, 80, 0.25);
  color: #ff5050;
}
.btn-d:hover {
  background: #ff5050;
  color: #fff;
  box-shadow: 0 0 10px rgba(255, 80, 80, 0.4);
}

/* Buttons */
.btn-p {
  background: var(--accent);
  color: #010208;
  font-family: var(--font-mono);
  font-size: .82rem;
  font-weight: 800;
  letter-spacing: .06em;
  text-transform: uppercase;
  padding: .6rem 1.15rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: .45rem;
  transition: all .25s ease;
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.25);
}
.btn-p:hover {
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
  transform: translateY(-1px);
}
.btn-p:disabled {
  opacity: .5;
  cursor: not-allowed;
  transform: none;
}

.btn-s {
  background: rgba(1, 2, 8, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.2);
  color: var(--text-dim);
  font-family: var(--font-mono);
  font-size: .82rem;
  font-weight: 700;
  letter-spacing: .04em;
  padding: .6rem 1.15rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all .2s ease;
}
.btn-s:hover {
  border-color: rgba(0, 212, 255, 0.4);
  color: #fff;
}

/* Empty */
.tm-empty {
  text-align: center;
  padding: 4rem 2rem;
}
.tm-empty-ico {
  display: inline-flex;
  padding: 1.25rem;
  border-radius: 50%;
  background: rgba(0, 212, 255, 0.04);
  border: 1px solid rgba(0, 212, 255, 0.15);
  color: rgba(0, 212, 255, 0.4);
  margin-bottom: 1rem;
}
.tm-empty-ico svg { width: 32px; height: 32px; }
.tm-empty-t { font-size: 1.1rem; font-weight: 700; color: #fff; }
.tm-empty-s { font-size: .85rem; color: var(--text-dim); margin-top: .35rem; }

/* Modal */
.tm-modal-bg {
  position: fixed;
  inset: 0;
  background: rgba(1, 2, 8, 0.85);
  backdrop-filter: blur(16px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}
.tm-modal {
  background: #03081c;
  border: 1px solid rgba(0, 212, 255, 0.25);
  border-radius: 16px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 2rem;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 212, 255, 0.1);
  position: relative;
}
.tm-modal-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}
.tm-modal-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.01em;
  text-transform: uppercase;
}
.tm-modal-close {
  background: none;
  border: none;
  color: var(--text-dim);
  cursor: pointer;
  padding: .35rem;
  border-radius: 6px;
  transition: all .2s;
  display: flex;
}
.tm-modal-close:hover { color: #fff; background: rgba(255,255,255,0.05); }
.tm-modal-close svg { width: 18px; height: 18px; }

/* Photo upload */
.tm-photo-upload {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1.75rem;
  padding: 1rem;
  background: rgba(0, 212, 255, 0.03);
  border: 1px dashed rgba(0, 212, 255, 0.2);
  border-radius: 12px;
}
.tm-photo-preview {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--accent);
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.3);
}
.tm-photo-placeholder {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(0, 212, 255, 0.06);
  border: 1px dashed rgba(0, 212, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(0, 212, 255, 0.4);
}
.tm-photo-placeholder svg { width: 24px; height: 24px; }
.tm-photo-btns { display: flex; gap: .6rem; }
.tm-photo-pick {
  background: rgba(0, 212, 255, 0.08);
  border: 1px solid rgba(0, 212, 255, 0.25);
  color: #fff;
  font-family: var(--font-mono);
  font-size: .75rem;
  font-weight: 700;
  padding: .45rem .85rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all .2s;
  display: inline-flex;
  align-items: center;
  gap: .35rem;
}
.tm-photo-pick:hover {
  border-color: var(--accent);
  background: rgba(0, 212, 255, 0.15);
}
.tm-photo-pick svg { width: 13px; height: 13px; }

/* Form layout */
.tm-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}
.tm-form-field { display: flex; flex-direction: column; gap: .4rem; }
.tm-form-field.full { grid-column: 1 / -1; }
.tm-form-error {
  grid-column: 1 / -1;
  background: rgba(255, 80, 80, 0.1);
  border: 1px solid rgba(255, 80, 80, 0.3);
  color: #ff8080;
  padding: .65rem .85rem;
  border-radius: 8px;
  font-size: .82rem;
  font-family: var(--font-mono);
}
.tm-form-label {
  font-family: var(--font-mono);
  font-size: .74rem;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: rgba(232, 240, 255, 0.85);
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
  .tm-search-wrap, .tm-search, .tm-search:focus { width:100%; }
  .tm-table th:nth-child(4), .tm-table td:nth-child(4) { display:none; }
}
`;

export default function TeamManagement() {
  const [adminTab, setAdminTab] = useState<'members' | 'hero'>('members');
  const [members,  setMembers]  = useState<TeamMember[]>([]);
  const [query,    setQuery]    = useState('');
  const [modal,    setModal]    = useState(false);
  const [editId,   setEditId]   = useState<string | null>(null);
  const [form,     setForm]     = useState<Record<string, string>>(emptyForm);
  const [preview,  setPreview]  = useState<string>('');
  const [rawSrc,   setRawSrc]   = useState<string>('');
  const [cropping, setCropping] = useState(false);
  const [divisionFilter, setDivisionFilter] = useState('All');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<{ id: string; name: string } | null>(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageError, setPageError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setPageLoading(true);
    setPageError(null);
    try {
      const data = await fetchTeamMembers();
      setMembers(Array.isArray(data) ? data : []);
    } catch (err: unknown) {
      setPageError(err instanceof Error && err.message ? err.message : 'Failed to load team members.');
    }
    finally { setPageLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const filtered = members.filter(m => {
    const memberTeam = normalizeTeam(m.division || m.team);
    const q = query.toLowerCase();
    const matchQ = !q || m.name.toLowerCase().includes(q) ||
      (m.role ?? '').toLowerCase().includes(q) ||
      (m.dept ?? '').toLowerCase().includes(q) ||
      memberTeam.toLowerCase().includes(q) ||
      (m.skills ?? []).some(s => s.toLowerCase().includes(q));
    const matchD = divisionFilter === 'All' || memberTeam.toLowerCase() === divisionFilter.toLowerCase();
    return matchQ && matchD;
  });

  const openNew = () => {
    const initialDivision = divisionFilter !== 'All' ? normalizeTeam(divisionFilter) : 'Technical';
    setForm({ ...emptyForm, division: initialDivision, team: initialDivision });
    setPreview('');
    setRawSrc('');
    setEditId(null);
    setFormError(null);
    setModal(true);
  };

  const openEdit = (m: TeamMember) => {
    const canonical = normalizeTeam(m.division || m.team);
    setForm({
      name: m.name, dept: m.dept ?? '', year: m.year ?? '',
      division: canonical, team: canonical, skills: (m.skills ?? []).join(', '),
      photo: m.photo ?? '', role: m.role ?? '',
      linkedin:  m.linkedin ?? '',
      instagram: m.instagram ?? '',
      github:    m.github ?? '',
    });
    setPreview(m.photo ? parsePhotoSrc(m.photo) : '');
    setEditId(m._id); setFormError(null); setModal(true);
  };

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setFormError('Only JPG, PNG, and WEBP images are allowed.');
      e.target.value = '';
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setFormError('Photo must be under 10 MB.');
      e.target.value = '';
      return;
    }
    try {
      const b64 = await fileToBase64(file);
      setRawSrc(b64);
      setCropping(true);
    } catch {
      setFormError('Failed to read image file.');
    } finally {
      e.target.value = '';
    }
  };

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

  const save = async () => {
    const trimmedName = form.name.trim();
    const trimmedDept = form.dept.trim();
    if (!trimmedName || !trimmedDept) {
      setFormError('Please fill Full Name and Department.');
      return;
    }

    // Client-side validation for GitHub URL if provided
    if (form.github && form.github.trim()) {
      const str = form.github.trim();
      try {
        const withProto = /^https?:\/\//i.test(str) ? str : `https://${str}`;
        const parsed = new URL(withProto);
        const host = parsed.hostname.toLowerCase();
        const pathname = parsed.pathname.replace(/^\/+|\/+$/g, '');
        if ((host !== 'github.com' && host !== 'www.github.com') || !pathname) {
          setFormError('GitHub URL is invalid. Please enter a valid GitHub profile URL.');
          return;
        }
      } catch {
        setFormError('GitHub URL is invalid. Please enter a valid GitHub profile URL.');
        return;
      }
    }

    const canonicalTeam = normalizeTeam(form.division || form.team);
    setFormError(null);
    setSaving(true);
    try {
      const payload = {
        name:      trimmedName,
        dept:      trimmedDept,
        year:      form.year.trim(),
        division:  canonicalTeam,
        team:      canonicalTeam,
        skills:    form.skills.split(',').map(s => s.trim()).filter(Boolean),
        photo:     form.photo,
        role:      form.role.trim(),
        linkedin:  form.linkedin.trim(),
        instagram: form.instagram.trim(),
        github:    form.github.trim(),
      };
      if (editId) await updateTeamMember(editId, payload);
      else        await createTeamMember(payload);
      await load();
      setModal(false);
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Server error while saving.';
      setFormError(msg);
    } finally { setSaving(false); }
  };

  const remove = async (id: string, name: string) => {
    setMemberToDelete({ id, name });
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!memberToDelete) return;
    setDeleteConfirmOpen(false);
    setPageError(null);
    setPageLoading(true);
    try {
      await deleteTeamMember(memberToDelete.id);
      await load();
    } catch (err: unknown) {
      setPageError(err instanceof Error && err.message ? err.message : 'Failed to delete member.');
    } finally {
      setMemberToDelete(null);
      setPageLoading(false);
    }
  };

  const initials = (n: string) => n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  if (pageLoading && !members.length) {
    return <Loader fullScreen={false} />;
  }

  return (
    <>
      <style>{css}</style>
      <div className="tm">
        <div className="tm-header">
          <div>
            <div className="tm-title">Team Management</div>
            <div className="tm-sub">Manage TRS team members, divisions, and hero banner</div>
          </div>
          {adminTab === 'members' && (
            <div className="tm-header-actions">
              <div className="tm-search-wrap">
                <input className="tm-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search members..." />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
              <button className="btn-p" onClick={openNew}>Add Member</button>
            </div>
          )}
        </div>

        <div className="tm-subtabs">
          <button
            type="button"
            className={`tm-subtab ${adminTab === 'members' ? 'active' : ''}`}
            onClick={() => setAdminTab('members')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <IconUsers size={15} /> Team Members ({members.length})
          </button>
          <button
            type="button"
            className={`tm-subtab ${adminTab === 'hero' ? 'active' : ''}`}
            onClick={() => setAdminTab('hero')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <IconImage size={15} /> Team Page Hero
          </button>
        </div>

        {adminTab === 'hero' ? (
          <TeamHeroManager />
        ) : (
          <>
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <button
                type="button"
                className={`tm-subtab ${divisionFilter === 'All' ? 'active' : ''}`}
                style={{ padding: '0.45rem 1rem', fontSize: '0.74rem' }}
                onClick={() => setDivisionFilter('All')}
              >
                All ({members.length})
              </button>
              {DIVISIONS.map(div => {
                const count = members.filter(m => normalizeTeam(m.division || m.team) === div).length;
                return (
                  <button
                    key={div}
                    type="button"
                    className={`tm-subtab ${divisionFilter === div ? 'active' : ''}`}
                    style={{ padding: '0.45rem 1rem', fontSize: '0.74rem' }}
                    onClick={() => setDivisionFilter(div)}
                  >
                    {div} ({count})
                  </button>
                );
              })}
            </div>

            {pageError && (
              <div className="tm-form-error" style={{ marginBottom: '1rem' }}>{pageError}</div>
            )}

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
                    const divName = normalizeTeam(m.division || m.team);
                    return (
                      <tr key={m._id}>
                        <td>
                          <div className="tm-member-cell">
                            {src
                              ? <img src={resolveMediaUrl(src)} className="tm-photo" alt={m.name} />
                              : <div className="tm-photo-init">{initials(m.name)}</div>
                            }
                            <div>
                              <div className="tm-member-name">{m.name}</div>
                              <div className="tm-member-dept">{m.role || 'Member'}</div>
                            </div>
                          </div>
                        </td>
                        <td>{m.dept || '—'}</td>
                        <td>
                          <span
                            className="tm-div-badge"
                            style={{
                              background:  DIVISION_COLORS[divName] ?? 'rgba(100,100,100,.1)',
                              color:       DIVISION_TEXT[divName]   ?? '#888',
                              border:      DIVISION_BORDERS[divName]  ?? '1px solid rgba(100,100,100,.2)',
                              textShadow: `0 0 6px ${DIVISION_TEXT[divName] ?? 'transparent'}`,
                            }}
                          >
                            {divName}
                          </span>
                        </td>
                        <td>{m.year || '—'}</td>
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
          </>
        )}

        {modal && (
          <div className="tm-modal-bg" onClick={e => { if (e.target === e.currentTarget) setModal(false); }}>
            <div className="tm-modal">
              <div className="tm-modal-hdr">
                <div className="tm-modal-title">{editId ? 'Edit Member' : 'Add New Member'}</div>
                <button className="tm-modal-close" onClick={() => setModal(false)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>

              <div className="tm-photo-upload">
                {preview ? (
                  <img src={resolveMediaUrl(preview)} className="tm-photo-preview" alt="Preview" />
                ) : (
                  <div className="tm-photo-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </div>
                )}
                <div style={{ display:'flex', flexDirection:'column', gap:'.4rem' }}>
                  <div className="tm-photo-btns">
                    <button type="button" className="tm-photo-pick" onClick={() => fileRef.current?.click()}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                      {preview ? 'Change Photo' : 'Upload Photo'}
                    </button>
                    {preview && (
                      <button type="button" className="tm-photo-pick" style={{ borderColor:'var(--accent)', color:'var(--accent)' }} onClick={() => { setRawSrc(resolveMediaUrl(preview)); setCropping(true); }}>
                        Adjust
                      </button>
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" style={{ display: 'none' }} onChange={handleFilePick} />
                </div>
                {preview && (
                  <button type="button" className="btn-d" style={{ alignSelf:'flex-start', padding:'6px 10px', fontSize:'.72rem' }} onClick={() => { setPreview(''); setForm(f => ({ ...f, photo: '' })); }}>
                    Remove
                  </button>
                )}
              </div>

              <div className="tm-form-grid">
                {formError && <div className="tm-form-error">{formError}</div>}

                <div className="tm-form-field">
                  <label className="tm-form-label">Full Name *</label>
                  <input className="tm-form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>

                <div className="tm-form-field">
                  <label className="tm-form-label">Role / Designation</label>
                  <input className="tm-form-input" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} />
                </div>

                <div className="tm-form-field">
                  <label className="tm-form-label">Department *</label>
                  <input type="text" className="tm-form-input" placeholder="e.g. AIML, CSE, ECE, Mechanical..." value={form.dept} onChange={e => setForm(f => ({ ...f, dept: e.target.value }))} />
                </div>

                <div className="tm-form-field">
                  <label className="tm-form-label">Year of Study</label>
                  <select className="tm-form-input" value={form.year} onChange={e => setForm(f => ({ ...f, year: e.target.value }))}>
                    <option value="">Select year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                <div className="tm-form-field">
                  <label className="tm-form-label">Team / Division</label>
                  <select
                    className="tm-form-input"
                    value={form.division}
                    onChange={e => {
                      const val = e.target.value;
                      setForm(f => ({ ...f, division: val, team: val }));
                    }}
                  >
                    {DIVISIONS.map(d => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="tm-form-field">
                  <label className="tm-form-label">Skills (comma separated)</label>
                  <input className="tm-form-input" value={form.skills} onChange={e => setForm(f => ({ ...f, skills: e.target.value }))} />
                </div>

                <div className="tm-form-field">
                  <label className="tm-form-label">LinkedIn URL (optional)</label>
                  <input
                    className="tm-form-input"
                    placeholder="https://linkedin.com/in/username"
                    value={form.linkedin}
                    onChange={e => setForm(f => ({ ...f, linkedin: e.target.value }))}
                  />
                </div>

                <div className="tm-form-field">
                  <label className="tm-form-label">Instagram URL (optional)</label>
                  <input
                    className="tm-form-input"
                    placeholder="https://instagram.com/username"
                    value={form.instagram}
                    onChange={e => setForm(f => ({ ...f, instagram: e.target.value }))}
                  />
                </div>

                <div className="tm-form-field">
                  <label className="tm-form-label">GitHub URL (optional)</label>
                  <input
                    className="tm-form-input"
                    placeholder="https://github.com/username"
                    value={form.github}
                    onChange={e => setForm(f => ({ ...f, github: e.target.value }))}
                  />
                </div>
              </div>

              <div className="tm-modal-ftr">
                <button className="btn-s" onClick={() => setModal(false)} disabled={saving}>Cancel</button>
                <button className="btn-p" onClick={save} disabled={saving || !form.name.trim()}>
                  {saving ? 'Saving...' : editId ? 'Save Changes' : 'Add Member'}
                </button>
              </div>
            </div>
          </div>
        )}

        {cropping && rawSrc && (
          <ImageCropper src={rawSrc} onConfirm={handleCropConfirm} onCancel={handleCropCancel} />
        )}

        {deleteConfirmOpen && memberToDelete && (
          <div className="tm-modal-bg" onClick={e => { if (e.target === e.currentTarget) { setDeleteConfirmOpen(false); setMemberToDelete(null); } }}>
            <div className="tm-modal" style={{ maxWidth: '440px' }}>
              <div className="tm-modal-hdr">
                <div className="tm-modal-title" style={{ color: '#ff5050' }}>Confirm Deletion</div>
                <button className="tm-modal-close" onClick={() => { setDeleteConfirmOpen(false); setMemberToDelete(null); }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ color: '#e8f0ff', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Are you sure you want to remove <strong style={{ color: 'var(--accent)' }}>{memberToDelete.name}</strong> from the team?
                </p>
                <p style={{ color: 'rgba(232, 240, 255, 0.45)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                  ◈ WARNING: This action is permanent and cannot be undone.
                </p>
              </div>

              <div className="tm-modal-ftr" style={{ marginTop: '1.5rem' }}>
                <button className="btn-s" onClick={() => { setDeleteConfirmOpen(false); setMemberToDelete(null); }}>Cancel</button>
                <button className="btn-p" style={{ background: '#ff5050', color: '#010208' }} onClick={confirmDelete}>Delete Member</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function parsePhotoSrc(val: string): string {
  if (!val) return '';
  try {
    const p = JSON.parse(val) as { src?: string };
    if (p?.src) return p.src;
  } catch { }
  return val;
}
