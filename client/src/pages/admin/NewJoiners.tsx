import { useEffect, useState } from 'react';
import { fetchJoinRequests, fetchRecruitmentStatus, updateRecruitmentStatus } from '../../services/website/websiteService';
import axiosInstance from '../../services/axiosInstance';
import { resolveMediaUrl } from '../../services/mediaUrl';
import Loader from '../../components/Loader';
import { IconDownload, IconInfo, IconFile, IconExternalLink } from '../../components/admin/AdminIcons';

interface JoinRequest {
  _id: string;
  name: string;
  registerNumber?: string;
  email: string;
  phone: string;
  year: string;
  branch?: string;
  team?: string;
  teams?: string[];
  skills?: string;
  interestReason?: string;
  reason?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  resumeUrl?: string;
  resumeName?: string;
  feeAmount?: number;
  createdAt: string;
}

const css = `
.nj-root { display: flex; flex-direction: column; gap: 2rem; }
.nj-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1.25rem; flex-wrap: wrap; }
.nj-title {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 900;
  color: #fff;
  text-transform: uppercase;
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.25);
}
.nj-subtitle { font-size: 0.95rem; color: var(--text-dim); margin-top: 0.4rem; }

.nj-header-controls {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.nj-export-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 212, 255, 0.12);
  border: 1px solid var(--accent);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.25s ease;
  white-space: nowrap;
}
.nj-export-btn:hover:not(:disabled) {
  background: var(--accent);
  color: #010208;
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.35);
  transform: translateY(-1px);
}
.nj-export-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* ── Recruitment Status Control Bar ── */
.nj-status-bar {
  background: rgba(3, 8, 28, 0.75);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1.25rem 1.6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  flex-wrap: wrap;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}
.nj-status-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
.nj-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 6px 16px;
  border-radius: 20px;
}
.nj-status-badge.open {
  color: #00d4ff;
  background: rgba(0, 212, 255, 0.12);
  border: 1px solid rgba(0, 212, 255, 0.4);
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.2);
}
.nj-status-badge.closed {
  color: #ff5555;
  background: rgba(255, 85, 85, 0.12);
  border: 1px solid rgba(255, 85, 85, 0.4);
  box-shadow: 0 0 16px rgba(255, 85, 85, 0.2);
}
.nj-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
}
.nj-fee-pill {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  color: rgba(232, 240, 255, 0.85);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 5px 12px;
  border-radius: 20px;
}

.nj-toggle-btn {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 8px 20px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.25s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.nj-toggle-btn.close-btn {
  background: rgba(255, 85, 85, 0.1);
  border: 1px solid rgba(255, 85, 85, 0.4);
  color: #ff6b6b;
}
.nj-toggle-btn.close-btn:hover {
  background: #ff5555;
  color: #fff;
  box-shadow: 0 0 20px rgba(255, 85, 85, 0.4);
}
.nj-toggle-btn.open-btn {
  background: rgba(0, 212, 255, 0.12);
  border: 1px solid var(--accent);
  color: var(--accent);
}
.nj-toggle-btn.open-btn:hover {
  background: var(--accent);
  color: #010208;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.4);
}

.nj-search-input {
  background: rgba(3, 8, 28, 0.6);
  border: 1px solid var(--border);
  padding: 10px 16px;
  color: #fff;
  font-family: var(--font-body);
  font-size: 0.95rem;
  border-radius: 8px;
  outline: none;
  width: 280px;
  transition: all 0.25s ease;
}
.nj-search-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.15);
}

@media (max-width: 640px) {
  .nj-header-controls {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }
  .nj-search-input {
    width: 100%;
  }
  .nj-export-btn {
    justify-content: center;
  }
}

.nj-notice-banner {
  background: rgba(0, 212, 255, 0.08);
  border: 1px solid rgba(0, 212, 255, 0.3);
  color: #00d4ff;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  padding: 8px 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nj-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 1.5rem;
}
.nj-card {
  background: rgba(3, 8, 28, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  overflow: hidden;
}
.nj-card:hover {
  border-color: rgba(0, 212, 255, 0.35);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 212, 255, 0.15);
  transform: translateY(-4px);
}
.nj-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.4), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.nj-card:hover::before { opacity: 1; }

.nj-card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.65rem; flex-wrap: wrap; }
.nj-card-teams {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  flex: 1;
  min-width: 0;
}
.nj-card-team {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  background: rgba(0, 212, 255, 0.08);
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid rgba(0, 212, 255, 0.2);
  line-height: 1.35;
}
.nj-card-date {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--text-dim);
  opacity: 0.8;
  white-space: nowrap;
}

.nj-card-name {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 800;
  color: #fff;
  margin: 0.2rem 0;
}
.nj-card-meta {
  font-size: 0.84rem;
  color: var(--text-dim);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  padding-bottom: 0.85rem;
}
.nj-meta-item { display: flex; align-items: flex-start; gap: 8px; }
.nj-meta-label { color: rgba(255,255,255,0.45); min-width: 68px; font-family: var(--font-mono); font-size: 0.7rem; flex-shrink: 0; }
.nj-meta-val { color: rgba(232, 240, 255, 0.88); word-break: break-word; font-size: 0.82rem; }

.nj-card-reason { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
.nj-reason-title {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(232, 240, 255, 0.5);
}
.nj-reason-text {
  font-size: 0.88rem;
  color: rgba(232, 240, 255, 0.85);
  line-height: 1.6;
  white-space: pre-wrap;
}
.nj-reason-collapsed {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.nj-expand-btn {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--accent);
  background: none;
  border: none;
  cursor: pointer;
  align-self: flex-start;
  padding: 0;
  transition: opacity 0.2s;
}
.nj-expand-btn:hover { opacity: 0.8; }

.nj-resume-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  background: rgba(0, 212, 255, 0.06);
  border: 1px solid rgba(0, 212, 255, 0.25);
  padding: 8px 14px;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.25s ease;
  margin-top: 0.5rem;
}
.nj-resume-btn:hover {
  background: rgba(0, 212, 255, 0.18);
  border-color: var(--accent);
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.25);
  transform: translateY(-1px);
}

.nj-no-resume {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: rgba(232, 240, 255, 0.45);
  background: rgba(255, 255, 255, 0.03);
  border: 1px dashed rgba(255, 255, 255, 0.12);
  padding: 8px 14px;
  border-radius: 8px;
  margin-top: 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
`;

const TRUSTED_RESUME_HOSTS = new Set([
  'trs-website.onrender.com',
  'res.cloudinary.com',
]);

function isTrustedExternalResumeUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (TRUSTED_RESUME_HOSTS.has(host)) return true;
    if (typeof window !== 'undefined' && host === window.location.hostname.toLowerCase()) return true;
    return false;
  } catch {
    return false;
  }
}

function getResumeUrl(url?: string): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (trimmed.startsWith('/api/')) return resolveMediaUrl(trimmed);
  if (/^https:\/\//i.test(trimmed) && isTrustedExternalResumeUrl(trimmed)) return trimmed;
  return '';
}

function getAbsoluteResumeUrl(url?: string): string {
  const resolved = getResumeUrl(url);
  if (!resolved) return 'Not provided';
  if (/^https?:\/\//i.test(resolved)) return resolved;
  if (typeof window !== 'undefined' && resolved.startsWith('/')) {
    return `${window.location.origin}${resolved}`;
  }
  return resolved;
}

function getSafeExternalUrl(url?: string): string {
  if (!url) return '';
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

function getSelectedTeams(r: JoinRequest): string[] {
  if (Array.isArray(r.teams) && r.teams.length > 0) {
    return r.teams.map(t => String(t).trim()).filter(Boolean);
  }
  if (typeof r.team === 'string' && r.team.trim()) {
    return r.team.split(',').map(t => t.trim()).filter(Boolean);
  }
  return ['General'];
}

export default function NewJoiners() {
  const [requests, setRequests] = useState<JoinRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [recruitmentOpen, setRecruitmentOpen] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusIsError, setStatusIsError] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState('');
  const [openingResumeId, setOpeningResumeId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchJoinRequests()
        .then(d => {
          if (active) setRequests(Array.isArray(d) ? (d as JoinRequest[]) : []);
        })
        .catch((err: unknown) => {
          if (active) {
            setLoadError(err instanceof Error && err.message ? err.message : 'Failed to load join applications.');
          }
        }),
      fetchRecruitmentStatus()
        .then(s => {
          if (active) setRecruitmentOpen(s.isOpen !== false);
        })
        .catch(() => {}),
    ]).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const handleOpenResume = async (reqItem: JoinRequest) => {
    const rawUrl = (reqItem.resumeUrl || '').trim();
    if (!rawUrl) return;

    if (/^https?:\/\//i.test(rawUrl)) {
      if (!isTrustedExternalResumeUrl(rawUrl)) {
        setExportNotice('Blocked untrusted external resume URL.');
        setTimeout(() => setExportNotice(''), 3500);
        return;
      }
      window.open(rawUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (!rawUrl.startsWith('/api/')) {
      setExportNotice('Resume link format is not supported.');
      setTimeout(() => setExportNotice(''), 3500);
      return;
    }

    setOpeningResumeId(reqItem._id);
    try {
      const apiPath = rawUrl.replace(/^\/api/, '');
      const res = await axiosInstance.get<Blob>(apiPath, { responseType: 'blob' });
      const blobUrl = URL.createObjectURL(res.data);
      const win = window.open(blobUrl, '_blank', 'noopener,noreferrer');
      if (!win) {
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = reqItem.resumeName || 'resume.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch (err: unknown) {
      setExportNotice(err instanceof Error && err.message ? err.message : 'Failed to open resume.');
      setTimeout(() => setExportNotice(''), 4000);
    } finally {
      setOpeningResumeId(null);
    }
  };

  const handleToggleStatus = async () => {
    const nextState = !recruitmentOpen;
    setStatusLoading(true);
    setStatusMessage('');
    setStatusIsError(false);
    try {
      const res = await updateRecruitmentStatus(nextState);
      setRecruitmentOpen(nextState);
      setStatusMessage(res.message || `Recruitment is now ${nextState ? 'OPEN' : 'CLOSED'}`);
      setTimeout(() => setStatusMessage(''), 4000);
    } catch (err: unknown) {
      setStatusIsError(true);
      setStatusMessage(err instanceof Error && err.message ? err.message : 'Failed to update recruitment status. Please try again.');
      setTimeout(() => setStatusMessage(''), 5000);
    } finally {
      setStatusLoading(false);
    }
  };

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExportCSV = () => {
    if (requests.length === 0) {
      setExportNotice('No responses available to export.');
      setTimeout(() => setExportNotice(''), 3500);
      return;
    }

    setIsExporting(true);
    setExportNotice('');

    try {
      const headers = [
        'Full Name',
        'Register Number',
        'Email Address',
        'Phone Number',
        'Academic Year',
        'Branch / Department',
        'Preferred Team',
        'Skills & Expertise',
        'LinkedIn Profile',
        'GitHub Profile',
        'Statement of Interest',
        'Resume Name',
        'Resume URL',
        'Submission Date'
      ];

      const escapeCSV = (val: unknown): string => {
        if (val === null || val === undefined) return '""';
        let raw = String(val);
        // Prevent CSV formula injection (including leading whitespace/control chars before = + - @)
        if (/^(?:[=+\-@\t\r\n]|[\s\u0000-\u001f]+[=+\-@])/.test(raw)) {
          raw = `'${raw}`;
        }
        const str = raw.replace(/"/g, '""');
        return `"${str}"`;
      };

      const rows = requests.map(r => {
        const resumeLink = getAbsoluteResumeUrl(r.resumeUrl);
        const resumeName = r.resumeName || (r.resumeUrl ? 'Document' : 'Not provided');
        const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleString() : 'N/A';
        const statement = r.interestReason || r.reason || 'Not provided';
        const preferredTeams = getSelectedTeams(r).join(', ');

        return [
          escapeCSV(r.name || 'Not provided'),
          escapeCSV(r.registerNumber || 'Not provided'),
          escapeCSV(r.email || 'Not provided'),
          escapeCSV(r.phone || 'Not provided'),
          escapeCSV(r.year || 'Not provided'),
          escapeCSV(r.branch || 'Not provided'),
          escapeCSV(preferredTeams),
          escapeCSV(r.skills || 'Not provided'),
          escapeCSV(r.linkedinUrl || 'Not provided'),
          escapeCSV(r.githubUrl || 'Not provided'),
          escapeCSV(statement),
          escapeCSV(resumeName),
          escapeCSV(resumeLink),
          escapeCSV(dateStr)
        ].join(',');
      });

      const csvContent = [headers.map(escapeCSV).join(','), ...rows].join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const today = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.setAttribute('download', `trs-join-responses-${today}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to export responses:', err);
      setExportNotice('Failed to generate export file. Please try again.');
      setTimeout(() => setExportNotice(''), 3500);
    } finally {
      setIsExporting(false);
    }
  };

      const filtered = requests.filter(r => {
    const s = search.toLowerCase();
    const reasonText = r.interestReason || r.reason || '';
    const teamsList = getSelectedTeams(r);
    return (
      (r.name || '').toLowerCase().includes(s) ||
      (r.registerNumber && r.registerNumber.toLowerCase().includes(s)) ||
      (r.email || '').toLowerCase().includes(s) ||
      (r.phone && r.phone.toLowerCase().includes(s)) ||
      (r.branch && r.branch.toLowerCase().includes(s)) ||
      (r.team && r.team.toLowerCase().includes(s)) ||
      teamsList.some(t => t.toLowerCase().includes(s)) ||
      (r.skills && r.skills.toLowerCase().includes(s)) ||
      (r.linkedinUrl && r.linkedinUrl.toLowerCase().includes(s)) ||
      (r.githubUrl && r.githubUrl.toLowerCase().includes(s)) ||
      reasonText.toLowerCase().includes(s)
    );
  });

  return (
    <div className="nj-root">
      <style>{css}</style>
      
      {/* Header */}
      <div className="nj-header">
        <div>
          <h1 className="nj-title">New Joiners & Recruitment</h1>
          <p className="nj-subtitle">Review applications, examine portfolios, and control recruitment status.</p>
        </div>
        <div className="nj-header-controls">
          <button
            type="button"
            className="nj-export-btn"
            onClick={handleExportCSV}
            disabled={isExporting}
          >
            <IconDownload size={14} />
            <span>{isExporting ? 'Exporting...' : 'Export Responses (CSV)'}</span>
          </button>
          <input
            type="text"
            className="nj-search-input"
            placeholder="Search by name, reg no, email, skills, team..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {exportNotice && (
        <div className="nj-notice-banner">
          <IconInfo size={14} />
          <span>{exportNotice}</span>
        </div>
      )}

      {/* Recruitment Status Control Bar */}
      <div className="nj-status-bar">
        <div className="nj-status-info">
          <div className={`nj-status-badge ${recruitmentOpen ? 'open' : 'closed'}`}>
            <span className="nj-status-dot" />
            <span>RECRUITMENT STATUS: {recruitmentOpen ? 'OPEN' : 'CLOSED'}</span>
          </div>
          <span className="nj-fee-pill">Intake Fee: ₹650 / member</span>
          {statusMessage && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: statusIsError ? '#ff6b6b' : 'var(--cyan)' }}>
              {statusMessage}
            </span>
          )}
        </div>

        <button
          type="button"
          className={`nj-toggle-btn ${recruitmentOpen ? 'close-btn' : 'open-btn'}`}
          onClick={handleToggleStatus}
          disabled={statusLoading}
        >
          {statusLoading
            ? 'Updating Status...'
            : recruitmentOpen
            ? 'Close Recruitment'
            : 'Reopen Recruitment'}
        </button>
      </div>

      {loadError && (
        <div className="nj-notice-banner" style={{ color: '#ff6b6b', borderColor: 'rgba(255, 107, 107, 0.35)', background: 'rgba(255, 80, 80, 0.08)' }}>
          <IconInfo size={14} />
          <span>{loadError}</span>
        </div>
      )}

      {loading && <Loader fullScreen={false} />}

      {!loading && filtered.length === 0 && (
        <div className="empty-state" style={{ border: '1px dashed var(--border)', padding: '4rem', textAlign: 'center', color: 'var(--text-dim)' }}>
          {requests.length === 0 ? 'No applications submitted yet.' : 'No matching applications found.'}
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="nj-grid">
          {filtered.map(r => {
            const isExp = expanded[r._id];
            const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString() + ' ' + new Date(r.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A';
            const reasonText = r.interestReason || r.reason;
            const selectedTeams = getSelectedTeams(r);

            return (
              <div key={r._id} className="nj-card">
                <div className="nj-card-top">
                  <div className="nj-card-teams">
                    {selectedTeams.map(teamName => (
                      <span key={teamName} className="nj-card-team">{teamName}</span>
                    ))}
                  </div>
                  <span className="nj-card-date">{dateStr}</span>
                </div>

                <div>
                  <h2 className="nj-card-name">{r.name}</h2>
                  <div className="nj-card-meta">
                    <div className="nj-meta-item">
                      <span className="nj-meta-label">Reg No:</span>
                      <span
                        className="nj-meta-val"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          color: r.registerNumber ? '#fff' : 'rgba(232, 240, 255, 0.45)',
                        }}
                      >
                        {r.registerNumber || 'Not provided'}
                      </span>
                    </div>
                    <div className="nj-meta-item">
                      <span className="nj-meta-label">Email:</span>
                      <a href={`mailto:${r.email}`} style={{ color: 'var(--accent)' }}>{r.email}</a>
                    </div>
                    <div className="nj-meta-item">
                      <span className="nj-meta-label">Phone:</span>
                      <a href={`tel:${r.phone}`} style={{ color: 'var(--accent)' }}>{r.phone}</a>
                    </div>
                    <div className="nj-meta-item">
                      <span className="nj-meta-label">Year:</span>
                      <span className="nj-meta-val">{r.year || 'Not provided'}</span>
                    </div>
                    <div className="nj-meta-item">
                      <span className="nj-meta-label">Branch:</span>
                      <span className="nj-meta-val">{r.branch || 'Not provided'}</span>
                    </div>
                    <div className="nj-meta-item">
                      <span className="nj-meta-label">Skills:</span>
                      <span className="nj-meta-val" style={{ color: r.skills ? '#00d4ff' : 'rgba(232, 240, 255, 0.45)' }}>
                        {r.skills || 'Not provided'}
                      </span>
                    </div>
                    <div className="nj-meta-item">
                      <span className="nj-meta-label">LinkedIn:</span>
                      {getSafeExternalUrl(r.linkedinUrl) ? (
                        <a
                          href={getSafeExternalUrl(r.linkedinUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--accent)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          View Profile ↗
                        </a>
                      ) : (
                        <span className="nj-meta-val" style={{ color: 'rgba(232, 240, 255, 0.45)' }}>Not provided</span>
                      )}
                    </div>
                    <div className="nj-meta-item">
                      <span className="nj-meta-label">GitHub:</span>
                      {getSafeExternalUrl(r.githubUrl) ? (
                        <a
                          href={getSafeExternalUrl(r.githubUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--accent)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          View Profile ↗
                        </a>
                      ) : (
                        <span className="nj-meta-val" style={{ color: 'rgba(232, 240, 255, 0.45)' }}>Not provided</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="nj-card-reason">
                  <span className="nj-reason-title">Team Interest / Statement:</span>
                  {reasonText ? (
                    <>
                      <p className={`nj-reason-text ${!isExp ? 'nj-reason-collapsed' : ''}`}>
                        {reasonText}
                      </p>
                      {reasonText.length > 90 && (
                        <button className="nj-expand-btn" onClick={() => toggleExpand(r._id)}>
                          {isExp ? 'Show Less ▴' : 'Read Full Statement ▾'}
                        </button>
                      )}
                    </>
                  ) : (
                    <span style={{ fontSize: '0.82rem', color: 'rgba(232, 240, 255, 0.45)' }}>Not provided</span>
                  )}
                </div>

                {getResumeUrl(r.resumeUrl) ? (
                  <button
                    type="button"
                    onClick={() => handleOpenResume(r)}
                    disabled={openingResumeId === r._id}
                    className="nj-resume-btn"
                    style={{ cursor: 'pointer', width: '100%' }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <IconFile size={13} />{' '}
                      {openingResumeId === r._id
                        ? 'Opening Resume...'
                        : `View Resume (${r.resumeName || 'Document'})`}{' '}
                      <IconExternalLink size={12} />
                    </span>
                  </button>
                ) : (
                  <div className="nj-no-resume">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <IconFile size={13} /> Resume: Not provided
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
