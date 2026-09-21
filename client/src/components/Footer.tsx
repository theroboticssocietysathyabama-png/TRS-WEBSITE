const css = `
.foot-footer {
  position: relative;
  z-index: 10;
  background: var(--bg1);
  border-top: 1px solid var(--border);
  padding-top: 3.8rem;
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
  font-size: 1.45rem;
  font-weight: 900;
  color: var(--cyan);
  text-shadow: 0 0 18px rgba(0,212,255,0.5);
  margin-bottom: 0.6rem;
}
.foot-bracket { color: rgba(0,212,255,0.7); font-weight: 400; }
.foot-tagline {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  letter-spacing: 0.1em;
  color: #e8f0ff;
  font-weight: 600;
  line-height: 1.7;
  margin-bottom: 0.75rem;
}
.foot-desc {
  font-size: 0.98rem;
  color: #d0deee;
  line-height: 1.75;
  max-width: 320px;
  margin-bottom: 1.35rem;
}
.foot-socials { display: flex; gap: 0.65rem; }
.foot-socialLink {
  width: 38px; height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(0,212,255,0.4);
  border-radius: 50%;
  color: var(--cyan);
  background: rgba(0,212,255,0.08);
  transition: all 0.25s;
}
.foot-socialLink:hover {
  background: var(--cyan);
  color: #000;
  box-shadow: 0 0 16px rgba(0,212,255,0.6);
  transform: translateY(-2px);
}
.foot-navCol { display: flex; flex-direction: column; gap: 0.55rem; }
.foot-colTitle {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.35);
  margin-bottom: 0.45rem;
}
.foot-navLink {
  font-family: var(--font-mono);
  font-size: 0.86rem;
  color: #c8d8f0;
  letter-spacing: 0.05em;
  transition: color 0.2s, text-shadow 0.2s;
  padding: 3px 0;
}
.foot-navLink:hover {
  color: var(--cyan);
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.45);
}
.foot-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.85rem;
  padding-top: 1.4rem;
  padding-bottom: 1.6rem;
}
.foot-copy {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: #d8e6f8;
  letter-spacing: 0.06em;
  font-weight: 500;
}
.foot-credit {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: #d8e6f8;
  letter-spacing: 0.06em;
  font-weight: 500;
}
.foot-credit strong {
  color: var(--cyan);
  font-weight: 700;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
}
@media (max-width: 860px) {
  .foot-inner { grid-template-columns: 1fr 1fr; gap: 2rem; }
}
@media (max-width: 540px) {
  .foot-footer { padding-top: 2.5rem; }
  .foot-inner { grid-template-columns: 1fr; gap: 1.75rem; padding-bottom: 2rem; }
  .foot-bottom { flex-direction: column; align-items: flex-start; gap: 0.5rem; padding-top: 1.1rem; }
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
          <p className={"foot-tagline"}>The Robotics Society — Sathyabama<br />Sathyabama Institute of Science and Technology, Chennai</p>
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
        <span className={"foot-copy"}>© 2026 The Robotics Society — Sathyabama. All rights reserved.</span>
        <span className={"foot-credit"}>Website created and maintained by <strong>TRS Technical Team 2026</strong></span>
      </div>
    </footer>
  );
}
