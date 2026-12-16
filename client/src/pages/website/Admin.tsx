import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  fetchTeam, fetchBlog, fetchEvents,
  createTeamMember, updateTeamMember, deleteTeamMember,
  createBlogPost, updateBlogPost, deleteBlogPost,
  createEvent, updateEvent, deleteEvent,
  fetchSiteData,
} from '../../services/website/websiteService';
import { getEventStatus } from '../../utils/eventUtils';
import type { TeamMember, BlogPost, ClubEvent } from '../../types';

/* ─── Inlined styles ─────────────────────────────────── */
const css = `
.adm-page{min-height:100vh;background:var(--bg1);padding-top:80px;padding-bottom:5rem;}
.adm-wrap{max-width:1260px;margin:0 auto;padding:2rem 2rem 4rem;}
.adm-header{display:flex;align-items:center;justify-content:space-between;padding-bottom:1.75rem;border-bottom:1px solid var(--border);flex-wrap:wrap;gap:1rem;}
.adm-title{font-family:var(--font-display);font-size:1.3rem;font-weight:900;color:var(--cyan);letter-spacing:.08em;text-shadow:0 0 20px rgba(0,212,255,.5);}
.adm-subtitle{font-family:var(--font-mono);font-size:.72rem;letter-spacing:.14em;color:var(--muted);margin-top:.3rem;}
.adm-name{color:#4ade80;}
.adm-logout{font-family:var(--font-mono);font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;color:#ff6b6b;border:1px solid #ff6b6b;padding:7px 16px;background:transparent;transition:all .22s;cursor:pointer;}
.adm-logout:hover{background:rgba(255,107,107,.1);}
.adm-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:1rem;margin:2rem 0;}
.adm-stat{background:rgba(0,212,255,.04);border:1px solid var(--border);padding:1.25rem;text-align:center;border-radius:8px;}
.adm-stat-val{font-family:var(--font-display);font-size:2rem;font-weight:900;color:var(--cyan);text-shadow:0 0 20px rgba(0,212,255,.5);}
.adm-stat-lbl{font-family:var(--font-mono);font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-top:.3rem;}
.adm-tabs{display:flex;gap:0;border-bottom:1px solid var(--border);margin-bottom:2rem;overflow-x:auto;}
.adm-tab{font-family:var(--font-mono);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;padding:10px 20px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--muted);white-space:nowrap;transition:all .2s;cursor:pointer;}
.adm-tab:hover{color:var(--white);}
.adm-tab-active{color:var(--cyan)!important;border-bottom-color:var(--cyan)!important;text-shadow:0 0 10px rgba(0,212,255,.5);}
.adm-panel-bar{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem;margin-bottom:1.5rem;}
.adm-panel-title{font-family:var(--font-display);font-size:.9rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--white);}
.adm-btn{font-family:var(--font-mono);font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;padding:7px 16px;border:1px solid var(--cyan);color:var(--cyan);background:transparent;transition:all .22s;clip-path:polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%);cursor:pointer;}
.adm-btn:hover{background:rgba(0,212,255,.08);}
.adm-btn-red{border-color:#ff6b6b!important;color:#ff6b6b!important;}
.adm-btn-red:hover{background:rgba(255,107,107,.08)!important;}
.adm-form{background:rgba(0,212,255,.03);border:1px solid var(--border);padding:1.5rem;margin-bottom:1.5rem;border-radius:8px;}
.adm-form-title{font-family:var(--font-display);font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--cyan);margin-bottom:1.25rem;text-shadow:0 0 10px rgba(0,212,255,.4);}
.adm-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.adm-full{grid-column:1/-1;}
.adm-field{display:flex;flex-direction:column;gap:.35rem;}
.adm-label{font-family:var(--font-mono);font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);}
.adm-input{background:rgba(0,0,0,.4);border:1px solid var(--border);color:var(--white);padding:8px 11px;font-size:.9rem;font-family:var(--font-body);outline:none;transition:border-color .22s;width:100%;border-radius:5px;}
.adm-input:focus{border-color:var(--cyan);}
.adm-input::placeholder{color:var(--muted);}
.adm-input option{background:var(--bg2);}
.adm-form-btns{display:flex;gap:.75rem;margin-top:1.1rem;}
.adm-table{width:100%;border-collapse:collapse;font-size:.88rem;}
.adm-table th{font-family:var(--font-mono);font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:var(--cyan);padding:10px 14px;text-align:left;border-bottom:1px solid var(--border);white-space:nowrap;}
.adm-table td{padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.04);color:rgba(232,240,255,.88);max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.adm-table tr:hover td{background:rgba(0,212,255,.03);}
.adm-aa{font-size:.78rem;padding:2px 8px;background:transparent;border:none;margin-right:4px;transition:opacity .2s;cursor:pointer;}
.adm-aa:hover{opacity:.7;}
.adm-edit{color:var(--cyan);}
.adm-del{color:#ff6b6b;}
.adm-empty{font-family:var(--font-mono);font-size:.72rem;letter-spacing:.1em;color:var(--muted);padding:2.5rem;text-align:center;border:1px dashed var(--border);border-radius:8px;}
@media(max-width:680px){
  .adm-form-grid{grid-template-columns:1fr;}
  .adm-table th:nth-child(n+5),.adm-table td:nth-child(n+5){display:none;}
}
`;

type Tab = 'blog' | 'team' | 'events' | 'joinres' | 'loginlog';
interface JoinEntry { [k: string]: unknown; name: string; email: string; year: string; branch: string; team: string; time: string; }
interface LoginEntry { [k: string]: unknown; name: string; email: string; time: string; }

export default function Admin() {
  const { admin, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('blog');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [joins, setJoins] = useState<JoinEntry[]>([]);
  const [logins, setLogins] = useState<LoginEntry[]>([]);

  useEffect(() => { if (!isAdmin) navigate('/login'); }, [isAdmin, navigate]);

  const reload = useCallback(async () => {
    try {
      const [b, t, e, sd] = await Promise.all([fetchBlog(), fetchTeam(), fetchEvents(), fetchSiteData()]);
      setPosts(b as BlogPost[]);
      setMembers(t as TeamMember[]);
      setEvents(e as ClubEvent[]);
      const data = sd as Record<string, unknown>;
      if (Array.isArray(data.trs_joinResponses)) setJoins(data.trs_joinResponses as JoinEntry[]);
      if (Array.isArray(data.trs_loginLog)) setLogins(data.trs_loginLog as LoginEntry[]);
    } catch { /* */ }
  }, []);

  useEffect(() => { reload(); }, [reload]);
  if (!isAdmin) return null;

  const TABS: { id: Tab; label: string }[] = [
    { id: 'blog', label: 'Blog' },
    { id: 'team', label: 'Team' },
    { id: 'events', label: 'Events' },
    { id: 'joinres', label: 'Join Responses' },
    { id: 'loginlog', label: 'Login Log' },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="adm-page">
        <div className="adm-wrap">

          {/* Header */}
          <div className="adm-header">
            <div>
              <div className="adm-title">⬡ TRS ADMIN PANEL</div>
              <div className="adm-subtitle">
                Logged in as <span className="adm-name">{admin?.name}</span>
              </div>
            </div>
            <button className="adm-logout" onClick={() => { logout(); navigate('/'); }}>
              ⏻ Logout
            </button>
          </div>

          {/* Stats */}
          <div className="adm-stats">
            {[['Blog Posts', posts.length], ['Team Members', members.length],
            ['Events', events.length], ['Join Responses', joins.length]].map(([l, v]) => (
              <div key={String(l)} className="adm-stat">
                <div className="adm-stat-val">{String(v)}</div>
                <div className="adm-stat-lbl">{String(l)}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="adm-tabs">
            {TABS.map(t => (
              <button
                key={t.id}
                className={`adm-tab${tab === t.id ? ' adm-tab-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Panels */}
          {tab === 'blog' && <BlogPanel posts={posts} reload={reload} />}
          {tab === 'team' && <TeamPanel members={members} reload={reload} />}
          {tab === 'events' && <EventsPanel events={events} reload={reload} />}
          {tab === 'joinres' && <ReadonlyTable rows={joins} cols={['name', 'email', 'year', 'branch', 'team', 'time']} empty="No join responses." />}
          {tab === 'loginlog' && <ReadonlyTable rows={logins} cols={['name', 'email', 'time']} empty="No login history." />}

        </div>
      </div>
    </>
  );
}

/* ─── Blog Panel ─────────────────────────────────────── */
function BlogPanel({ posts, reload }: { posts: BlogPost[]; reload: () => void }) {
  const empty = { title: '', author: '', tag: '', date: '', excerpt: '', content: '' };
  const [form, setForm] = useState<Record<string, string>>(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const openNew = () => { setForm(empty); setEditId(null); setOpen(true); };
  const openEdit = (p: BlogPost) => {
    setForm({
      title: p.title, author: p.author ?? '', tag: p.tag ?? '', date: p.date ?? '',
      excerpt: p.excerpt ?? '', content: p.content ?? p.body ?? ''
    });
    setEditId(p._id); setOpen(true);
  };
  const save = async () => {
    if (!form.title) return;
    try {
      editId ? await updateBlogPost(editId, form) : await createBlogPost(form);
      setOpen(false); reload();
    } catch { /* */ }
  };
  const del = async (id: string) => {
    if (!confirm('Delete post?')) return;
    await deleteBlogPost(id); reload();
  };

  return (
    <div>
      <div className="adm-panel-bar">
        <span className="adm-panel-title">Blog Posts</span>
        <button className="adm-btn" onClick={openNew}>+ New Post</button>
      </div>
      {open && (
        <div className="adm-form">
          <div className="adm-form-title">{editId ? 'Edit Post' : 'New Post'}</div>
          <div className="adm-form-grid">
            {[['title', 'Title'], ['author', 'Author'], ['tag', 'Tag'], ['date', 'Date']].map(([k, l]) => (
              <div key={k} className="adm-field">
                <label className="adm-label">{l}</label>
                <input className="adm-input" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
              </div>
            ))}
            <div className="adm-field adm-full">
              <label className="adm-label">Excerpt</label>
              <input className="adm-input" value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} />
            </div>
            <div className="adm-field adm-full">
              <label className="adm-label">Content (Markdown)</label>
              <textarea className="adm-input" rows={8} value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} />
            </div>
          </div>
          <div className="adm-form-btns">
            <button className="adm-btn" onClick={save}>Save</button>
            <button className="adm-btn adm-btn-red" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
      {posts.length === 0
        ? <div className="adm-empty">No posts yet.</div>
        : <table className="adm-table">
          <thead><tr><th>#</th><th>Title</th><th>Author</th><th>Tag</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {posts.map((p, i) => (
              <tr key={p._id}>
                <td>{i + 1}</td>
                <td title={p.title}>{p.title.slice(0, 40)}{p.title.length > 40 ? '…' : ''}</td>
                <td>{p.author}</td><td>{p.tag}</td><td>{p.date}</td>
                <td>
                  <button className="adm-aa adm-edit" onClick={() => openEdit(p)}>Edit</button>
                  <button className="adm-aa adm-del" onClick={() => del(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    </div>
  );
}

/* ─── Team Panel ─────────────────────────────────────── */
function TeamPanel({ members, reload }: { members: TeamMember[]; reload: () => void }) {
  const empty = { name: '', role: '', division: 'Technical', dept: '', year: '', skills: '' };
  const [form, setForm] = useState<Record<string, string>>(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const openNew = () => { setForm(empty); setEditId(null); setOpen(true); };
  const openEdit = (m: TeamMember) => {
    setForm({
      name: m.name, role: m.role ?? '', division: m.division ?? 'Technical',
      dept: m.dept ?? '', year: m.year ?? '',
      skills: (m.skills ?? []).join(', ')
    });
    setEditId(m._id); setOpen(true);
  };
  const save = async () => {
    if (!form.name) return;
    const payload = { ...form, skills: form.skills.split(',').map(s => s.trim()).filter(Boolean) };
    try {
      editId ? await updateTeamMember(editId, payload) : await createTeamMember(payload);
      setOpen(false); reload();
    } catch { /* */ }
  };
  const del = async (id: string) => {
    if (!confirm('Remove member?')) return;
    await deleteTeamMember(id); reload();
  };

  return (
    <div>
      <div className="adm-panel-bar">
        <span className="adm-panel-title">Team Members</span>
        <button className="adm-btn" onClick={openNew}>+ Add Member</button>
      </div>
      {open && (
        <div className="adm-form">
          <div className="adm-form-title">{editId ? 'Edit Member' : 'New Member'}</div>
          <div className="adm-form-grid">
            {[['name', 'Name'], ['role', 'Role'], ['dept', 'Department'], ['year', 'Year']].map(([k, l]) => (
              <div key={k} className="adm-field">
                <label className="adm-label">{l}</label>
                <input className="adm-input" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
              </div>
            ))}
            <div className="adm-field">
              <label className="adm-label">Division</label>
              <select className="adm-input" value={form.division} onChange={e => setForm(f => ({ ...f, division: e.target.value }))}>
                {['Admin', 'Technical', 'Research and Development', 'Management', 'Design & Media', 'Logistics'].map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="adm-field">
              <label className="adm-label">Skills (comma separated)</label>
              <input className="adm-input" value={form.skills} onChange={e => setForm(f => ({ ...f, skills: e.target.value }))} />
            </div>
          </div>
          <div className="adm-form-btns">
            <button className="adm-btn" onClick={save}>Save</button>
            <button className="adm-btn adm-btn-red" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
      {members.length === 0
        ? <div className="adm-empty">No members yet.</div>
        : <table className="adm-table">
          <thead><tr><th>#</th><th>Name</th><th>Role</th><th>Division</th><th>Actions</th></tr></thead>
          <tbody>
            {members.map((m, i) => (
              <tr key={m._id}>
                <td>{i + 1}</td><td>{m.name}</td><td>{m.role}</td><td>{m.division}</td>
                <td>
                  <button className="adm-aa adm-edit" onClick={() => openEdit(m)}>Edit</button>
                  <button className="adm-aa adm-del" onClick={() => del(m._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    </div>
  );
}

/* ─── Events Panel ───────────────────────────────────── */
function EventsPanel({ events, reload }: { events: ClubEvent[]; reload: () => void }) {
  const empty = { title: '', type: '', category: '', date: '', time: '', venue: '', seats: '', status: 'upcoming', desc: '', regLink: '' };
  const [form, setForm] = useState<Record<string, string>>(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const openNew = () => { setForm(empty); setEditId(null); setOpen(true); };
  const openEdit = (e: ClubEvent) => {
    setForm({
      title: e.title, type: e.type ?? '', category: e.category ?? '', date: e.date ?? '',
      time: e.time ?? '', venue: e.venue ?? '', seats: e.seats ?? '',
      status: e.status ?? 'upcoming', desc: e.desc ?? e.description ?? '', regLink: e.regLink ?? ''
    });
    setEditId(e._id); setOpen(true);
  };
  const save = async () => {
    if (!form.title) return;
    const payload = { ...form, description: form.desc };
    try {
      editId ? await updateEvent(editId, payload) : await createEvent(payload);
      setOpen(false); reload();
    } catch { /* */ }
  };
  const del = async (id: string) => {
    if (!confirm('Delete event?')) return;
    await deleteEvent(id); reload();
  };

  return (
    <div>
      <div className="adm-panel-bar">
        <span className="adm-panel-title">Events</span>
        <button className="adm-btn" onClick={openNew}>+ Add Event</button>
      </div>
      {open && (
        <div className="adm-form">
          <div className="adm-form-title">{editId ? 'Edit Event' : 'New Event'}</div>
          <div className="adm-form-grid">
            {[['title', 'Title'], ['type', 'Type'], ['category', 'Category'], ['date', 'Date'],
            ['time', 'Time'], ['venue', 'Venue'], ['seats', 'Seats'], ['regLink', 'Registration Link']].map(([k, l]) => (
              <div key={k} className="adm-field">
                <label className="adm-label">{l}</label>
                <input className="adm-input" value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
              </div>
            ))}
            <div className="adm-field">
              <label className="adm-label">Status</label>
              <select className="adm-input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option value="upcoming">Upcoming</option>
                <option value="live">Live</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="adm-field adm-full">
              <label className="adm-label">Description</label>
              <textarea className="adm-input" rows={3} value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} />
            </div>
          </div>
          <div className="adm-form-btns">
            <button className="adm-btn" onClick={save}>Save</button>
            <button className="adm-btn adm-btn-red" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
      {events.length === 0
        ? <div className="adm-empty">No events yet.</div>
        : <table className="adm-table">
          <thead><tr><th>#</th><th>Title</th><th>Date</th><th>Status</th><th>Category</th><th>Actions</th></tr></thead>
          <tbody>
            {events.map((e, i) => {
              const status = getEventStatus(e.date, e.time);
              return (
                <tr key={e._id}>
                  <td>{i + 1}</td><td>{e.title}</td><td>{e.date}</td>
                  <td><span className={`status-badge status-${status}`}>{status}</span></td>
                  <td>{e.category}</td>
                  <td>
                    <button className="adm-aa adm-edit" onClick={() => openEdit(e)}>Edit</button>
                    <button className="adm-aa adm-del" onClick={() => del(e._id)}>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      }
    </div>
  );
}

/* ─── Readonly Table ─────────────────────────────────── */
function ReadonlyTable({ rows, cols, empty }: { rows: Record<string, unknown>[]; cols: string[]; empty: string }) {
  if (!rows.length) return <div className="adm-empty">{empty}</div>;
  return (
    <table className="adm-table">
      <thead><tr><th>#</th>{cols.map(c => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>
        {[...rows].reverse().map((row, i) => (
          <tr key={i}>
            <td>{i + 1}</td>
            {cols.map(c => <td key={c} title={String(row[c] ?? '')}>{String(row[c] ?? '—').slice(0, 60)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
