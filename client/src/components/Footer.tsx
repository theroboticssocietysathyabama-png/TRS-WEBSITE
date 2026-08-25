const css = `
.foot-footer {
  background: var(--bg1);
  border-top: 1px solid var(--border);
  padding-top: 3.5rem;
}
.foot-inner {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 3rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid var(--border);
}
.foot-brand {}
.foot-logo {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 900;
  color: var(--cyan);
  text-shadow: 0 0 16px rgba(0,212,255,0.5);
  margin-bottom: 0.6rem;
}
.foot-bracket { color: rgba(0,212,255,0.6); font-weight: 400; }
.foot-tagline {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.12em;
  color: rgba(232, 240, 255, 0.9);
  line-height: 1.8;
  margin-bottom: 0.75rem;
}
.foot-desc {
  font-size: 0.95rem;
  color: rgba(232, 240, 255, 0.85);
  line-height: 1.8;
  max-width: 300px;
  margin-bottom: 1.25rem;
}
.foot-socials { display: flex; gap: 0.6rem; }
.foot-socialLink {
  width: 36px; height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(0,212,255,0.35);
  border-radius: 50%;
  color: var(--cyan);
  background: rgba(0,212,255,0.06);
  transition: all 0.25s;
}
.foot-socialLink:hover {
  background: var(--cyan);
  color: #000;
  box-shadow: 0 0 16px rgba(0,212,255,0.5);
  transform: translateY(-2px);
}
.foot-navCol { display: flex; flex-direction: column; gap: 0.5rem; }
.foot-colTitle {
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.3);
  margin-bottom: 0.4rem;
}
.foot-navLink {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: rgba(232, 240, 255, 0.88);
  letter-spacing: 0.06em;
  transition: color 0.2s, text-shadow 0.2s;
  padding: 2px 0;
}
.foot-navLink:hover {
  color: var(--cyan);
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
}
.foot-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 1.25rem;
  padding-bottom: 1.5rem;
}
.foot-copy, .foot-credit {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: rgba(232, 240, 255, 0.75);
  letter-spacing: 0.07em;
}
.foot-credit strong {
  color: var(--cyan);
  font-weight: 600;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.35);
}
@media (max-width: 860px) {
  .foot-inner { grid-template-columns: 1fr 1fr; gap: 2rem; }
}
@media (max-width: 540px) {
  .foot-footer { padding-top: 2.5rem; }
  .foot-inner { grid-template-columns: 1fr; gap: 1.75rem; padding-bottom: 2rem; }
  .foot-bottom { flex-direction: column; align-items: flex-start; gap: 0.4rem; padding-top: 1rem; }
}
`;

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className={"foot-footer"}>
      <style>{css}</style>
      <div className={`container ${"foot-inner"}`}>
        <div className={"foot-brand"}>
          <div className={"foot-logo"}>
            <span className={"foot-bracket"}>[</span>TRS<span className={"foot-bracket"}>]</span>
          </div>
          <p className={"foot-tagline"}>The Robotic Society<br />Sathyabama University, Chennai</p>
          <p className={"foot-desc"}>Building the next generation of roboticists, one circuit at a time.</p>
          <div className={"foot-socials"}>
            <a href="mailto:theroboticssocietysathyabama@gmail.com" className={"foot-socialLink"} aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>
            </a>
            <a href="https://www.linkedin.com/company/the-robotics-society-sathyabama/" target="_blank" rel="noopener noreferrer" className={"foot-socialLink"} aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://www.instagram.com/trs.sist" target="_blank" rel="noopener noreferrer" className={"foot-socialLink"} aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        <div className={"foot-navCol"}>
          <span className={"foot-colTitle"}>Navigate</span>
          {[['about','About'],['team','Team'],['events','Events'],['gallery','Gallery']].map(([path, label]) => (
            <Link key={label} to={`/${path}`} className={"foot-navLink"}>{label}</Link>
          ))}
        </div>

        <div className={"foot-navCol"}>
          <span className={"foot-colTitle"}>Club</span>
          {[['blog','Blog'],['join','Join TRS']].map(([path, label]) => (
            <Link key={path} to={`/${path}`} className={"foot-navLink"}>{label}</Link>
          ))}
        </div>
      </div>

      <div className={`container ${"foot-bottom"}`}>
        <span className={"foot-copy"}>© 2026 The Robotic Society — Sathyabama Institute of Science and Technology</span>
        <span className={"foot-credit"}>Website by <strong>Technical Team TRS</strong></span>
      </div>
    </footer>
  );
}
