import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../services/authService';
import HeroCanvas from '../../components/HeroCanvas';

/* ─── Inlined styles ─────────────────────────────────── */
const css = `
@keyframes loginFadeUp {
  from { opacity:0; transform:translateY(24px); }
  to   { opacity:1; transform:translateY(0); }
}
@keyframes loginShake {
  0%,100%{ transform:translateX(0); }
  20%    { transform:translateX(-6px); }
  40%    { transform:translateX(6px); }
  60%    { transform:translateX(-4px); }
  80%    { transform:translateX(4px); }
}
@keyframes loginSpin {
  to { transform:rotate(360deg); }
}
@keyframes errSlide {
  from { opacity:0; transform:translateY(-6px); }
  to   { opacity:1; transform:translateY(0); }
}

/* Page */
.lp-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000008;
  padding: 5rem 1.25rem 2rem;
  position: relative;
  overflow: hidden;
}
.lp-page::before {
  display: none;
}
.lp-page::after {
  content: '';
  position: absolute;
  width: 600px; height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0,212,255,.06) 0%, transparent 70%);
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

/* Card */
.lp-card {
  position: relative; z-index: 2;
  width: 100%; max-width: 480px;
  background: rgba(2,6,20,.82);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(0,212,255,.22);
  border-radius: 20px;
  padding: 2.75rem 2.5rem 2.5rem;
  box-shadow:
    0 0 0 1px rgba(0,212,255,.06) inset,
    0 24px 80px rgba(0,0,0,.75),
    0 0 40px rgba(0,212,255,.06);
  animation: loginFadeUp .65s cubic-bezier(.22,1,.36,1) both;
}
.lp-card.shake { animation: loginShake .4s ease; }

/* Top glow line */
.lp-card::before {
  content: '';
  position: absolute; top: 0; left: 10%; right: 10%; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0,212,255,.7), transparent);
  border-radius: 20px 20px 0 0;
}

/* Header */
.lp-head {
  display: flex; flex-direction: column;
  align-items: center; text-align: center;
  margin-bottom: 2rem; gap: .6rem;
}
.lp-logo {
  width: 72px; height: 72px; object-fit: contain;
  background: transparent;
  border: none;
  box-shadow: none;
  filter: drop-shadow(0 0 16px rgba(0,212,255,.55));
  margin-bottom: .5rem;
}
.lp-club {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.15rem; font-weight: 900;
  letter-spacing: .1em; text-transform: uppercase;
  color: var(--cyan);
  text-shadow: 0 0 16px rgba(0,212,255,.5);
}
.lp-portal {
  font-family: 'Share Tech Mono', monospace;
  font-size: .7rem; letter-spacing: .28em; text-transform: uppercase;
  color: rgba(0,212,255,.5);
  border: 1px solid rgba(0,212,255,.15);
  padding: 3px 10px; border-radius: 20px;
}
.lp-desc {
  font-family: 'Rajdhani', sans-serif;
  font-size: .9rem; color: rgba(232,240,255,.45);
  line-height: 1.6; margin-top: .25rem;
}

/* Divider */
.lp-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0,212,255,.18), transparent);
  margin-bottom: 1.75rem;
}

/* Fields */
.lp-field { display: flex; flex-direction: column; gap: .45rem; margin-bottom: 1.1rem; }
.lp-field-row { display: flex; gap: .35rem; margin-bottom: 1.25rem; align-items: baseline; justify-content: space-between; }
.lp-label {
  font-family: 'Share Tech Mono', monospace;
  font-size: .68rem; letter-spacing: .2em; text-transform: uppercase;
  color: rgba(232,240,255,.55);
}
.lp-input-wrap { position: relative; }
.lp-input {
  width: 100%; height: 50px;
  background: rgba(0,212,255,.03);
  border: 1px solid rgba(0,212,255,.18);
  border-radius: 12px;
  padding: 0 14px;
  color: var(--white);
  font-family: 'Rajdhani', sans-serif; font-size: 1rem;
  outline: none;
  transition: border-color .22s, box-shadow .22s, transform .18s;
}
.lp-input:focus {
  border-color: rgba(0,212,255,.7);
  box-shadow: 0 0 0 3px rgba(0,212,255,.1), 0 0 16px rgba(0,212,255,.08);
  transform: scale(1.012);
}
.lp-input.lp-has-icon { padding-right: 46px; }

/* Show/hide toggle */
.lp-eye {
  position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
  background: none; border: none; cursor: pointer;
  color: rgba(0,212,255,.45); padding: 4px;
  transition: color .2s;
  display: flex; align-items: center; justify-content: center;
}
.lp-eye:hover { color: var(--cyan); }

/* Error */
.lp-err {
  background: rgba(255,80,80,.08);
  border: 1px solid rgba(255,80,80,.3);
  border-radius: 10px;
  padding: 10px 14px;
  font-family: 'Share Tech Mono', monospace;
  font-size: .72rem; color: #ff8080; letter-spacing: .06em;
  margin-bottom: 1rem;
  animation: errSlide .25s ease;
}

/* Notice (e.g. Session Expired) */
.lp-notice {
  background: rgba(0,212,255,.08);
  border: 1px solid rgba(0,212,255,.3);
  border-radius: 10px;
  padding: 10px 14px;
  font-family: 'Share Tech Mono', monospace;
  font-size: .72rem; color: var(--cyan); letter-spacing: .06em;
  margin-bottom: 1rem;
  animation: errSlide .25s ease;
  text-align: center;
}

/* Forgot */
.lp-forgot {
  font-family: 'Share Tech Mono', monospace;
  font-size: .68rem; letter-spacing: .1em;
  color: rgba(0,212,255,.5); background: none; border: none; cursor: pointer;
  transition: color .2s;
}
.lp-forgot:hover { color: var(--cyan); }

/* Submit button */
.lp-submit {
  width: 100%; height: 50px;
  background: transparent;
  border: 1px solid var(--cyan);
  border-radius: 12px;
  color: var(--cyan);
  font-family: 'Orbitron', sans-serif;
  font-size: .82rem; font-weight: 700; letter-spacing: .18em; text-transform: uppercase;
  cursor: pointer; position: relative; overflow: hidden;
  transition: color .28s, box-shadow .28s, background .28s;
  margin-top: .5rem;
}
.lp-submit::before {
  content: '';
  position: absolute; inset: 0;
  background: var(--cyan);
  transform: scaleX(0); transform-origin: left;
  transition: transform .32s cubic-bezier(.4,0,.2,1);
  z-index: 0;
}
.lp-submit:hover:not(:disabled) {
  color: #000;
  box-shadow: 0 0 20px rgba(0,212,255,.4), 0 0 40px rgba(0,212,255,.15);
}
.lp-submit:hover:not(:disabled)::before { transform: scaleX(1); }
.lp-submit span { position: relative; z-index: 1; }
.lp-submit:disabled {
  opacity: .55; cursor: not-allowed;
  border-color: rgba(0,212,255,.35); color: rgba(0,212,255,.55);
}

/* Spinner inside button */
.lp-spinner {
  display: inline-block;
  width: 16px; height: 16px;
  border: 2px solid rgba(0,212,255,.3);
  border-top-color: var(--cyan);
  border-radius: 50%;
  animation: loginSpin .7s linear infinite;
  position: relative; z-index: 1;
  vertical-align: middle;
}

/* Security note */
.lp-note {
  text-align: center; margin-top: 1.25rem;
  font-family: 'Share Tech Mono', monospace;
  font-size: .62rem; letter-spacing: .12em;
  color: rgba(232,240,255,.22);
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .lp-card, .lp-err { animation: none; }
  .lp-input:focus { transform: none; }
  .lp-submit::before { transition: none; }
}

/* Responsive */
@media (max-width: 540px) {
  .lp-card { padding: 2rem 1.5rem; border-radius: 16px; }
  .lp-club { font-size: 1rem; }
}
`;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const { login, isAdmin, authLoading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (!authLoading && isAdmin && searchParams.get('expired') !== '1') {
      navigate('/admin', { replace: true });
    }
  }, [authLoading, isAdmin, navigate, searchParams]);

  useEffect(() => {
    if (searchParams.get('expired') === '1') {
      setNotice('Your session has expired. Please sign in again.');
    }
  }, [searchParams]);

  const shakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const triggerShake = () => {
    setShake(true);
    if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = window.setTimeout(() => setShake(false), 420);
  };

  const submit = async () => {
    if (loading) return;
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Please enter your email and password.');
      triggerShake(); return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      triggerShake(); return;
    }
    setError(''); setLoading(true);
    try {
      const res = await loginUser({ email: trimmedEmail, password });
      if ((res.role === 'admin' || res.role === 'superadmin') && res.csrfToken) {
        login({ email: res.email, name: res.name, role: res.role }, res.csrfToken);
        navigate('/admin', { replace: true });
      } else {
        setError('Admin access required. Your account does not have admin privileges.');
        triggerShake();
      }
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Invalid email or password.';
      setError(msg);
      triggerShake();
    } finally { setLoading(false); }
  };

  return (
    <>
      <style>{css}</style>
      <div className="lp-page">
        <HeroCanvas />
        <div className={`lp-card${shake ? ' shake' : ''}`}>

          {/* Header */}
          <div className="lp-head">
            <img src="/assets/logos/trs-transparent-logo.png" alt="TRS" className="lp-logo" />
            <div className="lp-club">The Robotics Society — Sathyabama</div>
            <div className="lp-portal">◈ Secure Admin Portal</div>
            <p className="lp-desc">
              Sign in to manage members, events, blogs, gallery and club activities.
            </p>
          </div>

          <div className="lp-divider" />

          {/* Notice & Error */}
          {notice && !error && <div className="lp-notice">{notice}</div>}
          {error && <div className="lp-err" role="alert">{error}</div>}

          {/* Email */}
          <div className="lp-field">
            <label htmlFor="lp-email" className="lp-label">Email Address</label>
            <div className="lp-input-wrap">
              <input
                id="lp-email"
                className="lp-input"
                type="email"
                autoComplete="username"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submit()}
              />
            </div>
          </div>

          {/* Password */}
          <div className="lp-field">
            <label htmlFor="lp-password" className="lp-label">Password</label>
            <div className="lp-input-wrap">
              <input
                id="lp-password"
                className="lp-input lp-has-icon"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submit()}
              />
              <button
                type="button"
                className="lp-eye"
                aria-label={showPw ? 'Hide password' : 'Show password'}
                onClick={() => setShowPw(v => !v)}
                tabIndex={0}
              >
                {showPw ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Forgot password — right aligned */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.25rem' }}>
            <button type="button" className="lp-forgot" onClick={() => setError('Contact the TRS technical team to reset your password.')}>
              Forgot password?
            </button>
          </div>

          {/* Submit */}
          <button
            className="lp-submit"
            onClick={submit}
            disabled={loading}
            aria-busy={loading}
          >
            {loading
              ? <span className="lp-spinner" aria-label="Signing in…" />
              : <span>Access Dashboard</span>
            }
          </button>

          {/* Security note */}
          <p className="lp-note" aria-live="polite">
            Authorized TRS administrators only.
          </p>
        </div>
      </div>
    </>
  );
}
