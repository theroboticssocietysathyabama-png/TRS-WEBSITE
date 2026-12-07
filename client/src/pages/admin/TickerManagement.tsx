import { useEffect, useState } from 'react';
import Loader from '../../components/Loader';
import { getAllTickers, createTicker, updateTicker, toggleTickerStatus, deleteTicker } from '../../services/tickerService';
import type { TickerItem, TickerItemPayload, TickerType } from '../../types/ticker';
import TickerBar from '../../components/TickerBar';

const css = `
.tm-wrap { display:flex; flex-direction:column; gap:1.4rem; max-width:1200px; margin:0 auto; padding-bottom:3rem; }
.tm-header { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; background:rgba(3,8,28,.7); border:1px solid var(--border); border-radius:12px; padding:1.2rem 1.5rem; }
.tm-title { font-family:var(--font-display); font-size:1.6rem; font-weight:900; color:#fff; text-transform:uppercase; text-shadow:0 0 10px rgba(0,212,255,.25); }
.tm-sub { color:var(--text-dim); font-size:.88rem; margin-top:.2rem; }

.tm-section { background:rgba(3,8,28,.65); border:1px solid var(--border); border-radius:10px; overflow:hidden; }
.tm-section-head { padding:1rem 1.25rem; border-bottom:1px solid var(--border); background:rgba(1,2,8,.4); display:flex; justify-content:space-between; align-items:center; }
.tm-section-title { font-family:var(--font-display); font-size:.92rem; font-weight:800; color:#fff; text-transform:uppercase; letter-spacing:.06em; }
.tm-section-body { padding:1.25rem; display:flex; flex-direction:column; gap:1rem; }

.tm-row { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
.tm-row.g3 { grid-template-columns:repeat(3, 1fr); }
.tm-field { display:flex; flex-direction:column; gap:.35rem; }
.tm-field.full { grid-column:1 / -1; }
.tm-lbl { font-family:var(--font-mono); font-size:.68rem; letter-spacing:.12em; text-transform:uppercase; color:rgba(232,240,255,.55); }
.tm-inp, .tm-select { width:100%; background:rgba(1,2,8,.62); border:1px solid rgba(0,212,255,.16); border-radius:8px; padding:.68rem .85rem; color:#fff; font-family:var(--font-body); font-size:.9rem; outline:none; }
.tm-select option { background:#010208; color:#fff; }

.ticker-table { width:100%; border-collapse:collapse; }
.ticker-table th, .ticker-table td { padding:.8rem 1rem; text-align:left; border-bottom:1px solid rgba(0,212,255,.12); font-size:.86rem; }
.ticker-table th { font-family:var(--font-mono); font-size:.68rem; color:var(--accent); letter-spacing:.1em; text-transform:uppercase; background:rgba(1,2,8,.5); }
.ticker-table tr:hover td { background:rgba(0,212,255,.03); }

.type-chip { font-family:var(--font-mono); font-size:.64rem; font-weight:700; padding:.2rem .5rem; border-radius:4px; text-transform:uppercase; display:inline-block; border:1px solid currentColor; }
.type-chip.event { color:#00d4ff; border-color:rgba(0,212,255,.4); background:rgba(0,212,255,.1); }
.type-chip.achievement { color:#ffd200; border-color:rgba(255,210,0,.4); background:rgba(255,210,0,.1); }
.type-chip.recruitment { color:#a078ff; border-color:rgba(160,120,255,.4); background:rgba(160,120,255,.1); }
.type-chip.performer { color:#ff8200; border-color:rgba(255,130,0,.4); background:rgba(255,130,0,.1); }
.type-chip.announcement { color:#00ffa0; border-color:rgba(0,255,160,.4); background:rgba(0,255,160,.1); }
.type-chip.blog { color:#ff55aa; border-color:rgba(255,85,170,.4); background:rgba(255,85,170,.1); }

.status-badge { display:inline-flex; align-items:center; gap:6px; cursor:pointer; font-family:var(--font-mono); font-size:.72rem; }
.status-dot { width:8px; height:8px; border-radius:50%; }
.status-dot.on { background:#00ffaa; box-shadow:0 0 8px #00ffaa; }
.status-dot.off { background:#646478; }

.btn-primary, .btn-secondary, .btn-danger, .btn-success { display:inline-flex; align-items:center; justify-content:center; gap:8px; border-radius:8px; font-family:var(--font-display); font-size:.76rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; cursor:pointer; transition:all .2s; }
.btn-primary { padding:.68rem 1.2rem; background:var(--accent); border:0; color:#010208; }
.btn-secondary { padding:.62rem 1rem; background:transparent; border:1px solid rgba(232,240,255,.16); color:var(--text-dim); }
.btn-danger { padding:.42rem .7rem; background:transparent; border:1px solid rgba(255,80,80,.25); color:#ff5050; font-family:var(--font-mono); font-size:.66rem; }
.btn-danger:hover { background:rgba(255,80,80,.08); }
.btn-success { padding:.42rem .7rem; background:rgba(0,255,160,.1); border:1px solid rgba(0,255,160,.3); color:#00ffa0; font-family:var(--font-mono); font-size:.66rem; }
.btn-success:hover { background:rgba(0,255,160,.2); }

@media(max-width:768px){.tm-row,.tm-row.g3{grid-template-columns:1fr;}}
`;

export default function TickerManagement() {
  const [tickers, setTickers] = useState<TickerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTicker, setEditingTicker] = useState<Partial<TickerItemPayload> & { _id?: string } | null>(null);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const loadData = () => {
    setLoading(true);
    getAllTickers()
      .then(setTickers)
      .catch(() => setMessage({ text: 'Failed to load tickers list.', type: 'error' }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSave = async () => {
    if (!editingTicker || !editingTicker.title?.trim()) {
      setMessage({ text: 'Ticker title is required.', type: 'error' });
      return;
    }

    try {
      if (editingTicker._id) {
        await updateTicker(editingTicker._id, editingTicker);
        setMessage({ text: 'Ticker item updated successfully!', type: 'success' });
      } else {
        await createTicker(editingTicker as TickerItemPayload);
        setMessage({ text: 'New ticker item created!', type: 'success' });
      }
      setEditingTicker(null);
      loadData();
    } catch (err: unknown) {
      const errMsg = err instanceof Error && err.message ? err.message : 'Failed to save ticker item.';
      setMessage({ text: errMsg, type: 'error' });
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await toggleTickerStatus(id);
      loadData();
    } catch (err: unknown) {
      const errMsg = err instanceof Error && err.message ? err.message : 'Failed to toggle status.';
      setMessage({ text: errMsg, type: 'error' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this ticker item?')) return;
    try {
      await deleteTicker(id);
      setMessage({ text: 'Ticker item deleted.', type: 'success' });
      loadData();
    } catch (err: unknown) {
      const errMsg = err instanceof Error && err.message ? err.message : 'Failed to delete ticker item.';
      setMessage({ text: errMsg, type: 'error' });
    }
  };

  if (loading) return <Loader fullScreen={false} />;

  return (
    <>
      <style>{css}</style>
      <div className="tm-wrap">
        {/* Header */}
        <div className="tm-header">
          <div>
            <div className="tm-title">Homepage Ticker Manager</div>
            <div className="tm-sub">Manage active horizontal scrolling ticker updates on the website</div>
          </div>
          <button
            className="btn-primary"
            onClick={() =>
              setEditingTicker({
                type: 'announcement',
                title: '',
                priority: 5,
                desc: '',
                link: '',
                enabled: true,
              })
            }
          >
            + Add Ticker Item
          </button>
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

        {/* Live Preview Bar */}
        <section className="tm-section">
          <div className="tm-section-head">
            <div className="tm-section-title">Live Ticker Preview</div>
          </div>
          <div style={{ padding: '0.5rem' }}>
            <TickerBar />
          </div>
        </section>

        {/* Edit Modal / Form */}
        {editingTicker && (
          <section className="tm-section">
            <div className="tm-section-head">
              <div className="tm-section-title">{editingTicker._id ? 'Edit Ticker Item' : 'New Ticker Item'}</div>
            </div>
            <div className="tm-section-body">
              <div className="tm-row g3">
                <div className="tm-field">
                  <label className="tm-lbl">Category</label>
                  <select
                    className="tm-select"
                    value={editingTicker.type || 'announcement'}
                    onChange={e => setEditingTicker({ ...editingTicker, type: e.target.value as TickerType })}
                  >
                    <option value="event">Event</option>
                    <option value="achievement">Achievement</option>
                    <option value="recruitment">Recruitment</option>
                    <option value="performer">Top Performer</option>
                    <option value="announcement">Announcement</option>
                    <option value="blog">Blog Highlight</option>
                  </select>
                </div>
                <div className="tm-field">
                  <label className="tm-lbl">Title</label>
                  <input
                    className="tm-inp"
                    placeholder="e.g. ROBO-STORM 2026"
                    value={editingTicker.title || ''}
                    onChange={e => setEditingTicker({ ...editingTicker, title: e.target.value })}
                  />
                </div>
                <div className="tm-field">
                  <label className="tm-lbl">Priority (1 = Highest)</label>
                  <input
                    className="tm-inp"
                    type="number"
                    min={1}
                    max={10}
                    value={editingTicker.priority ?? 5}
                    onChange={e => setEditingTicker({ ...editingTicker, priority: Number(e.target.value) })}
                  />
                </div>
                <div className="tm-field full">
                  <label className="tm-lbl">Short Description</label>
                  <input
                    className="tm-inp"
                    placeholder="Brief details shown in scrolling ticker banner"
                    value={editingTicker.desc || ''}
                    onChange={e => setEditingTicker({ ...editingTicker, desc: e.target.value })}
                  />
                </div>
                <div className="tm-field">
                  <label className="tm-lbl">Link (Optional)</label>
                  <input
                    className="tm-inp"
                    placeholder="https://..."
                    value={editingTicker.link || ''}
                    onChange={e => setEditingTicker({ ...editingTicker, link: e.target.value })}
                  />
                </div>
                <div className="tm-field">
                  <label className="tm-lbl">Status</label>
                  <select
                    className="tm-select"
                    value={editingTicker.enabled ? '1' : '0'}
                    onChange={e => setEditingTicker({ ...editingTicker, enabled: e.target.value === '1' })}
                  >
                    <option value="1">Enabled</option>
                    <option value="0">Disabled</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '.75rem', marginTop: '1rem' }}>
                <button className="btn-primary" onClick={handleSave}>
                  Save Item
                </button>
                <button className="btn-secondary" onClick={() => setEditingTicker(null)}>
                  Cancel
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Ticker Table */}
        <section className="tm-section">
          <div className="tm-section-head">
            <div className="tm-section-title">All Ticker Items ({tickers.length})</div>
          </div>
          <div className="tm-section-body">
            {!tickers.length ? (
              <div style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '1.5rem 0' }}>
                No ticker items found. Click "+ Add Ticker Item" above to add one!
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="ticker-table">
                  <thead>
                    <tr>
                      <th>Priority</th>
                      <th>Category</th>
                      <th>Title & Description</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tickers.map(item => (
                      <tr key={item._id}>
                        <td>
                          <strong style={{ color: 'var(--accent)' }}>#{item.priority}</strong>
                        </td>
                        <td>
                          <span className={`type-chip ${item.type}`}>{item.type}</span>
                        </td>
                        <td>
                          <div style={{ fontWeight: 700, color: '#fff' }}>{item.title}</div>
                          <div style={{ fontSize: '.78rem', color: 'var(--text-dim)' }}>{item.desc || 'No description'}</div>
                        </td>
                        <td>
                          <span className="status-badge" onClick={() => handleToggle(item._id)}>
                            <span className={`status-dot ${item.enabled ? 'on' : 'off'}`}></span>
                            {item.enabled ? 'Enabled' : 'Disabled'}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '.5rem' }}>
                            <button className="btn-success" onClick={() => setEditingTicker(item)}>
                              Edit
                            </button>
                            <button className="btn-danger" onClick={() => handleDelete(item._id)}>
                              Delete
                            </button>
                          </div>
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
