const css = `
.foot-footer {
  position: relative;
  z-index: 10;
  background: #01030a;
  border-top: 1px solid rgba(0, 212, 255, 0.16);
  padding-top: 4.2rem;
  overflow: hidden;
}

/* ── Main Footer Grid (Navigation, Connect, Brand on Right) ── */
.foot-grid {
  display: grid;
  grid-template-columns: 1.2fr 1.6fr 2fr;
  gap: 3.5rem;
  padding-bottom: 3.2rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.12);
  align-items: start;
}

/* ── Columns ── */
.foot-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.foot-colTitle {
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 8px;
}
.foot-colTitle::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 1px;
  background: var(--cyan);
  box-shadow: 0 0 8px var(--cyan);
}

.foot-navLinks {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
}

.foot-navLink {
  font-family: var(--font-mono);
  font-size: 0.84rem;
  color: rgba(232, 240, 255, 0.75);
  letter-spacing: 0.05em;
  transition: all 0.22s ease;
  padding: 2px 0;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
}
.foot-navLink:hover {
  color: var(--cyan);
  transform: translateX(4px);
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.45);
}

/* ── Connect Section ── */
.foot-connectText {
  font-family: var(--font-body);
  font-size: 0.92rem;
  color: #a8bed8;
  line-height: 1.6;
  margin-bottom: 1.2rem;
  max-width: 320px;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}

.foot-socialsRow {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.foot-socialIconBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: rgba(2, 8, 28, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.22);
  color: var(--cyan);
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  text-decoration: none;
  flex-shrink: 0;
}
.foot-socialIconBtn:hover {
  background: rgba(0, 212, 255, 0.16);
  border-color: var(--cyan);
  color: #ffffff;
  transform: translateY(-3px);
  box-shadow: 0 0 18px rgba(0, 212, 255, 0.45);
}
.foot-socialSvg {
  width: 18px;
  height: 18px;
  transition: transform 0.25s ease;
}
.foot-socialIconBtn:hover .foot-socialSvg {
  transform: scale(1.12);
}

/* ── TRS Brand on the RIGHT (Desktop) ── */
.foot-brandRight {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  justify-content: flex-start;
  width: 100%;
}

.foot-logoLink {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.1rem;
  text-decoration: none;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
}
.foot-logoLink:hover {
  transform: translateY(-3px) scale(1.05);
  opacity: 0.95;
}

.foot-logoImg {
  width: 68px;
  height: 68px;
  object-fit: contain;
  display: block;
  background: transparent;
  filter: drop-shadow(0 0 16px rgba(0, 212, 255, 0.45));
}

.foot-brandTitle {
  font-family: var(--font-display);
  font-size: 1.12rem;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 0 16px rgba(0, 212, 255, 0.35);
  margin-bottom: 0.4rem;
  line-height: 1.3;
  width: 100%;
}

.foot-brandSub {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--cyan);
  margin-bottom: 0.85rem;
  line-height: 1.45;
  width: 100%;
}

.foot-desc {
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 500;
  color: #b8cbe4;
  line-height: 1.65;
  letter-spacing: 0.015em;
  max-width: 380px;
  margin: 0 auto;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}

/* ── Bottom Bar ── */
.foot-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.85rem;
  padding-top: 1.5rem;
  padding-bottom: 1.8rem;
}
.foot-copy, .foot-credit {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: #b0c4de;
  letter-spacing: 0.05em;
  font-weight: 500;
}
.foot-credit strong {
  color: var(--cyan);
  font-weight: 700;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
}

/* ── Responsive Breakpoints ── */
@media (max-width: 1100px) and (min-width: 861px) {
  .foot-grid {
    grid-template-columns: 1.1fr 1.4fr 1.8fr;
    gap: 2.5rem;
  }
  .foot-brandTitle {
    font-size: 1.05rem;
  }
}

@media (max-width: 860px) and (min-width: 641px) {
  .foot-grid {
    grid-template-columns: 1fr 1fr;
    gap: 2.2rem 2rem;
  }
  .foot-brandRight {
    grid-column: 1 / -1;
    order: -1;
    margin-bottom: 1.5rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid rgba(0, 212, 255, 0.12);
  }
}

@media (max-width: 640px) {
  .foot-footer {
    padding-top: 3.2rem;
  }
  .foot-grid {
    grid-template-columns: 1.1fr 1fr;
    gap: 2rem 1.25rem;
    padding-bottom: 2rem;
  }
  .foot-brandRight {
    grid-column: 1 / -1;
    order: -1;
    margin-bottom: 1.5rem;
    padding-bottom: 1.8rem;
    border-bottom: 1px solid rgba(0, 212, 255, 0.12);
  }
  .foot-logoImg {
    width: 56px;
    height: 56px;
  }
  .foot-brandTitle {
    font-size: 1.02rem;
    letter-spacing: 0.05em;
  }
  .foot-brandSub {
    font-size: 0.72rem;
    margin-bottom: 0.75rem;
  }
  .foot-desc {
    font-size: 0.88rem;
    line-height: 1.6;
    max-width: 100%;
  }
  .foot-col-nav {
    grid-column: 1 / 2;
  }
  .foot-col-connect {
    grid-column: 2 / 3;
  }
  .foot-connectText {
    max-width: 100%;
    font-size: 0.88rem;
    margin-bottom: 1rem;
  }
  .foot-socialsRow {
    gap: 0.65rem;
  }
  .foot-socialIconBtn {
    width: 40px;
    height: 40px;
  }
  .foot-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    padding-top: 1.2rem;
    padding-bottom: 1.6rem;
  }
}

@media (max-width: 370px) {
  .foot-grid {
    grid-template-columns: 1fr;
    gap: 1.8rem;
  }
  .foot-col-nav, .foot-col-connect {
    grid-column: 1 / -1;
  }
}
`;

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className={"foot-footer"}>
      <style>{css}</style>
      <div className="container">
        <div className={"foot-grid"}>

          {/* 1. Left Column: Navigation */}
          <div className={"foot-col foot-col-nav"}>
            <span className={"foot-colTitle"}>Navigation</span>
            <div className={"foot-navLinks"}>
              <Link to="/" className={"foot-navLink"}>Home</Link>
              <Link to="/about" className={"foot-navLink"}>About</Link>
              <Link to="/team" className={"foot-navLink"}>Team</Link>
              <Link to="/events" className={"foot-navLink"}>Events</Link>
              <Link to="/gallery" className={"foot-navLink"}>Gallery</Link>
              <Link to="/blog" className={"foot-navLink"}>Blog</Link>
              <Link to="/join" className={"foot-navLink"}>Join</Link>
            </div>
          </div>

          {/* 2. Middle Column: Connect (Icons Only) */}
          <div className={"foot-col foot-col-connect"}>
            <span className={"foot-colTitle"}>Connect</span>
            <p className={"foot-connectText"}>
              Engage with our technical community or reach out for collaborations.
            </p>
            <div className={"foot-socialsRow"}>
              <a
                href="https://www.instagram.com/trs.sist"
                target="_blank"
                rel="noopener noreferrer"
                className={"foot-socialIconBtn"}
                aria-label="Instagram"
                title="Instagram"
              >
                <svg className={"foot-socialSvg"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/the-robotics-society-sathyabama/"
                target="_blank"
                rel="noopener noreferrer"
                className={"foot-socialIconBtn"}
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg className={"foot-socialSvg"} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a
                href="mailto:theroboticssocietysathyabama@gmail.com"
                className={"foot-socialIconBtn"}
                aria-label="Email"
                title="Email"
              >
                <svg className={"foot-socialSvg"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <polyline points="2,4 12,13 22,4"/>
                </svg>
              </a>
            </div>
          </div>

          {/* 3. Right Column: TRS Logo & Society Brand Details */}
          <div className={"foot-brandRight"}>
            <Link to="/" className={"foot-logoLink"} aria-label="The Robotics Society — Sathyabama Home">
              <img
                src="/assets/logos/trs-transparent-logo.png"
                alt="The Robotics Society Sathyabama Logo"
                className={"foot-logoImg"}
              />
            </Link>
            <div className={"foot-brandTitle"}>The Robotics Society — Sathyabama</div>
            <p className={"foot-brandSub"}>Sathyabama Institute of Science and Technology, Chennai</p>
            <p className={"foot-desc"}>
              A dynamic student community dedicated to advancing robotics, artificial intelligence, and purposeful engineering innovation through experimentation, collaboration, and continuous learning.
            </p>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Credit */}
        <div className={"foot-bottom"}>
          <span className={"foot-copy"}>© 2026 The Robotics Society — Sathyabama. All rights reserved.</span>
          <span className={"foot-credit"}>Website created and maintained by <strong>TRS Technical Team 2026</strong></span>
        </div>
      </div>
    </footer>
  );
}
