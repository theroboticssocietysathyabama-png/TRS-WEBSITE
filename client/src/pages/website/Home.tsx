const css = `
.hm-page {
  padding-top: 0;
  overflow-x: hidden;
  width: 100%;
  max-width: 100vw;
}

/* Home page ticker placement: flush between Hero and Section 2 */
.hm-page .ongoing-ticker-wrap {
  margin-top: 0 !important;
}

/* ── Hero ─────────────────────────────────────────────── */
.hm-hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  background: transparent;
}
@media(max-width: 1024px) {
  .hm-hero {
    min-height: 100vh;
    min-height: 100dvh;
    min-height: 100svh;
    padding-top: calc(70px + 2rem);
    padding-bottom: 3.5rem;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }
}
@media(max-width: 480px) {
  .hm-hero {
    min-height: 100vh;
    min-height: 100dvh;
    min-height: 100svh;
    padding-top: calc(70px + 1.5rem);
    padding-bottom: 3rem;
  }
}

/* Minimal starfield background: allow fixed particle canvas to shine through entire page */
.hm-aboutSection,
.hm-robotSection,
.hm-ctaSection {
  background: transparent !important;
}

/* ── Dome Architectural Blueprint System (Two-Layer Decoupled Architecture) ── */
.hm-domeWrap {
  position: absolute;
  right: 2%;
  top: 50%;
  transform: translateY(-50%);
  width: clamp(400px, 44vw, 680px);
  max-height: 82vh;
  aspect-ratio: 560 / 500;
  z-index: 2;
  pointer-events: none;
  opacity: 0.92;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hm-domeParallax {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  will-change: transform;
}

@media (min-width: 1024px) and (max-width: 1280px) {
  .hm-domeWrap {
    right: 1%;
    width: clamp(370px, 42vw, 520px);
    max-height: 76vh;
    opacity: 0.88;
  }
}

/* Tablet (768px - 1023px): Centered ambient blueprint watermark */
@media (max-width: 1023px) {
  .hm-domeWrap {
    right: auto;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: clamp(340px, 60vw, 480px);
    max-height: 70vh;
    opacity: 0.36;
  }
}

/* Mobile Screens (< 768px down to 320px): Layered dome composition behind & around hero text */
@media (max-width: 767px) {
  .hm-domeWrap {
    right: auto;
    left: 50%;
    top: calc(50% - clamp(140px, 20vh, 175px));
    transform: translate(-50%, -50%);
    width: min(88vw, 360px);
    max-height: 65vh;
    opacity: 0.36;
  }
}

@media (max-width: 480px) and (max-height: 700px) {
  .hm-domeWrap {
    top: calc(50% - 150px);
  }
}

/* Compact Mobile (<= 360px) */
@media (max-width: 360px) {
  .hm-domeWrap {
    top: calc(50% - 135px);
    width: min(90vw, 310px);
    opacity: 0.34;
  }
}

/* Ultra-compact Mobile (<= 330px) */
@media (max-width: 330px) {
  .hm-domeWrap {
    top: calc(50% - 120px);
    width: min(92vw, 280px);
  }
}

/* ── Title wrapper — left side on desktop (>= 1024px), centered full width on screens < 1024px ──────── */
.hm-titleWrap {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  padding: 90px 2.5rem 2rem 4rem;
  width: 58%;
  max-width: 720px;
  box-sizing: border-box;
}
@media(max-width: 1024px) {
  .hm-titleWrap {
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
    padding: 0 1.5rem;
    align-items: center !important;
    text-align: center !important;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}
@media(max-width: 640px) {
  .hm-titleWrap {
    padding: 0 1.15rem;
    max-width: 100%;
  }
}
@media(max-width: 380px) {
  .hm-titleWrap {
    padding: 0 0.95rem;
  }
}

/* ── Big animated title — entrance driven by GSAP SplitText in HeroTitle.tsx ──── */
.hm-bigTitle {
  font-family: var(--font-display);
  font-weight: 900;
  text-transform: uppercase;
  line-height: 0.95;
  letter-spacing: -0.01em;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0;
  perspective: 900px;
  width: 100%;
  max-width: 100%;
}
@media(max-width: 1024px) {
  .hm-bigTitle {
    align-items: center !important;
    text-align: center !important;
    gap: 0.65rem;
  }
}
@media(max-width: 480px) {
  .hm-bigTitle {
    gap: 0.55rem;
  }
}
@media(max-width: 360px) {
  .hm-bigTitle {
    gap: 0.45rem;
  }
}
@media(max-width: 330px) {
  .hm-bigTitle {
    gap: 0.35rem;
  }
}

.hm-word {
  display: block;
  font-size: clamp(2.3rem, 6.6vw, 6rem);
  width: 100%;
  word-break: normal;
  overflow-wrap: normal;
}

@media(max-width: 1024px) {
  .hm-word {
    font-size: clamp(2.5rem, 11.5vw, 4.2rem);
    line-height: 1.15;
    letter-spacing: 0.05em;
    text-align: center !important;
  }
}
@media(max-width: 480px) {
  .hm-word {
    font-size: clamp(2.3rem, 11vw, 3.4rem);
    line-height: 1.15;
    letter-spacing: 0.04em;
    text-align: center !important;
  }
}
@media(max-width: 360px) {
  .hm-word {
    font-size: clamp(2rem, 10.2vw, 2.5rem);
    line-height: 1.16;
    letter-spacing: 0.03em;
    text-align: center !important;
  }
}
@media(max-width: 330px) {
  .hm-word {
    font-size: clamp(1.8rem, 9.4vw, 2.1rem);
    line-height: 1.18;
    letter-spacing: 0.02em;
    text-align: center !important;
  }
}

/* Reduced-motion fallback: SplitText doesn't run, so the word spans keep
   their original text — they need their own gradient fill directly. */
.hm-w1 { background-image: linear-gradient(90deg, #ffffff 0%, #cef4ff 60%, #7de8ff 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hm-w2 { background-image: linear-gradient(90deg, #e8f8ff 0%, #5dd8f8 40%, #00d4ff 80%, #00b8e0 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hm-w3 { background-image: linear-gradient(90deg, #40d8f8 0%, #00d4ff 45%, #00b0d8 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }

/* Individual characters */
.hd-char {
  display: inline-block;
  transform-style: preserve-3d;
  text-shadow: 0 0 40px rgba(0, 212, 255, 0.15);
}
.hm-w1 .hd-char { background-image: linear-gradient(90deg, #ffffff 0%, #cef4ff 60%, #7de8ff 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hm-w2 .hd-char { background-image: linear-gradient(90deg, #e8f8ff 0%, #5dd8f8 40%, #00d4ff 80%, #00b8e0 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hm-w3 .hd-char { background-image: linear-gradient(90deg, #40d8f8 0%, #00d4ff 45%, #00b0d8 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }

/* Mini robot */
.hm-titleRow {
  position: relative;
  width: 100%;
}
.hm-robot {
  position: absolute;
  top: 0;
  left: 0;
  width: 34px;
  height: 34px;
  pointer-events: none;
  z-index: 20;
  opacity: 0;
  transform-origin: 50% 100%;
  backface-visibility: hidden;
}
.hm-robot svg {
  display: block;
  border-radius: 8px;
  box-shadow: 0 0 8px 1px rgba(168, 85, 247, 0.55);
}
@media(max-width: 540px) {
  .hm-robot {
    width: 30px;
    height: 30px;
  }
  .hm-robot svg {
    width: 30px;
    height: 30px;
  }
}

/* Futuristic action buttons */
.hm-btn-rect {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding: 0.75rem 1.75rem;
  border-radius: 0px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  z-index: 10;
}
.hm-btn-primary {
  color: #fff;
  border: 1px solid var(--cyan);
  background: rgba(0, 212, 255, 0.05);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.1);
}
.hm-btn-primary::before {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 100%; height: 100%;
  background: var(--cyan);
  transition: left 0.3s ease;
  z-index: -1;
}
.hm-btn-primary:hover {
  color: #000;
  box-shadow: 0 0 25px rgba(0, 212, 255, 0.35);
}
.hm-btn-primary:hover::before {
  left: 0;
}

/* Secondary identity line under the main title */
.hm-heroSubtitle {
  font-family: var(--font-mono);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: clamp(0.95rem, 2vw, 1.4rem);
  margin: 0.65rem 0 0;
  color: var(--cyan);
  text-shadow: 0 0 18px rgba(0, 212, 255, 0.4);
  display: flex;
  align-items: baseline;
  max-width: 100%;
}
@media(max-width: 1024px) {
  .hm-heroSubtitle {
    font-size: clamp(1.35rem, 6vw, 2.1rem);
    margin: 1.6rem auto 0 auto;
    letter-spacing: 0.28em;
    justify-content: center !important;
    text-align: center !important;
  }
}
@media(max-width: 480px) {
  .hm-heroSubtitle {
    font-size: clamp(1.2rem, 5.6vw, 1.7rem);
    margin: 1.4rem auto 0 auto;
    letter-spacing: 0.25em;
    justify-content: center !important;
    text-align: center !important;
  }
}
@media(max-width: 360px) {
  .hm-heroSubtitle {
    font-size: 1.08rem;
    margin: 1.15rem auto 0 auto;
    letter-spacing: 0.2em;
    justify-content: center !important;
    text-align: center !important;
  }
}
@media(max-width: 330px) {
  .hm-heroSubtitle {
    font-size: 0.98rem;
    margin: 1rem auto 0 auto;
    letter-spacing: 0.16em;
    justify-content: center !important;
    text-align: center !important;
  }
}

/* Blinking terminal cursor after SATHYABAMA finishes decoding */
.hm-cursor {
  display: inline-block;
  margin-left: 0.15em;
  opacity: 0;
  color: var(--cyan);
}
.hm-cursorActive {
  opacity: 1;
  animation: hm-cursorBlink 0.9s steps(1) infinite;
}
.hm-cursorSettled {
  animation: none;
  opacity: 0;
  transition: opacity 0.6s ease;
}
@keyframes hm-cursorBlink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

/* Auto-rotating technical topic */
.hm-topicRotator {
  position: relative;
  margin: 1rem 0 0;
  min-height: 2.6em;
  display: flex;
  align-items: flex-start;
  width: 100%;
}
.hm-topicWord {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: clamp(1rem, 2.4vw, 1.4rem);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--cyan);
  text-shadow: 0 0 18px rgba(0, 212, 255, 0.35);
  max-width: 100%;
  overflow-wrap: break-word;
  will-change: transform, opacity, filter;
}
.hm-srOnly {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media(max-width: 1024px) {
  .hm-topicRotator {
    margin: 1.1rem auto 0 auto !important;
    min-height: 2.8em;
    justify-content: center !important;
    align-items: center !important;
    text-align: center !important;
  }
  .hm-topicWord {
    font-size: clamp(1rem, 4.2vw, 1.45rem);
    letter-spacing: 0.14em;
    text-align: center !important;
  }
}
@media(max-width: 480px) {
  .hm-topicWord {
    font-size: clamp(0.92rem, 3.8vw, 1.22rem);
    letter-spacing: 0.12em;
    text-align: center !important;
  }
}
@media(max-width: 340px) {
  .hm-topicWord {
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    text-align: center !important;
  }
}

/* Animated underline bar */
.hm-titleBar {
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #ffffff, #00d4ff, rgba(0,212,255,0.3));
  margin: 1.5rem 0 0;
  border-radius: 2px;
  opacity: 0;
  transition: width 0.7s cubic-bezier(0.4,0,0.2,1) 0.1s, opacity 0.3s ease 0.1s;
}
.hm-titleBarVisible {
  width: min(500px, 75vw);
  opacity: 1;
}
@media(max-width: 1024px) {
  .hm-titleBar {
    margin: 1.25rem auto 0 auto !important;
  }
  .hm-titleBarVisible {
    width: min(320px, 80vw) !important;
  }
}

/* Subtitle */
.hm-titleSub {
  font-family: var(--font-body);
  font-size: clamp(0.88rem, 1.6vw, 1.1rem);
  color: rgba(232,240,255,0.55);
  max-width: 500px;
  line-height: 1.85;
  margin: 1.25rem 0 0;
  letter-spacing: 0.02em;
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s;
}
.hm-titleSubVisible {
  opacity: 1;
  transform: translateY(0);
}

/* CTA buttons */
.hm-titleBtns {
  display: flex;
  gap: 1rem;
  justify-content: flex-start;
  flex-wrap: wrap;
  margin-top: 2rem;
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.6s ease 0.5s, transform 0.6s ease 0.5s;
  width: 100%;
}
.hm-titleBtnsVisible {
  opacity: 1;
  transform: translateY(0);
}
@media(max-width: 1024px) {
  .hm-titleBtns {
    justify-content: center !important;
    margin: 1.6rem auto 0 auto !important;
  }
}
@media(max-width: 680px) {
  .hm-titleBtns {
    margin-top: 1.6rem;
    justify-content: center !important;
  }
  .hm-titleBtns .hm-btn-rect {
    width: auto;
    min-width: 180px;
    padding: 0.8rem 1.75rem;
  }
}
@media(max-width: 360px) {
  .hm-titleBtns .hm-btn-rect {
    min-width: 160px;
    padding: 0.75rem 1.4rem;
    font-size: 0.76rem;
  }
}

@keyframes fadeIn  { from{opacity:0;} to{opacity:1;} }
@keyframes fadeUp  { from{opacity:0;transform:translateY(14px);} to{opacity:1;transform:none;} }

/* Scroll hint */
.hm-scrollHint {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  margin-top: 2.5rem;
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.4em;
  color: rgba(0,212,255,0.32);
  text-transform: uppercase;
  opacity: 0;
  transition: opacity 0.8s ease 0.9s;
}
.hm-scrollHintVisible { opacity: 1; }
@media(max-width: 1024px) {
  .hm-scrollHint {
    align-items: center !important;
    margin: 2rem auto 0 auto !important;
  }
}
.hm-scrollDot {
  width: 1px; height: 36px;
  background: linear-gradient(to bottom, var(--cyan), transparent);
  animation: scrollPulse 2.2s infinite;
}
@keyframes scrollPulse {
  0%  { transform:scaleY(0); transform-origin:top;    opacity:0; }
  40% { opacity:1; }
  50% { transform:scaleY(1); transform-origin:top; }
  51% { transform-origin:bottom; }
  100%{ transform:scaleY(0); transform-origin:bottom; opacity:0; }
}
@media(max-width:680px) {
  .hm-scrollHint { display:none; }
}

/* ── Ticker ───────────────────────────────────────── */
.hm-ticker {
  display: flex; align-items: center; overflow: hidden; height: 44px;
  border-top: 1px solid rgba(0,212,255,0.2);
  border-bottom: 1px solid rgba(0,212,255,0.2);
  background: linear-gradient(90deg, rgba(0,212,255,0.06), rgba(0,212,255,0.03));
}
.hm-tickerLabel {
  flex-shrink: 0; padding: 0 1.25rem;
  font-family: var(--font-mono); font-size: .65rem; font-weight: 700;
  letter-spacing: .28em; text-transform: uppercase; color: var(--cyan);
  border-right: 1px solid rgba(0,212,255,0.25);
  height: 100%; display: flex; align-items: center; gap: 8px; white-space: nowrap;
}
.hm-tickerTrack { flex: 1; overflow: hidden; }
.hm-tickerScroll { display: flex; white-space: nowrap; animation: tickerRun 30s linear infinite; }
.hm-tickerScroll:hover { animation-play-state: paused; }
@keyframes tickerRun { from{transform:translateX(0);}to{transform:translateX(-50%);} }
.hm-tickerItem {
  display: inline-block; padding: 0 2rem;
  font-family: var(--font-mono); font-size: .72rem; letter-spacing: .1em;
  color: rgba(232,240,255,.7); border-right: 1px solid rgba(0,212,255,.1);
}

/* ── About TRS Section ────────────────────────────── */
.hm-aboutSection {
  position: relative;
  overflow: hidden;
  padding: 4.8rem 0;
  background: #010208;
}
.hm-aboutContainer {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}
.hm-aboutHeading {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.3vw, 2.2rem);
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0 0 0.85rem 0;
  text-shadow: 0 0 25px rgba(0, 212, 255, 0.35);
  line-height: 1.25;
  text-align: left;
  width: 100%;
}
@media (min-width: 1024px) {
  .hm-aboutHeading {
    white-space: nowrap;
  }
}
.hm-aboutTagline {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 3.8vw, 2.8rem);
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: linear-gradient(90deg, #ffffff 0%, #00d4ff 50%, #7de8ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgba(0, 212, 255, 0.35);
  margin: 0 0 1.25rem 0;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: flex-start;
  line-height: 1.15;
  text-align: left;
  width: 100%;
}
.hm-aboutTagline::after {
  content: '';
  display: block;
  width: 70px;
  height: 2px;
  background: linear-gradient(90deg, var(--cyan), transparent);
  margin: 0.65rem 0 0 0;
  border-radius: 2px;
}
.hm-aboutParagraph {
  font-family: var(--font-body);
  font-size: clamp(1.02rem, 1.4vw, 1.15rem);
  font-weight: 500;
  line-height: 1.65;
  color: rgba(225, 235, 255, 0.82);
  letter-spacing: 0.015em;
  margin: 0;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
  width: 100%;
  max-width: 100%;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
  align-self: flex-start;
}

@media(max-width: 768px) {
  .hm-aboutSection {
    padding: 3rem 0;
  }
  .hm-aboutHeading {
    font-size: clamp(1.25rem, 4.8vw, 1.65rem);
    letter-spacing: 0.08em;
    margin-bottom: 0.75rem;
    white-space: normal;
  }
  .hm-aboutTagline {
    font-size: clamp(1.5rem, 5.2vw, 2.1rem);
    letter-spacing: 0.08em;
    margin-bottom: 1.15rem;
  }
  .hm-aboutTagline::after {
    margin-top: 0.55rem;
  }
  .hm-aboutParagraph {
    line-height: 1.6;
    font-size: 0.98rem;
  }
}
@media(max-width: 480px) {
  .hm-aboutSection {
    padding: 2.4rem 0;
  }
  .hm-aboutHeading {
    font-size: clamp(1.2rem, 5.2vw, 1.5rem);
    letter-spacing: 0.06em;
    margin-bottom: 0.7rem;
  }
  .hm-aboutTagline {
    font-size: 1.5rem;
    letter-spacing: 0.06em;
    margin-bottom: 1rem;
  }
  .hm-aboutParagraph {
    font-size: 0.95rem;
    line-height: 1.58;
  }
}
@media(max-width: 360px) {
  .hm-aboutHeading {
    font-size: 1.16rem;
    letter-spacing: 0.05em;
  }
}
@media(max-width: 330px) {
  .hm-aboutHeading {
    font-size: 1.12rem;
    letter-spacing: 0.04em;
  }
}
.hm-sectionHeader { display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:2.5rem; flex-wrap:wrap; gap:1rem; }

/* ── Scroll to Top Floating Button ─────────────────── */
.hm-scrollTop {
  position: fixed;
  bottom: 2.5rem;
  right: 2.5rem;
  z-index: 100;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--cyan);
  border: 1px solid var(--cyan);
  background: rgba(0, 0, 5, 0.85);
  backdrop-filter: blur(10px);
  padding: 0.6rem 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: floatFadeIn 0.3s ease forwards;
  display: flex;
  align-items: center;
  gap: 8px;
}
.hm-scrollTop:hover {
  background: var(--cyan);
  color: #000;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.4);
}
@keyframes floatFadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}


/* ── Robot 3D ─────────────────────────────────────── */
.hm-robotSection {
  padding: 4.8rem 0;
  background: var(--bg1);
  position: relative;
  overflow: hidden;
}
.hm-robotContainer {
  max-width: 960px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.hm-robotHeading {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 3.8vw, 2.5rem);
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #ffffff;
  text-align: center;
  margin: 0 auto 1.75rem;
  text-shadow: 0 0 25px rgba(0, 212, 255, 0.4);
  line-height: 1.25;
}
.hm-robotCanvasWrap {
  position: relative;
  width: 100%;
  max-width: 860px;
  height: 500px;
  border: 1px solid rgba(0,212,255,.14);
  border-radius: 16px;
  overflow: hidden;
  background: var(--bg0);
  margin: 0 auto;
  box-shadow: 0 0 40px rgba(0, 212, 255, 0.06), inset 0 0 30px rgba(0, 212, 255, 0.03);
}
.hm-robotCanvasWrap::before {
  content: ''; position: absolute; top: 12px; left: 12px; width: 14px; height: 14px;
  border-top: 2px solid var(--cyan); border-left: 2px solid var(--cyan); pointer-events: none; z-index: 10;
}
.hm-robotCanvasWrap::after {
  content: ''; position: absolute; bottom: 12px; right: 12px; width: 14px; height: 14px;
  border-bottom: 2px solid var(--cyan); border-right: 2px solid var(--cyan); pointer-events: none; z-index: 10;
}
.hm-robotLoading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  font-family: var(--font-mono);
  font-size: .8rem;
  letter-spacing: .2em;
  color: rgba(0,212,255,.5);
}
.hm-robotLabel {
  position: absolute;
  top: 14px;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-mono);
  font-size: .62rem;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: rgba(0,212,255,.45);
  white-space: nowrap;
  pointer-events: none;
  z-index: 10;
}
.hm-robotDesc {
  font-family: var(--font-body);
  font-size: clamp(1.02rem, 1.8vw, 1.25rem);
  font-weight: 700;
  line-height: 1.85;
  color: #e8f0ff;
  letter-spacing: 0.02em;
  margin: 2rem auto 0;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
  max-width: 920px;
}

/* ── Campus ───────────────────────────────────────── */
.hm-campusSection {
  position: relative;
  min-height: 520px;
  padding: 4.8rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.hm-campusBg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 35%;
  transform: scale(1.04);
  transition: transform 8s ease;
  filter: contrast(1.08) brightness(1.05);
}
.hm-campusSection:hover .hm-campusBg {
  transform: scale(1);
}
.hm-campusOverlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(0,0,0,.75) 0%, rgba(0,0,5,.55) 100%);
}
.hm-campusContent {
  position: relative;
  z-index: 2;
  max-width: 920px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.hm-campusDesc {
  font-family: var(--font-body);
  font-size: clamp(1.02rem, 1.8vw, 1.25rem);
  font-weight: 700;
  line-height: 1.85;
  color: #e8f0ff;
  letter-spacing: 0.02em;
  margin: 1.25rem auto 2.2rem;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
  max-width: 900px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85);
}
.hm-campusStats {
  display: flex;
  gap: 0;
  border: 1px solid rgba(0,212,255,.2);
  border-radius: 8px;
  overflow: hidden;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  background: rgba(2, 6, 20, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.hm-cstat {
  padding: 1rem 1.75rem;
  border-right: 1px solid rgba(0,212,255,.15);
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: background .3s;
}
.hm-cstat:last-child {
  border-right: none;
}
.hm-cstat:hover {
  background: rgba(0,212,255,.08);
}
.hm-cstatVal {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 900;
  color: var(--cyan);
  text-shadow: 0 0 16px rgba(0,212,255,.4);
}
.hm-cstatLabel {
  font-family: var(--font-mono);
  font-size: .65rem;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgba(232,240,255,.85);
}

@media(max-width: 768px) {
  .hm-robotSection {
    padding: 3rem 0;
  }
  .hm-robotHeading {
    margin-bottom: 1.4rem;
  }
  .hm-robotDesc {
    font-size: 0.96rem;
    line-height: 1.75;
    margin-top: 1.5rem;
  }
  .hm-campusSection {
    padding: 3rem 0;
    min-height: 440px;
  }
  .hm-campusBg {
    background-position: center 20%;
    transform: scale(1);
    filter: contrast(1.1) brightness(1.15) saturate(1.15);
  }
  .hm-campusOverlay {
    background: linear-gradient(180deg, rgba(1, 2, 10, 0.65) 0%, rgba(1, 2, 10, 0.32) 45%, rgba(1, 2, 10, 0.78) 100%);
  }
  .hm-campusDesc {
    font-size: 0.96rem;
    line-height: 1.75;
    margin: 1rem auto 1.75rem;
  }
}
@media(max-width: 600px) {
  .hm-campusStats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    width: 100%;
    max-width: 360px;
    border-radius: 12px;
  }
  .hm-cstat {
    padding: 0.85rem 1rem;
    border-right: 1px solid rgba(0,212,255,.15);
    border-bottom: 1px solid rgba(0,212,255,.15);
    background: rgba(3, 8, 28, 0.82);
  }
  .hm-cstat:nth-child(2n) {
    border-right: none;
  }
  .hm-cstat:nth-last-child(-n+2) {
    border-bottom: none;
  }
  .hm-cstatVal {
    font-size: 1.5rem;
  }
}
@media(max-width: 480px) {
  .hm-robotSection {
    padding: 2.4rem 0;
  }
  .hm-campusSection {
    padding: 2.4rem 0;
    min-height: 400px;
  }
  .hm-campusBg {
    background-position: center 18%;
  }
  .hm-campusOverlay {
    background: linear-gradient(180deg, rgba(1, 2, 10, 0.6) 0%, rgba(1, 2, 10, 0.25) 45%, rgba(1, 2, 10, 0.72) 100%);
  }
}

/* ── CTA ──────────────────────────────────────────── */
.hm-ctaSection { background:var(--bg1); }
.hm-ctaContent { text-align:center; position:relative; z-index:1; }
.hm-ctaDesc {
  font-size: 1.05rem;
  color: rgba(232,240,255,1);
  max-width: 540px;
  margin: 1.25rem auto 0;
  line-height: 1.8;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}
@media(max-width: 480px) {
  .hm-ctaDesc { font-size:0.95rem; line-height:1.68; margin:0.85rem auto 0; }
}

/* ── Responsive ───────────────────────────────────── */
@media(max-width:900px) {
  .hm-robotCanvasWrap { height:400px; }
  .hm-scrollTop { bottom: 1.25rem; right: 1.25rem; }
}
@media(max-width:680px) {
  .hm-robotCanvasWrap { height:350px; border-radius: 14px; }
}
@media(max-width:400px) {
  .hm-robotCanvasWrap { height:310px; }
}
`;

import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import DomeSVG from '../../components/DomeSVG';
import HeroCanvas from '../../components/HeroCanvas';
import HeroTitle from '../../components/HeroTitle';
import HeroTopicRotator from '../../components/HeroTopicRotator';
import HeroLabBackground from '../../components/HeroLabBackground';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import TickerBar from '../../components/TickerBar';
const Robot3D = lazy(() => import('../../components/Robot3D'));

export default function Home({ splashDone = false }: { splashDone?: boolean }) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [robotVisible, setRobotVisible] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const robotSectionRef = useRef<HTMLElement>(null);
  useScrollAnimations(pageRef);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) setShowScrollTop(true);
      else setShowScrollTop(false);
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  useEffect(() => {
    if (!splashDone) return;
    const el = robotSectionRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRobotVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRobotVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [splashDone]);

  const scrollToRobot = () => {
    setRobotVisible(true);
    const el = document.getElementById('robot-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={"hm-page"} ref={pageRef}>
      <style>{css}</style>

      {/* Minimal dark star/particle field — fixed full-page background */}
      {splashDone && <HeroCanvas fixed />}

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className={"hm-hero"}>
        {/* Dark futuristic robotics/AI laboratory background visual system */}
        <HeroLabBackground active={splashDone} />

        {/* Dome SVG — architectural blueprint with two-layer decoupled positioning & parallax */}
        <div className={"hm-domeWrap"}>
          <div className={"hm-domeParallax"} data-parallax="0.08">
            <DomeSVG active={splashDone} />
          </div>
        </div>

        {/* Title + sub — left aligned */}
        <div className={"hm-titleWrap"}>
          <HeroTitle active={splashDone} />

          {/* Auto-rotating technical topic — not scroll-triggered, starts
              once the splash intro finishes and loops on its own. */}
          <HeroTopicRotator active={splashDone} />

          <div className={`${"hm-titleBar"} ${splashDone ? "hm-titleBarVisible" : ''}`} />
          <div className={`${"hm-titleBtns"} ${splashDone ? "hm-titleBtnsVisible" : ''}`}>
            <button type="button" onClick={scrollToRobot} className="hm-btn-rect hm-btn-primary"><span>Explore More</span></button>
          </div>
          <div className={`${"hm-scrollHint"} ${splashDone ? "hm-scrollHintVisible" : ''}`}>
            <div className={"hm-scrollDot"} />
            <span>SCROLL</span>
          </div>
        </div>
      </section>

      {/* ── TICKER ────────────────────────────────────────── */}
      <TickerBar />

      {/* ── ABOUT TRS ─────────────────────────────────────── */}
      <section className={`section section-dark ${"hm-aboutSection"}`}>
        <div className="container">
          <div className={"hm-aboutContainer"} data-reveal="up">
            <h2 className={"hm-aboutHeading"}>
              THE ROBOTICS SOCIETY — SATHYABAMA
            </h2>
            <div className={"hm-aboutTagline"}>
              ENGINEERING TOMORROW
            </div>
            <p className={"hm-aboutParagraph"}>
              The Robotics Society — Sathyabama is a dynamic student community dedicated to advancing robotics, artificial intelligence, and emerging technologies. We cultivate an environment where curiosity transforms into meaningful experimentation, innovation, and engineering excellence. Through technical workshops, hackathons, research initiatives, and hands-on projects, we encourage students to explore beyond conventional learning. Our community bridges theoretical foundations with practical implementation, enabling members to develop industry-relevant technical expertise. From autonomous robotics to intelligent software systems, we explore interdisciplinary solutions to contemporary technological challenges. We foster collaboration, critical thinking, leadership, and continuous learning among aspiring engineers and innovators.
            </p>
          </div>
        </div>
      </section>

      {/* ── CAMPUS ────────────────────────────────────────── */}
      <section id="campus" className={"hm-campusSection"}>
        <div className={"hm-campusBg"} style={{ backgroundImage: "url('/assets/backgrounds/campus-bg.jpg')" }} data-parallax="0.06" />
        <div className={"hm-campusOverlay"} />
        <div className={`container ${"hm-campusContent"}`} data-reveal="up">
          <p className="section-label">Our Campus</p>
          <h2 className="section-title">Where <span className="accent">Innovation</span> Lives</h2>
          <p className={"hm-campusDesc"}>
            Discover the vibrant Sathyabama campus where ideas transform into experimentation, collaboration, and innovation. Our spaces provide an ecosystem where aspiring engineers can learn, build, and explore emerging technologies.
          </p>
          <div className={"hm-campusStats"} data-reveal-group data-reveal-stagger="0.08">
            {[['140', 'Acre Campus'], ['A++', 'NAAC Grade'], ['Cat-I', 'UGC Category'], ['ISRO', 'Partner']].map(([v, l]) => (
              <div key={l} className={"hm-cstat"} data-reveal-item data-reveal="scale">
                <span className={"hm-cstatVal"}>{v}</span>
                <span className={"hm-cstatLabel"}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROBOT 3D SHOWCASE ────────────────────────────── */}
      <section id="robot-showcase" ref={robotSectionRef} className={"hm-robotSection"}>
        <div className="container">
          <div className={"hm-robotContainer"} data-reveal="up">
            <h2 className={"hm-robotHeading"}>
              TRS OPTIMUS PRIME
            </h2>

            <div className={"hm-robotCanvasWrap"}>
              <Suspense fallback={<div className={"hm-robotLoading"}>⬡ LOADING UNIT-01...</div>}>
                {robotVisible && <Robot3D />}
              </Suspense>
              <div className={"hm-robotLabel"}>OPTIMUS PRIME // AUTOBOT UNIT SCAN</div>
            </div>

            <p className={"hm-robotDesc"}>
              Optimus Prime is a 3D robotic concept envisioned and designed by the Technical Team of The Robotics Society — Sathyabama. This virtual prototype represents our vision of transforming ideas into a real-world robotic system. Through continuous experimentation, simulation, and engineering research, we are working towards bringing Optimus Prime from a 3D model to a functional robotic platform.
            </p>
          </div>
        </div>
      </section>

      {/* ── JOIN CTA ──────────────────────────────────────── */}
      <section className={`section ${"hm-ctaSection"}`}>
        <div className={`container ${"hm-ctaContent"}`} data-reveal="scale">
          <p className="section-label">Membership</p>
          <h2 className="section-title">Ready to <span className="accent">Build</span>?</h2>
          <p className={"hm-ctaDesc"}>
            Join TRS and get access to the hardware lab, mentorship, competition teams, and a crew that's serious about robotics.
          </p>
          <Link to="/join" className="btn" style={{ marginTop: '2rem' }}>
            <span>Apply Now →</span>
          </Link>
        </div>
      </section>

      {/* Floating back-to-top button */}
      {showScrollTop && (
        <button className="hm-scrollTop" onClick={scrollToTop} aria-label="Scroll to top">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(-90deg)', marginRight: 2 }}>
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
          Top
        </button>
      )}

      <Footer />
    </div>
  );
}
