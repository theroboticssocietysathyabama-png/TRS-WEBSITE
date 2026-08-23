import { useEffect, useState } from 'react';
import { fetchJoinRequests, fetchRecruitmentStatus, updateRecruitmentStatus } from '../../services/website/websiteService';
import Loader from '../../components/Loader';

interface JoinRequest {
  _id: string;
  name: string;
  email: string;
  phone: string;
  year: string;
  branch?: string;
  team?: string;
  skills?: string;
  interestReason?: string;
  reason?: string;
  resumeUrl?: string;
  resumeName?: string;
  feeAmount?: number;
  createdAt: string;
}

const css = `
.nj-root { display: flex; flex-direction: column; gap: 2rem; }
.nj-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; flex-wrap: wrap; }
.nj-title {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 900;
  color: #fff;
  text-transform: uppercase;
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.25);
}
.nj-subtitle { font-size: 0.95rem; color: var(--text-dim); margin-top: 0.4rem; }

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

.nj-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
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

.nj-card-top { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; }
.nj-card-team {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  background: rgba(0, 212, 255, 0.08);
  padding: 4px 12px;
  border-radius: 6px;
  border: 1px solid rgba(0, 212, 255, 0.2);
}
.nj-card-date {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--text-dim);
  opacity: 0.8;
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
  gap: 0.3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  padding-bottom: 0.85rem;
}
.nj-meta-item { display: flex; align-items: flex-start; gap: 6px; }
.nj-meta-label { color: rgba(255,255,255,0.45); min-width: 55px; font-family: var(--font-mono); font-size: 0.7rem; }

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
`;

function getResumeUrl(url?: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
  const envUrl = (import.meta.env.VITE_API_BASE || import.meta.env.VITE_API_URL || '').trim();
  if (!envUrl) return url;
  const cleanBase = envUrl.replace(/\/+$/, '').replace(/\/api\/?$/, '');
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${cleanBase}${cleanPath}`;
}

export default function NewJoiners() {
  const [requests, setRequests] = useState<JoinRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [recruitmentOpen, setRecruitmentOpen] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    Promise.all([
      fetchJoinRequests().then(d => setRequests(d as JoinRequest[])).catch(() => []),
      fetchRecruitmentStatus().then(s => setRecruitmentOpen(s.isOpen !== false)).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  const handleToggleStatus = async () => {
    const nextState = !recruitmentOpen;
    setStatusLoading(true);
    setStatusMessage('');
    try {
      const res = await updateRecruitmentStatus(nextState);
      setRecruitmentOpen(nextState);
      setStatusMessage(res.message || `Recruitment is now ${nextState ? 'OPEN' : 'CLOSED'}`);
      setTimeout(() => setStatusMessage(''), 4000);
    } catch {
      setStatusMessage('Failed to update recruitment status. Please try again.');
    } finally {
      setStatusLoading(false);
    }
  };

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filtered = requests.filter(r => {
    const s = search.toLowerCase();
    const reasonText = r.interestReason || r.reason || '';
    return (
      r.name.toLowerCase().includes(s) ||
      r.email.toLowerCase().includes(s) ||
      (r.phone && r.phone.toLowerCase().includes(s)) ||
      (r.branch && r.branch.toLowerCase().includes(s)) ||
      (r.team && r.team.toLowerCase().includes(s)) ||
      (r.skills && r.skills.toLowerCase().includes(s)) ||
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
          <p className="nj-subtitle">Review applications, examine resumes, and control the recruitment status.</p>
        </div>
        <input
          type="text"
          className="nj-search-input"
          placeholder="Search by name, email, skills, team..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Recruitment Status Control Bar */}
      <div className="nj-status-bar">
        <div className="nj-status-info">
          <div className={`nj-status-badge ${recruitmentOpen ? 'open' : 'closed'}`}>
            <span className="nj-status-dot" />
            <span>RECRUITMENT STATUS: {recruitmentOpen ? 'OPEN' : 'CLOSED'}</span>
          </div>
          <span className="nj-fee-pill">Intake Fee: ₹650 / member</span>
          {statusMessage && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--cyan)' }}>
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
            ? '✕ Close Recruitment'
            : '✓ Reopen Recruitment'}
        </button>
      </div>

      {loading && <Loader />}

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

            return (
              <div key={r._id} className="nj-card">
                <div className="nj-card-top">
                  <span className="nj-card-team">{r.team || 'General'}</span>
                  <span className="nj-card-date">{dateStr}</span>
                </div>

                <div>
                  <h2 className="nj-card-name">{r.name}</h2>
                  <div className="nj-card-meta">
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
                      <span style={{ color: '#fff' }}>{r.year}</span>
                    </div>
                    {r.branch && (
                      <div className="nj-meta-item">
                        <span className="nj-meta-label">Branch:</span>
                        <span style={{ color: '#fff' }}>{r.branch}</span>
                      </div>
                    )}
                    {r.skills && (
                      <div className="nj-meta-item">
                        <span className="nj-meta-label">Skills:</span>
                        <span style={{ color: '#00d4ff' }}>{r.skills}</span>
                      </div>
                    )}
                  </div>
                </div>

                {reasonText && (
                  <div className="nj-card-reason">
                    <span className="nj-reason-title">Team Interest / Statement:</span>
                    <p className={`nj-reason-text ${!isExp ? 'nj-reason-collapsed' : ''}`}>
                      {reasonText}
                    </p>
                    {reasonText.length > 90 && (
                      <button className="nj-expand-btn" onClick={() => toggleExpand(r._id)}>
                        {isExp ? 'Show Less ▴' : 'Read Full Statement ▾'}
                      </button>
                    )}
                  </div>
                )}

                {r.resumeUrl ? (
                  <a
                    href={getResumeUrl(r.resumeUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nj-resume-btn"
                  >
                    <span>📄 View Resume ({r.resumeName || 'Document'}) ↗</span>
                  </a>
                ) : (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'rgba(232,240,255,0.45)', marginTop: '0.5rem' }}>
                    📄 No resume attached (legacy application)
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
