
const css = `
.jn-page { padding-top: 70px; }
.jn-hero { padding: 5rem 0 3.5rem; background: var(--bg1); border-bottom: 1px solid var(--border); position: relative; overflow: hidden; }
.jn-heroDesc { font-size: 1.05rem; color: rgba(232,240,255,0.72); max-width: 540px; line-height: 1.85; margin-top: 0.85rem; }

.jn-layout { display: grid; grid-template-columns: 1.3fr 1fr; gap: 4rem; align-items: start; }

.jn-formTitle { font-family: var(--font-display); font-size: 1.05rem; font-weight: 700; letter-spacing: 0.08em; color: var(--white); margin-bottom: 1.75rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border); }
.jn-form { display: flex; flex-direction: column; gap: 1.25rem; }
.jn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
.jn-field { display: flex; flex-direction: column; gap: 0.4rem; }
.jn-label { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--muted); }
.jn-input {
  background: rgba(0,212,255,0.025); border: 1px solid var(--border);
  padding: 11px 14px; color: var(--white); font-family: var(--font-body);
  font-size: 1rem; outline: none; transition: border-color 0.22s; width: 100%;
  border-radius: 6px;
}
.jn-input:focus { border-color: var(--cyan); box-shadow: 0 0 16px rgba(0,212,255,0.08); }
.jn-input::placeholder { color: var(--muted); }
.jn-input option { background: var(--bg2); }
.jn-textarea { min-height: 110px; resize: vertical; }
.jn-error { font-family: var(--font-mono); font-size: 0.72rem; color: #ff6b6b; letter-spacing: 0.08em; }
.jn-success { text-align: center; padding: 3rem 2rem; border: 1px solid var(--border); border-radius: 10px; }
.jn-checkIcon { font-size: 2.5rem; color: var(--cyan); text-shadow: 0 0 20px rgba(0,212,255,0.6); margin-bottom: 1.25rem; }
.jn-success h3 { font-family: var(--font-display); color: var(--white); margin-bottom: 0.75rem; letter-spacing: 0.05em; }
.jn-success p { color: rgba(232,240,255,0.55); line-height: 1.8; }

.jn-contactCard { margin-top: 1.5rem; border: 1px solid rgba(0,212,255,0.15); background: rgba(0,212,255,0.03); padding: 1.4rem; border-radius: 10px; }
.jn-contactTitle { font-family: var(--font-display); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.9rem; }
.jn-contactEmail { display: block; color: var(--cyan); font-size: 0.9rem; margin-bottom: 0.75rem; transition: opacity 0.2s; }
.jn-contactEmail:hover { opacity: 0.75; }
.jn-socialLinks { display: flex; gap: 1rem; }
.jn-socialLinks a { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.1em; color: rgba(232,240,255,0.65); transition: color 0.2s; }
.jn-socialLinks a:hover { color: var(--cyan); }

.jn-plan { border: 1px solid rgba(0,212,255,0.3); background: rgba(0,212,255,0.025); padding: 2rem; margin-bottom: 1.25rem; position: relative; border-radius: 12px; }
.jn-plan::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg, transparent, var(--cyan), transparent); border-radius: 12px 12px 0 0; }
.jn-planBadge { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--cyan); opacity: 0.75; margin-bottom: 0.5rem; }
.jn-planName { font-family: var(--font-display); font-size: 1.1rem; font-weight: 900; color: var(--white); margin-bottom: 0.4rem; }
.jn-planPrice { font-family: var(--font-display); font-size: 2.6rem; font-weight: 900; color: var(--cyan); text-shadow: 0 0 20px rgba(0,212,255,0.35); }
.jn-planPeriod { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.12em; color: var(--muted); margin-bottom: 1.5rem; }
.jn-perks { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
.jn-perk { font-size: 0.88rem; color: rgba(232,240,255,0.78); display: flex; align-items: center; gap: 6px; }
.jn-perk::first-letter { color: var(--cyan); font-weight: 700; }

.jn-stepsCard { border: 1px solid var(--border); background: rgba(0,212,255,0.02); padding: 1.4rem; border-radius: 10px; }
.jn-stepsTitle { font-family: var(--font-display); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-bottom: 1rem; }
.jn-steps { display: flex; flex-direction: column; gap: 0.65rem; }
.jn-step { display: flex; align-items: center; gap: 0.75rem; }
.jn-stepNum { font-family: var(--font-display); font-size: 0.95rem; font-weight: 900; color: rgba(0,212,255,0.35); flex-shrink: 0; min-width: 26px; }
.jn-stepText { font-size: 0.95rem; color: rgba(232,240,255,0.82); }

@media (max-width: 900px) { .jn-layout { grid-template-columns: 1fr; } }
@media (max-width: 540px) { .jn-row { grid-template-columns: 1fr; } .jn-perks { grid-template-columns: 1fr; } }
`;
import { useState, useRef } from 'react';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { submitJoinRequest } from '../../services/website/websiteService';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
const PERKS = [
  'Full hardware lab access', 'Component pool borrowing', 'Project team eligibility',
  'Competition team selection', 'Mentorship from seniors', 'Blog publishing rights',
  'Certificate of participation', 'Priority workshop seats', 'Access to all club events', 'TRS identity card',
];
const STEPS = ['Application', 'Confirmation email', 'Google Form', 'Screening', 'Profile evaluation', 'Shortlisting', 'Final selection', 'Team onboarding'];

export default function Join() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', year: '', branch: '', team: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const pageRef = useRef<HTMLDivElement>(null);

  useScrollAnimations(pageRef, [submitted]);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!form.name || !form.email || !form.phone || !form.year) {
      setError('Please fill Name, Email, Phone Number, and Year.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError(''); setLoading(true);
    try {
      await submitJoinRequest(form);
      setSubmitted(true);
    } catch {
      setError('Submission failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className={"jn-page"} ref={pageRef}>
      <style>{css}</style>
      <section className={"jn-hero"}>
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up">
            <p className="section-label">Membership</p>
            <h1 className="section-title">Join The <span className="accent">Network</span></h1>
            <p className={"jn-heroDesc"}>Every builder needs a crew. TRS membership gives you hardware access, mentorship, and the team to take ideas from concept to competition.</p>
          </div>
        </div>
      </section>

      <section className={`section section-darker`}>
        <div className="container">
          <div className={"jn-layout"}>

            {/* Form */}
            <div style={{ position: 'relative' }} data-reveal="left">
              <div className={"jn-formTitle"}>Application Form</div>
              {loading && <Loader fullScreen={true} />}
              {submitted ? (
                <div className={"jn-success"}>
                  <div className={"jn-checkIcon"}>✓</div>
                  <h3>APPLICATION RECEIVED</h3>
                  <p>Thank you for your interest! A confirmation email has been sent. We'll review and contact you soon.</p>
                </div>
              ) : (
                <div className={"jn-form"}>
                  <div className={"jn-row"}>
                    <div className={"jn-field"}>
                      <label className={"jn-label"}>Full Name</label>
                      <input className={"jn-input"} value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your name" />
                    </div>
                    <div className={"jn-field"}>
                      <label className={"jn-label"}>Email</label>
                      <input className={"jn-input"} type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="your@sathyabama.ac.in" />
                    </div>
                  </div>
                  <div className={"jn-row"}>
                    <div className={"jn-field"}>
                      <label className={"jn-label"}>Phone Number</label>
                      <input className={"jn-input"} type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="Your phone number" />
                    </div>
                    <div className={"jn-field"}>
                      <label className={"jn-label"}>Year of Study</label>
                      <select className={"jn-input"} value={form.year} onChange={e => set('year', e.target.value)}>
                        <option value="">Select year</option>
                        <option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option>
                      </select>
                    </div>
                  </div>
                  <div className={"jn-row"}>
                    <div className={"jn-field"}>
                      <label className={"jn-label"}>Branch / Department</label>
                      <input className={"jn-input"} value={form.branch} onChange={e => set('branch', e.target.value)} placeholder="ECE, Mechanical, CSE..." />
                    </div>
                    <div className={"jn-field"}>
                      <label className={"jn-label"}>Preferred Team</label>
                      <select className={"jn-input"} value={form.team} onChange={e => set('team', e.target.value)}>
                        <option value="">Select a team</option>
                        <option>Technical</option><option>Design &amp; Media</option><option>Logistics</option><option>Management</option>
                      </select>
                    </div>
                  </div>
                  <div className={"jn-field"}>
                    <label className={"jn-label"}>Why do you want to join TRS?</label>
                    <textarea className={`${"jn-input"} ${"jn-textarea"}`} value={form.reason} onChange={e => set('reason', e.target.value)} placeholder="Tell us about your interest in robotics..." rows={4} />
                  </div>
                  {error && <p className={"jn-error"}>{error}</p>}
                  <button className="btn" onClick={submit} disabled={loading}>
                    <span>{loading ? 'Submitting...' : 'Submit Application →'}</span>
                  </button>
                </div>
              )}

              <div className={"jn-contactCard"}>
                <div className={"jn-contactTitle"}>Contact</div>
                <a href="mailto:theroboticssocietysathyabama@gmail.com" className={"jn-contactEmail"}>theroboticssocietysathyabama@gmail.com</a>
                <div className={"jn-socialLinks"}>
                  <a href="https://www.linkedin.com/company/the-robotics-society-sathyabama/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href="https://www.instagram.com/trs.sist" target="_blank" rel="noopener noreferrer">Instagram</a>
                </div>
              </div>
            </div>

            {/* Plan */}
            <div data-reveal="right">
              <p className="section-label">Membership Plan</p>
              <div className={"jn-plan"}>
                <div className={"jn-planBadge"}>◈ Full Membership</div>
                <div className={"jn-planName"}>TRS Member</div>
                <div className={"jn-planPrice"}>₹650</div>
                <div className={"jn-planPeriod"}>Per Academic Year</div>
                <div className={"jn-perks"}>
                  {PERKS.map(p => <div key={p} className={"jn-perk"}>✓ {p}</div>)}
                </div>
              </div>
              <div className={"jn-stepsCard"}>
                <div className={"jn-stepsTitle"}>What to Expect</div>
                <div className={"jn-steps"}>
                  {STEPS.map((s, i) => (
                    <div key={s} className={"jn-step"}>
                      <span className={"jn-stepNum"}>0{i + 1}</span>
                      <span className={"jn-stepText"}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
