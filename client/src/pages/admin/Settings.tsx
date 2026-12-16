import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { updateAdminProfile, changeAdminPassword } from '../../services/admin/settingsService';
import { fetchRecruitmentStatus, updateRecruitmentStatus } from '../../services/website/websiteService';

const css = `
.st { display:flex; flex-direction:column; gap:2rem; max-width:680px; margin: 0 auto; }
.st-title {
  font-family: var(--font-display);
  font-size: 1.6rem; 
  font-weight: 900; 
  color: #fff; 
  letter-spacing: -0.01em; 
  text-transform: uppercase;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.25);
  margin-bottom: 0.5rem;
}
.st-sub { 
  font-family: var(--font-body);
  font-size: .95rem; 
  color: var(--text-dim); 
}

.st-section { 
  background: rgba(3, 8, 28, 0.65); 
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border); 
  border-radius: 16px; 
  overflow:hidden; 
  box-shadow: 0 8px 32px rgba(0,0,0,.4); 
  transition: border-color 0.3s;
}
.st-section:hover {
  border-color: rgba(0, 212, 255, 0.22);
}
.st-section-header { 
  padding:1.25rem 1.75rem; 
  border-bottom:1px solid var(--border); 
  background: rgba(1, 2, 8, 0.3);
}
.st-section-title { 
  font-family: var(--font-display);
  font-size:.9rem; 
  font-weight:700; 
  color:#fff; 
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.st-section-sub { 
  font-size:.8rem; 
  color: var(--text-dim); 
  margin-top:.3rem; 
}
.st-section-body { padding:1.75rem; display:flex; flex-direction:column; gap:1.25rem; }
.st-field { display:flex; flex-direction:column; gap:.4rem; }
.st-label { 
  font-family: var(--font-mono);
  font-size:.66rem; 
  font-weight:700; 
  letter-spacing:.12em; 
  text-transform:uppercase; 
  color: rgba(232, 240, 255, 0.5); 
}
.st-value { 
  font-size:.95rem; 
  color:#fff; 
  font-weight:600; 
  padding: 0.5rem 0;
}
.st-input { 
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
.st-input:focus { 
  border-color: var(--accent); 
  box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1), 0 0 12px rgba(0, 212, 255, 0.1);
}
.st-input::placeholder { color: rgba(232, 240, 255, 0.25); }
.st-row { display:grid; grid-template-columns:1fr 1fr; gap:1.25rem; }
.st-actions { display:flex; gap:.75rem; margin-top:.5rem; }
.st-divider { height:1px; background: var(--border); }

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

.btn-danger-full { 
  width:100%; 
  padding:.75rem; 
  background:transparent; 
  border:1px solid rgba(255, 80, 80, 0.25); 
  border-radius:12px; 
  color:#ff5050; 
  font-family: var(--font-display);
  font-size:.8rem; 
  font-weight:700; 
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor:pointer; 
  transition:all .2s ease; 
}
.btn-danger-full:hover { 
  background:rgba(255, 80, 80, 0.08); 
  border-color:#ff5050; 
  box-shadow: 0 0 15px rgba(255,80,80,0.15);
}

.btn-danger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(255, 80, 80, 0.12);
  border: 1px solid rgba(255, 80, 80, 0.45);
  color: #ff6b6b;
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: all 0.2s ease;
}
.btn-danger:hover:not(:disabled) {
  background: rgba(255, 80, 80, 0.22);
  border-color: #ff5050;
  color: #fff;
  box-shadow: 0 0 15px rgba(255, 80, 80, 0.2);
}
.btn-danger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.st-msg { 
  font-family: var(--font-mono);
  font-size:.76rem; 
  padding:.6rem .95rem; 
  border-radius:8px; 
  margin-top:.25rem; 
  letter-spacing: 0.02em;
}
.st-msg.success { background:rgba(79,212,110,.08); color:#4fd46e; border:1px solid rgba(79,212,110,.25); }
.st-msg.error   { background:rgba(255,80,80,.08); color:#ff5050; border:1px solid rgba(255,80,80,.25); }

.st-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}
.st-input.st-has-icon {
  padding-right: 2.75rem;
}
.st-eye {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  color: var(--text-dim);
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s;
}
.st-eye:hover {
  color: var(--accent);
}

@media(max-width:540px){.st-row{grid-template-columns:1fr;}}
`;

export default function Settings() {
  const { admin, login, logout } = useAuth();
  const navigate = useNavigate();
  
  const [profileForm, setProfileForm] = useState({
    name: admin?.name ?? '',
    email: admin?.email ?? '',
  });
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ text:string; type:'success'|'error' }|null>(null);

  const [pwForm, setPwForm] = useState({ current:'', next:'', confirm:'' });
  const [pwSaving, setPwSaving] = useState(false);
  const [msg, setMsg] = useState<{ text:string; type:'success'|'error' }|null>(null);

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew,     setShowNew]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [recruitmentOpen, setRecruitmentOpen] = useState(true);
  const [recInitLoading, setRecInitLoading] = useState(true);
  const [recStatusLoading, setRecStatusLoading] = useState(false);
  const [recStatusMsg, setRecStatusMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    let active = true;
    fetchRecruitmentStatus()
      .then(res => {
        if (active) setRecruitmentOpen(res.isOpen !== false);
      })
      .catch(err => {
        if (active) {
          setRecStatusMsg({
            text: err instanceof Error && err.message ? err.message : 'Failed to load current recruitment status.',
            type: 'error',
          });
        }
      })
      .finally(() => {
        if (active) setRecInitLoading(false);
      });
    return () => { active = false; };
  }, []);

  const handleToggleRecruitment = async () => {
    if (recInitLoading || recStatusLoading) return;
    const next = !recruitmentOpen;
    setRecStatusLoading(true);
    setRecStatusMsg(null);
    try {
      const res = await updateRecruitmentStatus(next);
      setRecruitmentOpen(next);
      setRecStatusMsg({ text: res.message || `Recruitment is now ${next ? 'OPEN' : 'CLOSED'}`, type: 'success' });
    } catch (err) {
      setRecStatusMsg({
        text: err instanceof Error && err.message ? err.message : 'Failed to update recruitment status.',
        type: 'error',
      });
    } finally {
      setRecStatusLoading(false);
    }
  };

  useEffect(() => {
    if (admin) {
      setProfileForm({
        name: admin.name,
        email: admin.email,
      });
    }
  }, [admin]);

  useEffect(() => {
    if (profileMsg) {
      const timer = setTimeout(() => {
        setProfileMsg(null);
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [profileMsg]);

  useEffect(() => {
    if (msg) {
      const timer = setTimeout(() => {
        setMsg(null);
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [msg]);

  useEffect(() => {
    if (recStatusMsg && recStatusMsg.type === 'success') {
      const timer = setTimeout(() => {
        setRecStatusMsg(null);
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [recStatusMsg]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (profileSaving) return;
    const trimmedName = profileForm.name.trim();
    const trimmedEmail = profileForm.email.trim();

    if (!trimmedName || !trimmedEmail) {
      setProfileMsg({ text: 'Name and email address cannot be empty.', type: 'error' });
      return;
    }
    if (trimmedName.length < 3) {
      setProfileMsg({ text: 'Name must be at least 3 characters.', type: 'error' });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setProfileMsg({ text: 'Please enter a valid email address.', type: 'error' });
      return;
    }
    setProfileSaving(true);
    setProfileMsg(null);
    try {
      const res = await updateAdminProfile({
        name: trimmedName,
        email: trimmedEmail,
      });
      
      login(
        {
          email: res.email,
          name: res.name,
          role: res.role,
        },
        res.csrfToken
      );
      setProfileMsg({ text: 'Profile updated successfully!', type: 'success' });
    } catch (err) {
      setProfileMsg({ text: (err as Error).message || 'Failed to update profile.', type: 'error' });
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePwChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwSaving) return;
    if (!pwForm.current) { setMsg({ text:'Enter your current password.', type:'error' }); return; }
    if (pwForm.next.length < 8) { setMsg({ text:'New password must be at least 8 characters.', type:'error' }); return; }
    
    // Strong password check: at least 1 uppercase, 1 lowercase, 1 number
    const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
    if (!pwRegex.test(pwForm.next)) {
      setMsg({ text: 'New password must contain at least one uppercase letter, one lowercase letter, and one number.', type: 'error' });
      return;
    }
    if (pwForm.next !== pwForm.confirm) { setMsg({ text:'Passwords do not match.', type:'error' }); return; }
    
    setPwSaving(true);
    setMsg(null);
    try {
      const res = await changeAdminPassword({
        currentPassword: pwForm.current,
        newPassword: pwForm.next,
      });
      if (res.csrfToken && (res.email || admin?.email)) {
        login(
          {
            email: res.email || admin?.email || '',
            name: res.name || admin?.name || '',
            role: res.role || admin?.role || 'admin',
          },
          res.csrfToken
        );
      }
      setMsg({ text: res.message || 'Password changed successfully!', type: 'success' });
      setPwForm({ current: '', next: '', confirm: '' });
    } catch (err) {
      setMsg({ text: (err as any).response?.data?.message || (err as Error).message || 'Failed to change password.', type: 'error' });
    } finally {
      setPwSaving(false);
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="st">
        <div>
          <div className="st-title">System Settings</div>
          <div className="st-sub">Configure and manage your administrator profiles.</div>
        </div>

        {/* Profile */}
        <div className="st-section">
          <div className="st-section-header">
            <div className="st-section-title">Administrator Profile</div>
            <div className="st-section-sub">Your registered account credentials</div>
          </div>
          <form onSubmit={handleProfileUpdate}>
            <div className="st-section-body">
              <div className="st-row">
                <div className="st-field">
                  <label className="st-label">Name</label>
                  <input 
                    className="st-input" 
                    value={profileForm.name} 
                    onChange={e => setProfileForm(f => ({ ...f, name: e.target.value }))} 
                  />
                </div>
                <div className="st-field">
                  <label className="st-label">Email Address</label>
                  <input 
                    className="st-input" 
                    type="email"
                    value={profileForm.email} 
                    onChange={e => setProfileForm(f => ({ ...f, email: e.target.value }))} 
                  />
                </div>
              </div>
              {profileMsg && <div className={`st-msg ${profileMsg.type}`}>{profileMsg.text}</div>}
              <div className="st-actions">
                <button type="submit" className="btn-primary" disabled={profileSaving}>
                  {profileSaving ? 'Updating...' : 'Update Profile'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Change Password */}
        <div className="st-section">
          <div className="st-section-header">
            <div className="st-section-title">Change Password</div>
            <div className="st-section-sub">Update your admin login password credentials</div>
          </div>
          <form onSubmit={handlePwChange}>
            <div className="st-section-body">
              <div className="st-field">
                <label className="st-label">Current Password</label>
                <div className="st-input-wrap">
                  <input
                    className="st-input st-has-icon"
                    type={showCurrent ? 'text' : 'password'}
                    value={pwForm.current}
                    onChange={e => setPwForm(f => ({ ...f, current: e.target.value }))}
                  />
                  <button
                    type="button"
                    className="st-eye"
                    onClick={() => setShowCurrent(v => !v)}
                  >
                    {showCurrent ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
              <div className="st-row">
                <div className="st-field">
                  <label className="st-label">New Password</label>
                  <div className="st-input-wrap">
                    <input
                      className="st-input st-has-icon"
                      type={showNew ? 'text' : 'password'}
                      value={pwForm.next}
                      onChange={e => setPwForm(f => ({ ...f, next: e.target.value }))}
                    />
                    <button
                      type="button"
                      className="st-eye"
                      onClick={() => setShowNew(v => !v)}
                    >
                      {showNew ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                          <line x1="1" y1="1" x2="23" y2="23"/>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                <div className="st-field">
                  <label className="st-label">Confirm Password</label>
                  <div className="st-input-wrap">
                    <input
                      className="st-input st-has-icon"
                      type={showConfirm ? 'text' : 'password'}
                      value={pwForm.confirm}
                      onChange={e => setPwForm(f => ({ ...f, confirm: e.target.value }))}
                    />
                    <button
                      type="button"
                      className="st-eye"
                      onClick={() => setShowConfirm(v => !v)}
                    >
                      {showConfirm ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                          <line x1="1" y1="1" x2="23" y2="23"/>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>
              {msg && <div className={`st-msg ${msg.type}`}>{msg.text}</div>}
              <div className="st-actions">
                <button type="submit" className="btn-primary" disabled={pwSaving}>
                  {pwSaving ? 'Updating...' : 'Update Password'}
                </button>
                <button type="button" className="btn-secondary" disabled={pwSaving} onClick={() => { setPwForm({ current:'', next:'', confirm:'' }); setMsg(null); setShowCurrent(false); setShowNew(false); setShowConfirm(false); }}>Cancel</button>
              </div>
            </div>
          </form>
        </div>

        {/* Recruitment Status */}
        <div className="st-section">
          <div className="st-section-header">
            <div className="st-section-title">Recruitment Intake Status</div>
            <div className="st-section-sub">Control public application submissions on the Join TRS page</div>
          </div>
          <div className="st-section-body">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.4rem' }}>
                  <span style={{
                    display: 'inline-block',
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: recInitLoading ? '#8ca0c8' : recruitmentOpen ? '#00d4ff' : '#ff5555',
                    boxShadow: recInitLoading ? 'none' : recruitmentOpen ? '0 0 10px #00d4ff' : '0 0 10px #ff5555',
                  }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '0.88rem', color: recInitLoading ? '#8ca0c8' : recruitmentOpen ? '#00d4ff' : '#ff5555' }}>
                    {recInitLoading ? 'CHECKING RECRUITMENT STATUS...' : `RECRUITMENT IS ${recruitmentOpen ? 'OPEN' : 'CLOSED'}`}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                  {recInitLoading
                    ? 'Loading current intake setting from server...'
                    : recruitmentOpen
                    ? 'Public Join form is active and accepting candidate applications (Fee: ₹650 / member).'
                    : 'Public Join form is disabled. New application submissions are blocked.'}
                </div>
              </div>

              <button
                type="button"
                className={recruitmentOpen ? 'btn-danger' : 'btn-primary'}
                onClick={handleToggleRecruitment}
                disabled={recInitLoading || recStatusLoading}
                style={{ padding: '0.65rem 1.4rem', borderRadius: '8px', cursor: recInitLoading || recStatusLoading ? 'not-allowed' : 'pointer' }}
              >
                {recInitLoading
                  ? 'Loading...'
                  : recStatusLoading
                  ? 'Updating...'
                  : recruitmentOpen
                  ? 'Close Recruitment'
                  : 'Open Recruitment'}
              </button>
            </div>
            {recStatusMsg && <div className={`st-msg ${recStatusMsg.type}`}>{recStatusMsg.text}</div>}
          </div>
        </div>

        {/* Logout */}
        <div className="st-section">
          <div className="st-section-header">
            <div className="st-section-title">End Session</div>
            <div className="st-section-sub">Safely sign out of your administrator account session</div>
          </div>
          <div className="st-section-body">
            <button
              className="btn-danger-full"
              onClick={async () => {
                await logout();
                navigate('/login', { replace: true });
              }}
            >
              Sign Out of Admin Portal
            </button>
          </div>
        </div>

      </div>
    </>
  );
}
