import { useEffect, useState } from 'react';
import { fetchJoinRequests } from '../../services/website/websiteService';
import Loader from '../../components/Loader';

interface JoinRequest {
  _id: string;
  name: string;
  email: string;
  phone: string;
  year: string;
  branch?: string;
  team?: string;
  reason?: string;
  createdAt: string;
}

const css = `
.nj-root { display: flex; flex-direction: column; gap: 2.2rem; }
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
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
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

.nj-card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; }
.nj-card-team {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--accent);
  background: rgba(0, 212, 255, 0.08);
  padding: 3px 10px;
  border-radius: 4px;
  border: 1px solid rgba(0, 212, 255, 0.15);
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
  font-size: 0.82rem;
  color: var(--text-dim);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding-bottom: 0.75rem;
}
.nj-meta-item { display: flex; align-items: center; gap: 6px; }
.nj-meta-label { color: rgba(255,255,255,0.4); min-width: 50px; font-family: var(--font-mono); font-size: 0.7rem; }

.nj-card-reason { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
.nj-reason-title {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.45);
}
.nj-reason-text {
  font-size: 0.9rem;
  color: rgba(232, 240, 255, 0.8);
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
`;

export default function NewJoiners() {
  const [requests, setRequests] = useState<JoinRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchJoinRequests()
      .then(d => setRequests(d as JoinRequest[]))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filtered = requests.filter(r => {
    const s = search.toLowerCase();
    return (
      r.name.toLowerCase().includes(s) ||
      r.email.toLowerCase().includes(s) ||
      (r.phone && r.phone.toLowerCase().includes(s)) ||
      (r.branch && r.branch.toLowerCase().includes(s)) ||
      (r.team && r.team.toLowerCase().includes(s))
    );
  });

  return (
    <div className="nj-root">
      <style>{css}</style>
      
      <div className="nj-header">
        <div>
          <h1 className="nj-title">New Joiners</h1>
          <p className="nj-subtitle">Review applications and contact details submitted via the Join TRS form.</p>
        </div>
        <input
          type="text"
          className="nj-search-input"
          placeholder="Search applicants..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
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
            return (
              <div key={r._id} className="nj-card">
                <div className="nj-card-top">
                  <span className="nj-card-team">{r.team || 'Unspecified'}</span>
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
                  </div>
                </div>

                {r.reason && (
                  <div className="nj-card-reason">
                    <span className="nj-reason-title">Statement of Interest:</span>
                    <p className={`nj-reason-text ${!isExp ? 'nj-reason-collapsed' : ''}`}>
                      {r.reason}
                    </p>
                    {r.reason.length > 100 && (
                      <button className="nj-expand-btn" onClick={() => toggleExpand(r._id)}>
                        {isExp ? 'Show Less ▴' : 'Read More ▾'}
                      </button>
                    )}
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
