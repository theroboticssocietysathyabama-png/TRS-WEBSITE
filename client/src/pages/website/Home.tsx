const css = `
.hm-page { padding-top: 0; }

/* ── Hero ─────────────────────────────────────────────── */
.hm-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  background: #000005;
}

/* Cyber grid background pattern overlay with slow scanning motion */
@keyframes gridScan {
  from { background-position: 0 0; }
  to   { background-position: 0 60px; }
}
.hm-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(to right, rgba(0, 212, 255, 0.02) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 212, 255, 0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  background-position: center;
  pointer-events: none;
  z-index: 1;
  animation: gridScan 15s linear infinite;
}

/* Dome — right side, full height */
.hm-domeWrap {
  position: absolute;
  right: -2%; top: 36%;
  transform: translateY(-50%);
  width: 46%; max-width: 520px;
  aspect-ratio: 1;
  z-index: 2; pointer-events: none;
  opacity: 0.85;
}
@media(max-width:860px){ .hm-domeWrap{ width:55%; opacity:.5; right:-4%; } }
@media(max-width:540px){ .hm-domeWrap{ display:none; } }

/* ── Title wrapper — left side ───────────────────────── */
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
}
@media(max-width:860px){ .hm-titleWrap{ width:80%; padding: 90px 2rem 2rem; } }
@media(max-width:540px){ .hm-titleWrap{ width:100%; padding: 80px 1.5rem 2rem; } }

/* ── Big animated title — entrance now driven by GSAP SplitText in
   HeroTitle.tsx (per-character 3D flip-up), not this CSS transition.
   These rules only set the static look (size, layout, per-word gradient);
   .hd-char below is where the actual gradient fill + GSAP transform/
   opacity/filter live, since SplitText moves the text into per-character
   spans nested inside these word wrappers. ─────────────────────────── */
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
  perspective: 900px; /* gives the per-character rotateX flip real depth */
}

.hm-word {
  display: block;
  font-size: clamp(2.2rem, 6.6vw, 6rem);
}

/* Reduced-motion fallback: SplitText doesn't run, so the word spans keep
   their original text — they need their own gradient fill directly. */
.hm-w1 { background-image: linear-gradient(90deg, #ffffff 0%, #cef4ff 60%, #7de8ff 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hm-w2 { background-image: linear-gradient(90deg, #e8f8ff 0%, #5dd8f8 40%, #00d4ff 80%, #00b8e0 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hm-w3 { background-image: linear-gradient(90deg, #40d8f8 0%, #00d4ff 45%, #00b0d8 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }

/* Individual characters — created by SplitText at runtime, GSAP animates
   opacity/y/rotateX/filter on these directly (inline styles), so no CSS
   transition here. Gradient fill matches the word each character belongs
   to via the hm-w{n} class SplitText's wrapper is tagged with. */
.hd-char {
  display: inline-block;
  transform-style: preserve-3d;
  text-shadow: 0 0 40px rgba(0, 212, 255, 0.15);
}
.hm-w1 .hd-char { background-image: linear-gradient(90deg, #ffffff 0%, #cef4ff 60%, #7de8ff 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hm-w2 .hd-char { background-image: linear-gradient(90deg, #e8f8ff 0%, #5dd8f8 40%, #00d4ff 80%, #00b8e0 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hm-w3 .hd-char { background-image: linear-gradient(90deg, #40d8f8 0%, #00d4ff 45%, #00b0d8 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }

/* Small robot that hops across "THE ROBOTICS SOCIETY", landing on each
   letter in sync with its stomp-down entrance (see HeroTitle.tsx). Purely
   decorative — position/opacity/rotate driven entirely by GSAP.
   No filter here on purpose: animating filter together with transform
   forces the browser to re-rasterize the element every frame instead of
   just compositing it, which was the main source of the animation lag.
   The glow is a plain box-shadow on the SVG itself instead — much
   cheaper to composite alongside a moving transform. */
.hm-titleRow {
  position: relative;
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

/* Stable secondary identity line under the main title. Always visible as
   a container — the terminal-style scramble decode (GSAP ScrambleTextPlugin,
   in HeroTitle.tsx) fills the text in, so there's nothing to reveal at the
   container level; a transform/opacity entrance here would just fight it. */
.hm-heroSubtitle {
  font-family: var(--font-mono);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: clamp(0.95rem, 2vw, 1.4rem);
  margin: 0.5rem 0 0;
  color: var(--cyan);
  text-shadow: 0 0 18px rgba(0, 212, 255, 0.4);
  display: flex;
  align-items: baseline;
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

/* Auto-rotating technical topic, directly under the stable title/subtitle.
   min-height reserves room for the tallest wrapped case so topic changes
   don't shift the buttons/scroll-hint below it. */
.hm-topicRotator {
  position: relative;
  margin: 1rem 0 0;
  min-height: 2.6em;
  display: flex;
  align-items: flex-start;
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
@media(max-width:540px) {
  .hm-topicRotator { min-height: 3.2em; }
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
}
.hm-titleBtnsVisible {
  opacity: 1;
  transform: translateY(0);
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
  .hm-titleBtns { flex-direction:column; }
  .hm-titleBtns .hm-btn-rect { width:200px; justify-content:center; }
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

/* ── About ────────────────────────────────────────── */
.hm-aboutGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
.hm-aboutDesc { font-size: 1.05rem; color: rgba(232,240,255,1); line-height: 1.9; margin-top: 1.25rem; }
.hm-pillars { display: flex; flex-direction: column; gap: 1px; }
.hm-pillar {
  display: flex; gap: 1.25rem; align-items: flex-start; padding: 1.4rem;
  background: rgba(0,212,255,.03); border: 1px solid var(--border);
  transition: all .28s; position: relative;
}
.hm-pillar::before {
  content:''; position:absolute; left:0; top:0; bottom:0; width:2px;
  background:var(--cyan); transform:scaleY(0); transition:transform .28s; transform-origin:bottom;
}
.hm-pillar:hover::before { transform:scaleY(1); }
.hm-pillarIcon { font-size:1.3rem; flex-shrink:0; width:40px; height:40px; display:flex; align-items:center; justify-content:center; border:1px solid var(--border); color:var(--cyan); }
.hm-pillarIcon svg { width: 20px; height: 20px; }
.hm-pillarTitle { font-family:var(--font-display); font-size:.85rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--cyan); margin-bottom:4px; }
.hm-pillarBody { font-size:.95rem; color:rgba(232,240,255,1); line-height:1.65; }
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

/* ── Events ───────────────────────────────────────── */
.hm-eventCard { padding: 1.75rem; overflow: hidden; }
.hm-eventType {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.45), 0 0 1px rgba(255, 255, 255, 0.9);
  margin: 0.75rem 0 0.4rem;
}
.hm-eventTitle {
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.4), 0 0 2px rgba(255, 255, 255, 0.85);
  margin-bottom: 0.6rem;
  line-height: 1.3;
}
.hm-eventDesc {
  font-size: 0.98rem;
  font-weight: 500;
  color: #ffffff;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.25), 0 0 1px rgba(255, 255, 255, 0.7);
  line-height: 1.7;
  margin-bottom: 1.1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.hm-eventMeta {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 500;
  color: #ffffff;
  text-shadow: 0 0 6px rgba(0, 212, 255, 0.3), 0 0 1px rgba(255, 255, 255, 0.7);
  border-top: 1px solid rgba(0, 212, 255, 0.1);
  padding-top: 0.9rem;
  margin-top: 0.9rem;
}
.hm-eventMeta svg {
  color: var(--cyan);
  filter: drop-shadow(0 0 5px rgba(0, 212, 255, 0.65));
}
.hm-regLink { display:inline-flex; margin-top:.9rem; font-family:var(--font-mono); font-size:.72rem; letter-spacing:.16em; color:var(--cyan); border:1px solid rgba(0,212,255,.25); padding:6px 14px; transition:all .2s; }
.hm-regLink:hover { background:rgba(0,212,255,.08); border-color:var(--cyan); }

/* ── Robot 3D ─────────────────────────────────────── */
.hm-robotSection { padding:6rem 0; background:var(--bg1); position:relative; overflow:hidden; }
.hm-robotGrid { display:grid; grid-template-columns:1fr 1fr; gap:4rem; align-items:center; }
.hm-robotCanvasWrap {
  position:relative; width:100%; height:520px;
  border:1px solid rgba(0,212,255,.12); border-radius:16px;
  overflow:hidden; background:var(--bg0);
  animation:robotFloat 5s ease-in-out infinite;
}
.hm-robotCanvasWrap::before {
  content: ''; position: absolute; top: 12px; left: 12px; width: 14px; height: 14px;
  border-top: 2px solid var(--cyan); border-left: 2px solid var(--cyan); pointer-events: none; z-index: 10;
}
.hm-robotCanvasWrap::after {
  content: ''; position: absolute; bottom: 12px; right: 12px; width: 14px; height: 14px;
  border-bottom: 2px solid var(--cyan); border-right: 2px solid var(--cyan); pointer-events: none; z-index: 10;
}
@keyframes robotFloat { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-14px);} }
.hm-robotLoading { display:flex; align-items:center; justify-content:center; height:100%; font-family:var(--font-mono); font-size:.8rem; letter-spacing:.2em; color:rgba(0,212,255,.5); }
.hm-robotLabel { position:absolute; top:12px; left:50%; transform:translateX(-50%); font-family:var(--font-mono); font-size:.62rem; letter-spacing:.22em; text-transform:uppercase; color:rgba(0,212,255,.45); white-space:nowrap; }
.hm-robotName { position:absolute; bottom:-2.4rem; left:50%; transform:translateX(-50%); font-family:var(--font-display); font-size:1.4rem; font-weight:900; letter-spacing:.16em; text-transform:uppercase; color:#fff; white-space:nowrap; text-shadow:0 0 8px #00d4ff,0 0 22px #00d4ff,0 0 45px rgba(0,212,255,.8); }
.hm-robotInfo {}
.hm-robotDesc { font-size:1.05rem; color:rgba(232,240,255,1); line-height:1.9; margin:1.25rem 0 2rem; }
.hm-robotStats { display:grid; grid-template-columns:repeat(2,1fr); gap:1px; background:var(--border); border:1px solid var(--border); }
.hm-robotStat { padding:1rem 1.25rem; background:var(--bg2); transition:background .22s; }
.hm-robotStat:hover { background:rgba(0,212,255,.04); }
.hm-robotStatVal { font-family:var(--font-display); font-size:1rem; font-weight:800; color:var(--cyan); text-shadow:0 0 12px rgba(0,212,255,.4); }
.hm-robotStatKey { font-family:var(--font-mono); font-size:.65rem; letter-spacing:.18em; text-transform:uppercase; color:var(--muted); margin-top:3px; }

/* ── Campus ───────────────────────────────────────── */
.hm-campusSection { position:relative; height:520px; display:flex; align-items:center; overflow:hidden; }
.hm-campusBg { position:absolute; inset:0; background-size:cover; background-position:center 35%; transform:scale(1.04); transition:transform 8s ease; }
.hm-campusSection:hover .hm-campusBg { transform:scale(1); }
.hm-campusOverlay { position:absolute; inset:0; background:linear-gradient(135deg,rgba(0,0,0,.88) 0%,rgba(0,0,5,.72) 100%); }
.hm-campusContent { position:relative; z-index:2; max-width:640px; }
.hm-campusDesc { font-size:1rem; color:rgba(232,240,255,1); line-height:1.85; margin:1.25rem 0 2.5rem; }
.hm-campusStats { display:flex; gap:0; border:1px solid rgba(0,212,255,.15); width:fit-content; }
.hm-cstat { padding:1rem 1.75rem; border-right:1px solid rgba(0,212,255,.12); display:flex; flex-direction:column; gap:3px; transition:background .3s; }
.hm-cstat:last-child { border-right:none; }
.hm-cstat:hover { background:rgba(0,212,255,.05); }
.hm-cstatVal { font-family:var(--font-display); font-size:1.8rem; font-weight:900; color:var(--cyan); text-shadow:0 0 16px rgba(0,212,255,.4); }
.hm-cstatLabel { font-family:var(--font-mono); font-size:.65rem; letter-spacing:.18em; text-transform:uppercase; color:rgba(232,240,255,.75); }

/* ── CTA ──────────────────────────────────────────── */
.hm-ctaSection { background:var(--bg1); }
.hm-ctaContent { text-align:center; position:relative; z-index:1; }
.hm-ctaDesc { font-size:1.1rem; color:rgba(232,240,255,1); max-width:540px; margin:1.25rem auto 0; line-height:1.9; }

/* ── Blog ─────────────────────────────────────────── */
.hm-blogCard { padding:2rem; display:flex; flex-direction:column; text-decoration:none; }
.hm-blogTag { font-family:var(--font-mono); font-size:.65rem; letter-spacing:.22em; text-transform:uppercase; color:var(--cyan); opacity:.8; margin-bottom:.75rem; }
.hm-blogTitle { font-family:var(--font-display); font-size:1rem; font-weight:800; color:var(--white); line-height:1.4; margin-bottom:.65rem; }
.hm-blogExcerpt { font-size:.9rem; color:rgba(232,240,255,1); line-height:1.72; flex:1; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; margin-bottom:1.25rem; }
.hm-blogMeta { display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:.68rem; color:var(--muted); }

/* ── Responsive ───────────────────────────────────── */
@media(max-width:900px) {
  .hm-aboutGrid { grid-template-columns:1fr; gap:2.5rem; }
  .hm-robotGrid  { grid-template-columns:1fr; gap:3rem; }
  .hm-robotCanvasWrap { height:420px; }
  .hm-robotName { font-size:1.1rem; bottom:-2rem; }
  .hm-campusSection { height:auto; padding:3.5rem 0; }
  .hm-scrollTop { bottom: 1.5rem; right: 1.5rem; }
}
@media(max-width:680px) {
  .hm-campusStats { flex-wrap:wrap; }
  .hm-robotCanvasWrap { height:360px; }
}
`;

import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import DomeSVG from '../../components/DomeSVG';
import HeroCanvas from '../../components/HeroCanvas';       // eager — no Suspense
import HeroTitle from '../../components/HeroTitle';
import HeroTopicRotator from '../../components/HeroTopicRotator';
import { fetchBlog, fetchEvents } from '../../services/website/websiteService';
import { getEventStatus } from '../../utils/eventUtils';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import type { BlogPost, ClubEvent } from '../../types';
import TickerBar from '../../components/TickerBar';
const Robot3D = lazy(() => import('../../components/Robot3D'));

export default function Home({ splashDone = false }: { splashDone?: boolean }) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollAnimations(pageRef, [posts.length, events.length]);

  useEffect(() => {
    fetchBlog().then(d => setPosts((d as BlogPost[]).slice(0, 3))).catch(() => null);
    fetchEvents().then(d => {
      const all = d as ClubEvent[];
      const upcoming = all.filter(e => getEventStatus(e.date, e.time) === 'upcoming').slice(0, 4);
      setEvents(upcoming);
    }).catch(() => null);

    const toggleVisibility = () => {
      if (window.scrollY > 300) setShowScrollTop(true);
      else setShowScrollTop(false);
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToRobot = () => {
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

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className={"hm-hero"}>
        {/* Three.js background — deferred until the splash intro finishes.
            It used to mount eagerly here, which meant it started its own
            independent WebGLRenderer + render loop while the splash's own
            Canvas (rings/particles/Bloom postprocessing) was still playing
            full-screen on top of it. Two concurrent WebGL contexts fighting
            for the GPU during the ~8.5s intro is what read as heavy lag at
            the start. HeroCanvas is fully hidden behind the opaque splash
            overlay anyway, so delaying its mount until splashDone costs
            nothing visually and removes that contention entirely. */}
        {splashDone && <HeroCanvas />}

        {/* Dome SVG — right decorative element */}
        <div className={"hm-domeWrap"} data-parallax="0.18">
          <DomeSVG />
        </div>

        {/* Title + sub — left aligned */}
        <div className={"hm-titleWrap"}>
          {/* GSAP-driven identity: SplitText char flip-up for the title,
              terminal-style scramble decode for SATHYABAMA. Runs once,
              off of splashDone — see HeroTitle.tsx. */}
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

      {/* ── ABOUT TEASER ──────────────────────────────────── */}
      <section className={`section section-dark ${"hm-aboutSection"}`}>
        <div className="cyber-grid" />
        <div className="container">
          <div className={"hm-aboutGrid"}>
            <div data-reveal="left">
              <p className="section-label">About the Club</p>
              <h2 className="section-title">Engineering<br /><span className="accent">Tomorrow</span></h2>
              <p className={"hm-aboutDesc"}>
                The Robotic Society is Sathyabama's command center for robotics. We build, compete, and push the limits of undergraduate engineering.
              </p>
            </div>
            <div className={"hm-pillars"} data-reveal-group data-reveal-stagger="0.12">
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="3"/>
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                    </svg>
                  ),
                  title: 'Build',
                  body: 'Real robots. Real hardware. Engineering challenges that push your limits every session.'
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                    </svg>
                  ),
                  title: 'Innovate',
                  body: 'From autonomous drones to AI-powered arms — we prototype what others imagine.'
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
                      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
                      <path d="M4 22h16"/>
                      <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/>
                      <path d="M12 2a6 6 0 0 1 6 6v3.5c0 1.63-.82 3.19-2.24 4.14a6 6 0 0 1-7.52 0C6.82 13.69 6 12.13 6 10.5V8a6 6 0 0 1 6-6z"/>
                    </svg>
                  ),
                  title: 'Compete',
                  body: 'Robocon. SIH. TechFest. We take the stage nationally and we win.'
                },
              ].map(p => (
                <div key={p.title} className={"hm-pillar"} data-reveal-item data-reveal="right">
                  <div className={"hm-pillarIcon"}>{p.icon}</div>
                  <div>
                    <div className={"hm-pillarTitle"}>{p.title}</div>
                    <div className={"hm-pillarBody"}>{p.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ───────────────────────────────── */}
      {events.length > 0 && (
        <section className={`section section-dark ${"hm-eventsSection"}`}>
          <div className="container">
            <div className={"hm-sectionHeader"} data-reveal="up">
              <div>
                <p className="section-label">Calendar</p>
                <h2 className="section-title">Upcoming <span className="accent">Events</span></h2>
              </div>
              <Link to="/events" className="btn btn-ghost"><span>View All</span></Link>
            </div>
            <div className={`grid-2 ${"hm-eventsGrid"}`} data-reveal-group data-reveal-stagger="0.1">
              {events.map(e => {
                const status = getEventStatus(e.date, e.time);
                return (
                  <div key={e._id} className={`card ${"hm-eventCard"}`} data-reveal-item data-reveal="up" data-hover-tilt>
                    <div className={`status-badge status-${status}`}>
                      <span className="pulse-dot" style={{ width: 5, height: 5 }} />
                      {status.toUpperCase()}
                    </div>
                  <div className={"hm-eventType"}>{e.type ?? e.category}</div>
                  <h3 className={"hm-eventTitle"}>{e.title}</h3>
                  <p className={"hm-eventDesc"}>{e.desc ?? e.description}</p>
                  <div className={"hm-eventMeta"}>
                    {e.date && (
                      <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                          <line x1="16" y1="2" x2="16" y2="6"/>
                          <line x1="8" y1="2" x2="8" y2="6"/>
                          <line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                        {e.date}
                      </span>
                    )}
                    {e.venue && (
                      <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                          <circle cx="12" cy="10" r="3"/>
                        </svg>
                        {e.venue}
                      </span>
                    )}
                  </div>
                  {e.regLink && (
                    e.regClosed ? (
                      <span style={{ fontSize: '0.72rem', color: '#ff5050', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.5rem', display: 'inline-block' }}>Closed</span>
                    ) : (
                      <a href={e.regLink} target="_blank" rel="noopener noreferrer" className={"hm-regLink"}>
                        Register →
                      </a>
                    )
                  )}
                </div>
              );
            })}
            </div>
          </div>
        </section>
      )}

      {/* ── CAMPUS ────────────────────────────────────────── */}
      <section className={"hm-campusSection"}>
        <div className={"hm-campusBg"} style={{ backgroundImage: "url('/assets/backgrounds/campus-bg.jpg')" }} data-parallax="0.06" />
        <div className={"hm-campusOverlay"} />
        <div className={`container ${"hm-campusContent"}`} data-reveal="up">
          <p className="section-label">Our Campus</p>
          <h2 className="section-title">Where <span className="accent">Innovation</span> Lives</h2>
          <p className={"hm-campusDesc"}>
            Sathyabama Institute of Science &amp; Technology — 140 acres of world-class infrastructure,
            cutting-edge labs, and a legacy of engineering excellence.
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
      <section id="robot-showcase" className={"hm-robotSection"}>
        <div className="cyber-grid" />
        <div className="container">
          <div className={"hm-robotGrid"}>
            <div className={"hm-robotCanvasWrap"} data-reveal="clip-x" data-reveal-duration="1.2">
              {/* Deferred the same way as HeroCanvas: this section is far
                  below the fold, but Robot3D mounting immediately used to
                  start loading its GLB model and spin up a THIRD independent
                  WebGL renderer + render loop (with shadows + OrbitControls)
                  while the splash intro's own canvas was still playing on
                  top of everything. Waiting for splashDone removes that
                  contention; the section isn't visible yet at that point
                  anyway. */}
              <Suspense fallback={<div className={"hm-robotLoading"}>⬡ LOADING UNIT-01...</div>}>
                {splashDone && <Robot3D />}
              </Suspense>
              <div className={"hm-robotLabel"}>OPTIMUS PRIME // AUTOBOT UNIT SCAN</div>
              <div className={"hm-robotName"}>OPTIMUS PRIME</div>
            </div>
            <div className={"hm-robotInfo"} data-reveal="right">
              <p className="section-label">3D Showcase</p>
              <h2 className="section-title">Meet Our <span className="accent">Robot</span></h2>
              <p className={"hm-robotDesc"}>
                Drag to orbit · Scroll to zoom · Click to roll out.
                Built with Three.js and powered by our own competition-ready hardware designs.
              </p>
              <div className={"hm-robotStats"} data-reveal-group data-reveal-stagger="0.08">
                {[['DOF', '6-Axis'], ['DRIVE', 'Omni-Wheel'], ['VISION', 'OpenCV'], ['STACK', 'ROS2']].map(([k, v]) => (
                  <div key={k} className={"hm-robotStat"} data-reveal-item data-reveal="up">
                    <div className={"hm-robotStatVal"}>{v}</div>
                    <div className={"hm-robotStatKey"}>{k}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOGS ────────────────────────────────────────── */}
      {posts.length > 0 && (
        <section className={`section section-dark ${"hm-blogSection"}`}>
          <div className="cyber-grid" />
          <div className="container">
            <div className={"hm-sectionHeader"} data-reveal="up">
              <div>
                <p className="section-label">Latest from TRS</p>
                <h2 className="section-title">Our <span className="accent">Blogs</span></h2>
              </div>
              <Link to="/blog" className="btn btn-ghost"><span>View All</span></Link>
            </div>
            <div className="grid-3" data-reveal-group data-reveal-stagger="0.1">
              {posts.map(p => (
                <Link key={p._id} to={`/blog/${p._id}`} className={`card ${"hm-blogCard"}`} data-reveal-item data-reveal="up" data-hover-tilt>
                  <div className={"hm-blogTag"}>{p.tag ?? p.category ?? 'Blog'}</div>
                  <h3 className={"hm-blogTitle"}>{p.title}</h3>
                  <p className={"hm-blogExcerpt"}>{p.excerpt}</p>
                  <div className={"hm-blogMeta"}>
                    <span>{p.author}</span>
                    <span>{p.date}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── JOIN CTA ──────────────────────────────────────── */}
      <section className={`section ${"hm-ctaSection"}`}>
        <div className="cyber-grid" />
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
