import { useEffect, useState } from 'react';
import { getEvents, addEvent, editEvent, delEvent } from '../../services/admin/eventService';
import type { ClubEvent } from '../../types';
import Loader from '../../components/Loader';

const css = `
.ev { display:flex; flex-direction:column; gap:2rem; }
.ev-header { display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:1.25rem; }
.ev-title { 
  font-family: var(--font-display);
  font-size: 1.6rem; 
  font-weight: 900; 
  color: #fff; 
  letter-spacing: -0.01em; 
  text-transform: uppercase;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.25);
}
.ev-sub { 
  font-family: var(--font-body);
  font-size: .95rem; 
  color: var(--text-dim); 
  margin-top: .3rem; 
}

/* Cards */
.ev-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%, 280px),1fr)); gap:1.25rem; }
.ev-card {
  background: rgba(3, 8, 28, 0.65); 
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border); 
  border-radius: 16px;
  padding: 1.5rem; 
  display: flex; 
  flex-direction: column; 
  gap: 1rem;
  box-shadow: 0 8px 32px rgba(0,0,0,.4);
  transition: all .28s cubic-bezier(0.22,1,0.36,1);
  animation: ev-up .4s both;
  position: relative;
}
.ev-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.3), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.ev-card:hover::before { opacity: 1; }
.ev-card:hover { 
  border-color: rgba(0,212,255,0.35); 
  box-shadow: 0 12px 40px rgba(0,0,0,.5), 0 0 20px rgba(0,212,255,0.12); 
  transform: translateY(-4px); 
}
@keyframes ev-up{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;}}

.ev-card-top { display:flex; align-items:flex-start; justify-content:space-between; gap:.75rem; }
.ev-card-title { 
  font-family: var(--font-display);
  font-weight: 700; 
  color: #fff; 
  font-size: .95rem; 
  line-height: 1.4; 
  letter-spacing: 0.02em;
}
.ev-card-meta { display:flex; flex-direction:column; gap:.45rem; }
.ev-meta-row { 
  display:flex; 
  align-items:center; 
  gap:.65rem; 
  font-size:.82rem; 
  color: var(--text-dim); 
}
.ev-meta-row svg { width:14px; height:14px; flex-shrink:0; color: rgba(0, 212, 255, 0.5); }
.ev-card-desc { 
  font-size:.86rem; 
  color: rgba(232,240,255,0.6); 
  line-height:1.6; 
  display:-webkit-box; 
  -webkit-line-clamp:2; 
  -webkit-box-orient:vertical; 
  overflow:hidden; 
}
.ev-card-footer { 
  display:flex; 
  align-items:center; 
  justify-content:flex-end; 
  gap:.6rem; 
  padding-top:1rem; 
  border-top: 1px solid var(--border); 
  margin-top:auto; 
}

/* Empty state */
.ev-empty { 
  padding: 5rem 2rem; 
  text-align: center; 
  background: rgba(3, 8, 28, 0.45); 
  border: 1px dashed var(--border2); 
  border-radius: 16px; 
}
.ev-empty-icon { width:48px; height:48px; margin:0 auto 1.25rem; color: rgba(0, 212, 255, 0.25); }
.ev-empty-icon svg { width:48px; height:48px; }
.ev-empty-title { 
  font-family: var(--font-display);
  font-size: 1rem; 
  font-weight: 700; 
  color: #fff; 
  margin-bottom:.4rem; 
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.ev-empty-sub { 
  font-size:.88rem; 
  color: var(--text-dim); 
}

/* Buttons */
.btn-primary { 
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
.btn-primary svg { width:14px; height:14px; }

.btn-secondary { 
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
.btn-secondary:hover { 
  background: rgba(232, 240, 255, 0.05); 
  border-color: rgba(232, 240, 255, 0.3); 
  color: #fff; 
}

.btn-danger { 
  display:inline-flex; 
  align-items:center; 
  gap:6px; 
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
.btn-danger:hover { 
  background:rgba(255,80,80,.1); 
  border-color:#ff5050; 
  box-shadow: 0 0 10px rgba(255,80,80,0.15);
}

.btn-edit { 
  display:inline-flex; 
  align-items:center; 
  gap:6px; 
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
.btn-edit:hover { 
  background:rgba(0, 212, 255, 0.08); 
  border-color: var(--accent); 
  color:#fff; 
}

/* Modal */
.ev-modal-bg { 
  position:fixed; 
  inset:0; 
  z-index:200; 
  background:rgba(1,2,8,.75); 
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display:flex; 
  align-items:center; 
  justify-content:center; 
  padding:1rem; 
  animation:ev-fade .22s ease-out; 
}
@keyframes ev-fade{from{opacity:0;}to{opacity:1;}}
.ev-modal { 
  background: rgba(3, 8, 28, 0.95); 
  border:1px solid rgba(0, 212, 255, 0.22); 
  border-radius:18px; 
  width:100%; 
  max-width:540px; 
  max-height:92vh; 
  overflow-y:auto; 
  padding:2rem; 
  box-shadow:0 24px 60px rgba(0,0,0,.8), 0 0 30px rgba(0, 212, 255, 0.15); 
  animation:ev-up-modal .28s cubic-bezier(0.22, 1, 0.36, 1); 
  position: relative;
}
@keyframes ev-up-modal{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:none;}}

/* Cyber decorative corner for Modal */
.ev-modal::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 16px; height: 16px;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.ev-modal-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.75rem; }
.ev-modal-title { 
  font-family: var(--font-display);
  font-size: 1.05rem; 
  font-weight: 800; 
  color: #fff; 
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.ev-modal-close { 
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
.ev-modal-close:hover { color:#ff5050; background:rgba(255,80,80,0.08); }
.ev-modal-close svg { width:18px; height:18px; }

.ev-form-grid { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
.ev-form-full { grid-column:1/-1; }
.ev-form-field { display:flex; flex-direction:column; gap:.4rem; }
.ev-form-label { 
  font-family: var(--font-mono);
  font-size:.66rem; 
  font-weight:600; 
  letter-spacing:.12em; 
  text-transform:uppercase; 
  color: rgba(232, 240, 255, 0.5); 
}
.ev-form-input { 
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
.ev-form-input:focus { 
  border-color: var(--accent); 
  box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1), 0 0 12px rgba(0, 212, 255, 0.1);
}
.ev-form-input::placeholder { color: rgba(232, 240, 255, 0.25); }
.ev-form-input option { background:#03081c; color: #fff; }

.ev-modal-footer { 
  display:flex; 
  gap:.75rem; 
  justify-content:flex-end; 
  margin-top:2rem; 
  padding-top:1.25rem; 
  border-top:1px solid var(--border); 
}
.ev-form-error {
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

@media(max-width:540px){.ev-form-grid{grid-template-columns:1fr;}}
`;

const emptyForm = { title:'', type:'', category:'Workshop', date:'', time:'', venue:'', desc:'', regLink:'', regClosed:'false' };

export default function EventsManagement() {
  const [events,  setEvents]  = useState<ClubEvent[]>([]);
  const [modal,   setModal]   = useState(false);
  const [editId,  setEditId]  = useState<string|null>(null);
  const [form,    setForm]    = useState<Record<string,string>>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<{ id: string; title: string } | null>(null);

  const load = async () => {
    try {
      const data = await getEvents();
      setEvents(Array.isArray(data) ? data : []);
      setPageError(null);
    } catch (err: unknown) {
      setPageError(err instanceof Error && err.message ? err.message : 'Failed to load events.');
    }
  };

  useEffect(() => {
    load().finally(() => {
      setPageLoading(false);
    });
  }, []);

  const openNew  = () => { setForm(emptyForm); setEditId(null); setFormError(null); setModal(true); };
  const openEdit = (e: ClubEvent) => {
    setForm({ 
      title:e.title, 
      type:e.type??'', 
      category:e.category??'', 
      date:e.date??'', 
      time:e.time??'', 
      venue:e.venue??'', 
      desc:e.desc??e.description??'', 
      regLink:e.regLink??'',
      regClosed:e.regClosed ? 'true' : 'false'
    });
    setEditId(e._id); 
    setFormError(null);
    setModal(true);
  };
  const save = async () => {
    const trimmedTitle = form.title.trim();
    if (!trimmedTitle) {
      setFormError('Event Title is required.');
      return;
    }
    if (trimmedTitle.length < 3) {
      setFormError('Event Title must be at least 3 characters.');
      return;
    }
    if (!form.date) {
      setFormError('Event Date is required.');
      return;
    }
    if (!form.time.trim()) {
      setFormError('Event Time is required.');
      return;
    }
    if (!form.venue.trim()) {
      setFormError('Event Venue is required.');
      return;
    }
    if (form.regLink.trim() && !/^https?:\/\/.+$/i.test(form.regLink.trim())) {
      setFormError('Registration Link must be a valid URL starting with http:// or https://');
      return;
    }
    const trimmedDesc = form.desc.trim();
    if (!trimmedDesc) {
      setFormError('Event Description is required.');
      return;
    }
    if (trimmedDesc.length < 10) {
      setFormError('Event Description must be at least 10 characters.');
      return;
    }

    setFormError(null);
    setLoading(true);
    try {
      const payload = {
        ...form,
        description: form.desc,
        regClosed: form.regClosed === 'true'
      };
      await (editId ? editEvent(editId, payload) : addEvent(payload));
      setFormError(null);
      setModal(false);
      await load();
    } catch (err: unknown) {
      setFormError(err instanceof Error && err.message ? err.message : 'Failed to save event.');
    } finally { setLoading(false); }
  };
  
  const remove = async (id: string, title: string) => {
    setEventToDelete({ id, title });
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!eventToDelete || deleting) return;
    setDeleting(true);
    try {
      await delEvent(eventToDelete.id);
      setPageError(null);
      await load();
    } catch (err: unknown) {
      setPageError(err instanceof Error && err.message ? err.message : 'Failed to delete event.');
    } finally {
      setDeleting(false);
      setDeleteConfirmOpen(false);
      setEventToDelete(null);
    }
  };

  if (pageLoading) {
    return <Loader fullScreen={false} />;
  }

  return (
    <>
      <style>{css}</style>
      <div className="ev">
        <div className="ev-header">
          <div>
            <div className="ev-title">Events Database</div>
            <div className="ev-sub">{events.length} event{events.length !== 1 ? 's' : ''} listed in system</div>
          </div>
          <button className="btn-primary" onClick={openNew}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Create Event
          </button>
        </div>

        {pageError && (
          <div className="ev-form-error" style={{ marginBottom: '1rem' }}>{pageError}</div>
        )}

        {events.length === 0 ? (
          <div className="ev-empty">
            <div className="ev-empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <div className="ev-empty-title">No events created yet.</div>
            <div className="ev-empty-sub">Create your first event to get started.</div>
          </div>
        ) : (
          <div className="ev-grid">
            {events.map((e, i) => (
              <div key={e._id} className="ev-card" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="ev-card-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="ev-card-title">{e.title}</div>
                  {e.regClosed && (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#ff5050', border: '1px solid rgba(255,80,80,0.3)', background: 'rgba(255,80,80,0.06)', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Closed</span>
                  )}
                </div>
                <div className="ev-card-meta">
                  {e.date && (
                    <div className="ev-meta-row">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      {e.date}{e.time ? ` · ${e.time}` : ''}
                    </div>
                  )}
                  {e.venue && (
                    <div className="ev-meta-row">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {e.venue}
                    </div>
                  )}
                </div>
                {(e.desc || e.description) && (
                  <div className="ev-card-desc">{e.desc || e.description}</div>
                )}
                <div className="ev-card-footer">
                  <button className="btn-edit"   onClick={() => openEdit(e)}>Edit</button>
                  <button className="btn-danger" onClick={() => remove(e._id, e.title)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modal && (
        <div className="ev-modal-bg" onClick={e => { if (e.target === e.currentTarget) setModal(false); }}>
          <div className="ev-modal">
            <div className="ev-modal-header">
              <div className="ev-modal-title">{editId ? 'Edit Event' : 'Create New Event'}</div>
              <button className="ev-modal-close" onClick={() => setModal(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div className="ev-form-grid">
              {formError && <div className="ev-form-error">{formError}</div>}
              <div className="ev-form-field ev-form-full">
                <label className="ev-form-label">Event Title *</label>
                <input className="ev-form-input" value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))} />
              </div>
              <div className="ev-form-field">
                <label className="ev-form-label">Type</label>
                <input className="ev-form-input" value={form.type} onChange={e => setForm(f=>({...f,type:e.target.value}))} />
              </div>
              <div className="ev-form-field">
                <label className="ev-form-label">Date</label>
                <input className="ev-form-input" type="date" value={form.date} onChange={e => setForm(f=>({...f,date:e.target.value}))} />
              </div>
              <div className="ev-form-field">
                <label className="ev-form-label">Time</label>
                <input className="ev-form-input" value={form.time} onChange={e => setForm(f=>({...f,time:e.target.value}))} />
              </div>
              <div className="ev-form-field">
                <label className="ev-form-label">Venue</label>
                <input className="ev-form-input" value={form.venue} onChange={e => setForm(f=>({...f,venue:e.target.value}))} />
              </div>
              <div className="ev-form-field ev-form-full">
                <label className="ev-form-label">Registration Link</label>
                <input className="ev-form-input" value={form.regLink} onChange={e => setForm(f=>({...f,regLink:e.target.value}))} />
              </div>
              <div className="ev-form-field ev-form-full">
                <label className="ev-form-label">Registration Status</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    style={{
                      flex: 1,
                      padding: '0.45rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      border: form.regClosed === 'false' ? '1px solid var(--cyan)' : '1px solid rgba(232, 240, 255, 0.15)',
                      color: form.regClosed === 'false' ? 'var(--cyan)' : 'var(--text-dim)',
                      background: form.regClosed === 'false' ? 'rgba(0, 212, 255, 0.08)' : 'transparent',
                      cursor: 'pointer',
                      borderRadius: '8px',
                      transition: 'all 0.2s'
                    }}
                    onClick={() => setForm(f => ({ ...f, regClosed: 'false' }))}
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    style={{
                      flex: 1,
                      padding: '0.45rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      border: form.regClosed === 'true' ? '1px solid #ff5050' : '1px solid rgba(232, 240, 255, 0.15)',
                      color: form.regClosed === 'true' ? '#ff5050' : 'var(--text-dim)',
                      background: form.regClosed === 'true' ? 'rgba(255, 80, 80, 0.08)' : 'transparent',
                      cursor: 'pointer',
                      borderRadius: '8px',
                      transition: 'all 0.2s'
                    }}
                    onClick={() => setForm(f => ({ ...f, regClosed: 'true' }))}
                  >
                    Closed
                  </button>
                </div>
              </div>
              <div className="ev-form-field ev-form-full">
                <label className="ev-form-label">Description</label>
                <textarea className="ev-form-input" rows={3} value={form.desc} onChange={e => setForm(f=>({...f,desc:e.target.value}))} style={{resize:'vertical'}} />
              </div>
            </div>
            <div className="ev-modal-footer">
              <button type="button" className="btn-secondary" onClick={() => { setFormError(null); setModal(false); }}>Cancel</button>
              <button type="button" className="btn-primary" onClick={save} disabled={loading}>
                {loading ? 'Saving…' : editId ? 'Save Changes' : 'Create Event'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Custom Deletion Confirmation Modal ── */}
      {deleteConfirmOpen && eventToDelete && (
        <div className="ev-modal-bg" onClick={e => { if (e.target === e.currentTarget) { setDeleteConfirmOpen(false); setEventToDelete(null); } }}>
          <div className="ev-modal" style={{ maxWidth: '440px' }}>
            <div className="ev-modal-header">
              <div className="ev-modal-title" style={{ color: '#ff5050', textShadow: '0 0 10px rgba(255,80,80,0.3)' }}>Confirm Deletion</div>
              <button className="ev-modal-close" onClick={() => { setDeleteConfirmOpen(false); setEventToDelete(null); }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ color: '#e8f0ff', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Are you sure you want to delete the event <strong style={{ color: 'var(--accent)', textShadow: '0 0 8px rgba(0,212,255,0.2)' }}>{eventToDelete.title}</strong>?
              </p>
              <p style={{ color: 'rgba(232, 240, 255, 0.45)', fontSize: '0.8rem', lineHeight: '1.5', fontFamily: 'var(--font-mono)' }}>
                ◈ WARNING: This action is permanent and cannot be undone.
              </p>
            </div>

            <div className="ev-modal-footer" style={{ marginTop: '1.5rem' }}>
              <button type="button" className="btn-secondary" disabled={deleting} onClick={() => { setDeleteConfirmOpen(false); setEventToDelete(null); }}>Cancel</button>
              <button
                type="button"
                className="btn-primary"
                disabled={deleting}
                style={{ background: '#ff5050', color: '#010208', boxShadow: '0 4px 12px rgba(255,80,80,0.2)' }}
                onClick={confirmDelete}
              >
                {deleting ? 'Deleting…' : 'Delete Event'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
