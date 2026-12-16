import { useEffect, useState } from 'react';
import Loader from '../../components/Loader';
import { getBadges, assignBadge, deleteBadge, clearAllBadges } from '../../services/badgeService';
import axiosInstance from '../../services/axiosInstance';
import { getBadgeIcon, cleanBadgeLabel } from '../../utils/badgeIcons';
import type { Badge, BadgeType } from '../../types/badge';
import type { TeamMember } from '../../types';

const css = `
.bm-wrap { display:flex; flex-direction:column; gap:1.4rem; max-width:1200px; margin:0 auto; padding-bottom:3rem; }
.bm-header { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; background:rgba(3,8,28,.7); border:1px solid var(--border); border-radius:12px; padding:1.2rem 1.5rem; }
.bm-title { font-family:var(--font-display); font-size:1.6rem; font-weight:900; color:#fff; text-transform:uppercase; text-shadow:0 0 10px rgba(0,212,255,.25); }
.bm-sub { color:var(--text-dim); font-size:.88rem; margin-top:.2rem; }

/* Badge Category Overview Cards */
.bm-cards { display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:1rem; }
.bm-card { background:rgba(1,2,8,.7); border:1px solid var(--border); border-radius:10px; padding:1.2rem; display:flex; flex-direction:column; gap:.4rem; box-shadow:0 4px 20px rgba(0,0,0,.25); }
.bm-card-val { font-family:var(--font-display); font-size:1.8rem; font-weight:900; color:var(--accent); }
.bm-card-lbl { font-family:var(--font-mono); font-size:.72rem; letter-spacing:.08em; text-transform:uppercase; color:var(--text-dim); }

/* Form & Table */
.bm-section { background:rgba(3,8,28,.65); border:1px solid var(--border); border-radius:10px; overflow:hidden; }
.bm-section-head { padding:1rem 1.25rem; border-bottom:1px solid var(--border); background:rgba(1,2,8,.4); display:flex; justify-content:space-between; align-items:center; }
.bm-section-title { font-family:var(--font-display); font-size:.92rem; font-weight:800; color:#fff; text-transform:uppercase; letter-spacing:.06em; }
.bm-section-body { padding:1.25rem; display:flex; flex-direction:column; gap:1rem; }

.bm-row { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
.bm-field { display:flex; flex-direction:column; gap:.35rem; }
.bm-lbl { font-family:var(--font-mono); font-size:.68rem; letter-spacing:.12em; text-transform:uppercase; color:rgba(232,240,255,.55); }
.bm-inp, .bm-select { width:100%; background:rgba(1,2,8,.62); border:1px solid rgba(0,212,255,.16); border-radius:8px; padding:.68rem .85rem; color:#fff; font-family:var(--font-body); font-size:.9rem; outline:none; }
.bm-select option { background:#010208; color:#fff; }

.badge-table { width:100%; border-collapse:collapse; }
.badge-table th, .badge-table td { padding:.8rem 1rem; text-align:left; border-bottom:1px solid rgba(0,212,255,.12); font-size:.86rem; }
.badge-table th { font-family:var(--font-mono); font-size:.68rem; color:var(--accent); letter-spacing:.1em; text-transform:uppercase; background:rgba(1,2,8,.5); }
.badge-table tr:hover td { background:rgba(0,212,255,.03); }

.t-badge-pill { font-family:var(--font-mono); font-size:.7rem; font-weight:700; padding:.22rem .65rem; border-radius:4px; text-transform:uppercase; display:inline-flex; align-items:center; gap:6px; border:1px solid currentColor; }
.t-badge-pill.future-builder { color:#00d4ff; border-color:rgba(0,212,255,.4); background:rgba(0,212,255,.1); }
.t-badge-pill.event-architect { color:#a078ff; border-color:rgba(160,120,255,.4); background:rgba(160,120,255,.1); }
.t-badge-pill.innovation-builder { color:#00ffa0; border-color:rgba(0,255,160,.4); background:rgba(0,255,160,.1); }
.t-badge-pill.top-performer { color:#ffd200; border-color:rgba(255,210,0,.4); background:rgba(255,210,0,.1); }
.t-badge-pill.hall-of-innovators { color:#ff8200; border-color:rgba(255,130,0,.4); background:rgba(255,130,0,.15); text-shadow:0 0 6px rgba(255,130,0,.5); }

.btn-primary, .btn-secondary, .btn-danger { display:inline-flex; align-items:center; justify-content:center; gap:8px; border-radius:8px; font-family:var(--font-display); font-size:.76rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; cursor:pointer; transition:all .2s; }
.btn-primary:disabled, .btn-secondary:disabled, .btn-danger:disabled { opacity:.5; cursor:not-allowed; }
.btn-primary { padding:.68rem 1.2rem; background:var(--accent); border:0; color:#010208; }
.btn-secondary { padding:.62rem 1rem; background:transparent; border:1px solid rgba(232,240,255,.16); color:var(--text-dim); }
.btn-danger { padding:.42rem .7rem; background:transparent; border:1px solid rgba(255,80,80,.25); color:#ff5050; font-family:var(--font-mono); font-size:.66rem; }
.btn-danger:hover { background:rgba(255,80,80,.08); }
@media(max-width:768px){.bm-row{grid-template-columns:1fr;}}
`;

export default function BadgesManagement() {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [mutating, setMutating] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [customName, setCustomName] = useState('');
  const [selectedBadgeType, setSelectedBadgeType] = useState<BadgeType>('future-builder');
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const loadData = async (isInitial = false) => {
    if (isInitial) setLoading(true);
    else setRefreshing(true);
    try {
      const [badgesRes, membersRes] = await Promise.allSettled([
        getBadges(),
        axiosInstance.get('/members').then(res => res.data as TeamMember[]),
      ]);

      const errors: string[] = [];
      if (badgesRes.status === 'fulfilled') {
        setBadges(Array.isArray(badgesRes.value) ? badgesRes.value : []);
      } else {
        errors.push(badgesRes.reason instanceof Error ? badgesRes.reason.message : 'Failed to load badges.');
      }

      if (membersRes.status === 'fulfilled') {
        setMembers(Array.isArray(membersRes.value) ? membersRes.value : []);
      } else {
        errors.push(membersRes.reason instanceof Error ? membersRes.reason.message : 'Failed to load team roster.');
      }

      if (errors.length > 0) {
        setMessage({ text: errors.join(' '), type: 'error' });
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void loadData(true);
  }, []);

  const handleAssign = async () => {
    if (mutating) return;
    if (!selectedMemberId && !customName.trim()) {
      setMessage({ text: 'Please select a member from roster OR type a member name.', type: 'error' });
      return;
    }

    setMutating(true);
    try {
      await assignBadge({
        memberId: selectedMemberId || undefined,
        memberName: customName.trim() || undefined,
        badgeType: selectedBadgeType,
      });
      setMessage({ text: 'Badge assigned successfully!', type: 'success' });
      setSelectedMemberId('');
      setCustomName('');
      await loadData(false);
    } catch (err: unknown) {
      const errMsg = err instanceof Error && err.message ? err.message : 'Failed to assign badge.';
      setMessage({ text: errMsg, type: 'error' });
    } finally {
      setMutating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (mutating) return;
    if (!window.confirm('Remove this badge assignment?')) return;
    setMutating(true);
    try {
      await deleteBadge(id);
      setMessage({ text: 'Badge removed.', type: 'success' });
      await loadData(false);
    } catch (err: unknown) {
      const errMsg = err instanceof Error && err.message ? err.message : 'Failed to remove badge.';
      setMessage({ text: errMsg, type: 'error' });
    } finally {
      setMutating(false);
    }
  };

  const handleClearAll = async () => {
    if (mutating) return;
    if (!window.confirm('Are you sure you want to clear ALL badge assignments?')) return;
    setMutating(true);
    try {
      await clearAllBadges();
      setMessage({ text: 'All badges cleared.', type: 'success' });
      await loadData(false);
    } catch (err: unknown) {
      const errMsg = err instanceof Error && err.message ? err.message : 'Failed to clear badges.';
      setMessage({ text: errMsg, type: 'error' });
    } finally {
      setMutating(false);
    }
  };

  if (loading) return <Loader fullScreen={false} />;

  // Counts for cards
  const counts = {
    'future-builder': badges.filter(b => b.badgeType === 'future-builder').length,
    'event-architect': badges.filter(b => b.badgeType === 'event-architect').length,
    'innovation-builder': badges.filter(b => b.badgeType === 'innovation-builder').length,
    'top-performer': badges.filter(b => b.badgeType === 'top-performer').length,
    'hall-of-innovators': badges.filter(b => b.badgeType === 'hall-of-innovators').length,
  };

  return (
    <>
      <style>{css}</style>
      <div className="bm-wrap">
        {/* Header */}
        <div className="bm-header">
          <div>
            <div className="bm-title">Badge Management</div>
            <div className="bm-sub">Assign achievement badges to TRS club members & leaders</div>
          </div>
          <div style={{ display: 'flex', gap: '.75rem' }}>
            <button type="button" className="btn-secondary" onClick={() => void loadData(false)} disabled={refreshing || mutating}>
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            <button type="button" className="btn-danger" onClick={handleClearAll} disabled={mutating || badges.length === 0}>
              Clear All Badges
            </button>
          </div>
        </div>

        {message && (
          <div
            style={{
              padding: '.75rem 1rem',
              borderRadius: 8,
              fontSize: '.85rem',
              background: message.type === 'error' ? 'rgba(255,80,80,.1)' : 'rgba(0,255,160,.1)',
              border: `1px solid ${message.type === 'error' ? 'rgba(255,80,80,.3)' : 'rgba(0,255,160,.3)'}`,
              color: message.type === 'error' ? '#ff5050' : '#00ffa0',
            }}
          >
            {message.text}
          </div>
        )}

        {/* Category Cards */}
        <div className="bm-cards">
          <div className="bm-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="bm-card-val" style={{ color: '#00d4ff' }}>{counts['future-builder']}</div>
              <span style={{ color: '#00d4ff', opacity: 0.85 }}>{getBadgeIcon('future-builder', 20)}</span>
            </div>
            <div className="bm-card-lbl">Future Builders</div>
          </div>
          <div className="bm-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="bm-card-val" style={{ color: '#a078ff' }}>{counts['event-architect']}</div>
              <span style={{ color: '#a078ff', opacity: 0.85 }}>{getBadgeIcon('event-architect', 20)}</span>
            </div>
            <div className="bm-card-lbl">Event Architects</div>
          </div>
          <div className="bm-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="bm-card-val" style={{ color: '#00ffa0' }}>{counts['innovation-builder']}</div>
              <span style={{ color: '#00ffa0', opacity: 0.85 }}>{getBadgeIcon('innovation-builder', 20)}</span>
            </div>
            <div className="bm-card-lbl">Innovation Builders</div>
          </div>
          <div className="bm-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="bm-card-val" style={{ color: '#ffd200' }}>{counts['top-performer']}</div>
              <span style={{ color: '#ffd200', opacity: 0.85 }}>{getBadgeIcon('top-performer', 20)}</span>
            </div>
            <div className="bm-card-lbl">Top Performers</div>
          </div>
          <div className="bm-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="bm-card-val" style={{ color: '#ff8200' }}>{counts['hall-of-innovators']}</div>
              <span style={{ color: '#ff8200', opacity: 0.85 }}>{getBadgeIcon('hall-of-innovators', 20)}</span>
            </div>
            <div className="bm-card-lbl">Hall of Innovators</div>
          </div>
        </div>

        {/* Assign Form */}
        <section className="bm-section">
          <div className="bm-section-head">
            <div className="bm-section-title">Assign New Badge</div>
          </div>
          <div className="bm-section-body">
            <div className="bm-row">
              <div className="bm-field">
                <label className="bm-lbl">Select Member (Roster)</label>
                <select
                  className="bm-select"
                  value={selectedMemberId}
                  onChange={e => {
                    setSelectedMemberId(e.target.value);
                    if (e.target.value) setCustomName('');
                  }}
                >
                  <option value="">-- Choose Member --</option>
                  {members.map(m => (
                    <option key={m._id} value={m._id}>
                      {m.name} ({m.role || m.division || 'Member'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="bm-field">
                <label className="bm-lbl">Or Enter Custom Name</label>
                <input
                  className="bm-inp"
                  placeholder="e.g. Alex Johnson"
                  value={customName}
                  onChange={e => {
                    setCustomName(e.target.value);
                    if (e.target.value) setSelectedMemberId('');
                  }}
                />
              </div>
            </div>

            <div className="bm-field" style={{ marginTop: '.5rem' }}>
              <label className="bm-lbl">Badge Type</label>
              <select className="bm-select" value={selectedBadgeType} onChange={e => setSelectedBadgeType(e.target.value as BadgeType)}>
                <option value="future-builder">Future Builder</option>
                <option value="event-architect">Event Architect</option>
                <option value="innovation-builder">Innovation Builder</option>
                <option value="top-performer">Top Performer</option>
                <option value="hall-of-innovators">Hall of Innovators</option>
              </select>
            </div>

            <div style={{ marginTop: '1rem' }}>
              <button type="button" className="btn-primary" onClick={handleAssign} disabled={mutating}>
                {mutating ? 'Saving...' : 'Assign Badge'}
              </button>
            </div>
          </div>
        </section>

        {/* Badges Table */}
        <section className="bm-section">
          <div className="bm-section-head">
            <div className="bm-section-title">Assigned Badges ({badges.length})</div>
          </div>
          <div className="bm-section-body">
            {!badges.length ? (
              <div style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '1.5rem 0' }}>
                No badges assigned yet. Assign your first badge above!
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="badge-table">
                  <thead>
                    <tr>
                      <th>Member Name</th>
                      <th>Badge Awarded</th>
                      <th>Assigned Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {badges.map(b => (
                      <tr key={b._id}>
                        <td>
                          <strong style={{ color: '#fff' }}>{b.memberName}</strong>
                        </td>
                        <td>
                          <span className={`t-badge-pill ${b.badgeType}`}>
                            {getBadgeIcon(b.badgeType, 12)}
                            <span>{cleanBadgeLabel(b.badgeLabel, b.badgeType)}</span>
                          </span>
                        </td>
                        <td style={{ color: 'var(--text-dim)', fontSize: '.78rem' }}>
                          {new Date(b.assignedAt).toLocaleDateString()}
                        </td>
                        <td>
                          <button type="button" className="btn-danger" onClick={() => handleDelete(b._id)} disabled={mutating}>
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
