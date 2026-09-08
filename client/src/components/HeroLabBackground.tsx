import { memo } from 'react';

interface HeroLabBackgroundProps {
  active?: boolean;
}

const css = `
.lab-bg-root {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
  background: radial-gradient(ellipse at 55% 42%, #02071a 0%, #01040f 55%, #000206 100%);
}

.lab-bg-svg {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.lab-bg-active .lab-bg-svg {
  opacity: 1;
}

/* Subtle micro-animations for technical realism */
@keyframes labPulseSlow {
  0%, 100% { opacity: 0.32; }
  50% { opacity: 0.52; }
}

@keyframes traceFlow {
  0% { stroke-dashoffset: 60; }
  100% { stroke-dashoffset: 0; }
}

.lab-trace-pulse {
  stroke-dasharray: 4 12;
  animation: traceFlow 8s linear infinite;
}

/* Responsive tuning: keeps centered headline text 100% unobstructed on mobile/tablet */
@media (max-width: 860px) {
  .lab-circuit-traces {
    opacity: 0.35;
  }
  .lab-perspective-matrix {
    opacity: 0.4;
  }
}
`;

function HeroLabBackgroundComponent({ active = true }: HeroLabBackgroundProps) {
  return (
    <div className={`lab-bg-root ${active ? 'lab-bg-active' : ''}`} aria-hidden="true">
      <style>{css}</style>
      <svg
        className="lab-bg-svg"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Fading mask for upper-left perspective matrix grid */}
          <linearGradient id="matrixFade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.25" />
            <stop offset="75%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
          </linearGradient>

          <mask id="matrixMask">
            <rect x="0" y="0" width="700" height="420" fill="url(#matrixFade)" />
          </mask>

          {/* Restrained subtle glow for optical nodes */}
          <filter id="subtleCyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Trace gradient left to right */}
          <linearGradient id="traceGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#005588" stopOpacity="0.2" />
            <stop offset="40%" stopColor="#0077aa" stopOpacity="0.35" />
            <stop offset="75%" stopColor="#0099cc" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.6" />
          </linearGradient>

          {/* Soft ground line glow */}
          <linearGradient id="groundGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.0" />
            <stop offset="15%" stopColor="#00d4ff" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.45" />
            <stop offset="85%" stopColor="#00d4ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* ══════════════════════════════════════════════════════════════════
            LAYER 2: PERSPECTIVE MATRIX (Upper-Left 3D CAD Grid)
            Receding into distance towards vanishing point (420, 60)
           ══════════════════════════════════════════════════════════════════ */}
        <g className="lab-perspective-matrix" mask="url(#matrixMask)">
          {/* Vanishing converging depth rays */}
          <line x1="-80" y1="460" x2="420" y2="60" stroke="#0077aa" strokeWidth="0.85" />
          <line x1="-30" y1="380" x2="420" y2="60" stroke="#0077aa" strokeWidth="0.85" />
          <line x1="20" y1="300" x2="420" y2="60" stroke="#0077aa" strokeWidth="0.85" />
          <line x1="70" y1="230" x2="420" y2="60" stroke="#0077aa" strokeWidth="0.85" />
          <line x1="130" y1="170" x2="420" y2="60" stroke="#0077aa" strokeWidth="0.85" />
          <line x1="200" y1="120" x2="420" y2="60" stroke="#0077aa" strokeWidth="0.85" />
          <line x1="280" y1="85" x2="420" y2="60" stroke="#0077aa" strokeWidth="0.85" />
          <line x1="360" y1="68" x2="420" y2="60" stroke="#0077aa" strokeWidth="0.85" />

          {/* Perspective transverse grid lines (depth spacing exponentially compresses) */}
          <line x1="-50" y1="440" x2="460" y2="120" stroke="#005588" strokeWidth="0.75" />
          <line x1="-20" y1="360" x2="450" y2="105" stroke="#005588" strokeWidth="0.75" />
          <line x1="20" y1="290" x2="445" y2="92" stroke="#005588" strokeWidth="0.75" />
          <line x1="70" y1="230" x2="440" y2="82" stroke="#005588" strokeWidth="0.7" />
          <line x1="130" y1="180" x2="435" y2="74" stroke="#005588" strokeWidth="0.65" />
          <line x1="200" y1="140" x2="430" y2="68" stroke="#005588" strokeWidth="0.6" />
          <line x1="280" y1="105" x2="426" y2="64" stroke="#005588" strokeWidth="0.55" />
          <line x1="360" y1="80" x2="423" y2="61" stroke="#005588" strokeWidth="0.5" />

          {/* Axis labels in CAD matrix */}
          <text x="32" y="48" fontFamily="Share Tech Mono, monospace" fontSize="8" fill="rgba(0, 150, 220, 0.45)" letterSpacing="1.5">
            GRID_AXIS // 3D_CAD_PERSPECTIVE
          </text>
          <text x="32" y="60" fontFamily="Share Tech Mono, monospace" fontSize="7" fill="rgba(0, 120, 180, 0.35)" letterSpacing="1">
            VP [420.0, 060.0] // FOV 54°
          </text>
        </g>

        {/* ══════════════════════════════════════════════════════════════════
            LAYER 3 & 6: CIRCUIT-BOARD TRACES & VISUAL CONNECTIONS
            Continuous horizontal PCB traces flowing across behind center to right machine
           ══════════════════════════════════════════════════════════════════ */}
        <g className="lab-circuit-traces" stroke="url(#traceGrad)" fill="none">
          {/* Main Bus Line 1 (Upper Horizontal Conduit) */}
          <path d="M 60 210 L 240 210 L 270 240 L 480 240 L 510 270 L 710 270 L 740 240 L 880 240 L 910 270 L 1080 270" strokeWidth="1.1" />
          <circle cx="240" cy="210" r="2.5" fill="#0077aa" />
          <circle cx="510" cy="270" r="2" fill="#0077aa" />
          <circle cx="710" cy="270" r="2" fill="#0088bb" />
          <circle cx="880" cy="240" r="2" fill="#00aacc" />
          <circle cx="1080" cy="270" r="2.5" fill="#00ccee" />

          {/* Main Bus Line 2 (Mid Center Conduit running continuously across to Right Machine) */}
          <path d="M 120 342 L 310 342 L 340 312 L 560 312 L 590 342 L 810 342 L 840 312 L 1080 312 L 1120 342 L 1260 342" strokeWidth="1.3" />
          <circle cx="310" cy="342" r="2.5" fill="#0077aa" />
          <circle cx="590" cy="342" r="2.5" fill="#0099cc" />
          <circle cx="810" cy="342" r="2.5" fill="#00aacc" />
          <circle cx="1080" cy="312" r="2.5" fill="#00bbdd" />
          <circle cx="1120" cy="342" r="3" fill="#00d4ff" />

          {/* Lower Bus Line 3 (Lower Horizontal Conduit to Right Machine) */}
          <path d="M 180 474 L 390 474 L 420 444 L 670 444 L 700 474 L 920 474 L 960 504 L 1140 504 L 1170 474 L 1280 474" strokeWidth="1.0" />
          <circle cx="390" cy="474" r="2" fill="#005588" />
          <circle cx="700" cy="474" r="2.5" fill="#0088bb" />
          <circle cx="920" cy="474" r="2.5" fill="#0088bb" />
          <circle cx="960" cy="504" r="2" fill="#0099cc" />
          <circle cx="1170" cy="474" r="2.5" fill="#00ccee" />

          {/* Secondary branching traces & IC pads */}
          <path d="M 480 240 L 480 190 L 530 190" strokeWidth="0.8" />
          <rect x="530" y="184" width="28" height="12" stroke="#0077aa" strokeWidth="0.8" fill="rgba(0, 119, 170, 0.05)" />
          <text x="534" y="193" fontFamily="Share Tech Mono, monospace" fontSize="5.5" fill="rgba(0, 170, 220, 0.45)">IC_PWR</text>

          <path d="M 640 444 L 640 400 L 680 400" strokeWidth="0.8" />
          <circle cx="680" cy="400" r="2" fill="#0077aa" />

          <path d="M 940 342 L 940 386 L 1020 386" strokeWidth="0.8" />
          <rect x="1020" y="380" width="34" height="12" stroke="#0099cc" strokeWidth="0.8" fill="rgba(0, 153, 204, 0.05)" />
          <text x="1024" y="389" fontFamily="Share Tech Mono, monospace" fontSize="5.5" fill="rgba(0, 212, 255, 0.5)">BUS_LINK</text>

          {/* Animated data pulses moving through main circuit lines */}
          <path d="M 60 210 L 240 210 L 270 240 L 480 240 L 510 270 L 710 270 L 740 240 L 880 240 L 910 270 L 1080 270"
            stroke="#00d4ff" strokeWidth="1.4" className="lab-trace-pulse" opacity="0.6" />
          <path d="M 120 342 L 310 342 L 340 312 L 560 312 L 590 342 L 810 342 L 840 312 L 1080 312 L 1120 342 L 1260 342"
            stroke="#00d4ff" strokeWidth="1.4" className="lab-trace-pulse" opacity="0.65" />
        </g>

        {/* ══════════════════════════════════════════════════════════════════
            LAYER 7: GROUND LINE
            Horizontal technical datum line near bottom of hero (y = 710)
           ══════════════════════════════════════════════════════════════════ */}
        <g className="lab-ground-line">
          {/* Main glowing light baseline */}
          <line x1="40" y1="710" x2="1400" y2="710" stroke="url(#groundGrad)" strokeWidth="1.6" filter="url(#subtleCyanGlow)" />
          <line x1="40" y1="710" x2="1400" y2="710" stroke="rgba(0, 212, 255, 0.45)" strokeWidth="0.9" />

          {/* Datum sub-line & millimeter tick marks */}
          <line x1="80" y1="714" x2="1360" y2="714" stroke="rgba(0, 150, 200, 0.2)" strokeWidth="0.6" strokeDasharray="2 10" />

          {/* Measurement tick marks along ground line */}
          {[120, 220, 320, 420, 520, 620, 720, 820, 920, 1020, 1120, 1220, 1320].map((tx) => (
            <g key={tx}>
              <line x1={tx} y1="706" x2={tx} y2="714" stroke="rgba(0, 212, 255, 0.35)" strokeWidth="0.8" />
              <text x={tx + 3} y="722" fontFamily="Share Tech Mono, monospace" fontSize="5.5" fill="rgba(0, 180, 230, 0.3)">
                +{tx - 820}
              </text>
            </g>
          ))}

          <text x="50" y="704" fontFamily="Share Tech Mono, monospace" fontSize="6.5" fill="rgba(0, 212, 255, 0.5)" letterSpacing="1">
            DATUM 0.00 // REF_ELEVATION_PLANE
          </text>
        </g>

        {/* ══════════════════════════════════════════════════════════════════
            LAYER 8: TECHNICAL MICRO-DETAILS (Barely visible, decorative)
           ══════════════════════════════════════════════════════════════════ */}
        <g className="lab-micro-details" opacity="0.38">
          {/* Coordinates & system stamps */}
          <text x="48" y="780" fontFamily="Share Tech Mono, monospace" fontSize="7" fill="rgba(0, 200, 240, 0.45)" letterSpacing="1.2">
            SYS.ID // TRS-AI-LAB-01  •  LOC: [12.878°N, 80.220°E]  •  STATE: ONLINE
          </text>
          <text x="1392" y="780" textAnchor="end" fontFamily="Share Tech Mono, monospace" fontSize="7" fill="rgba(0, 200, 240, 0.4)" letterSpacing="1.2">
            CALIBRATION_SPEC // ISO-9001-AI // LATENCY &lt; 0.4ms
          </text>

          {/* Registration crosshairs & alignment marks */}
          <g stroke="rgba(0, 212, 255, 0.4)" strokeWidth="0.75">
            {/* Top Left Registration Mark */}
            <circle cx="50" cy="110" r="4.5" fill="none" />
            <line x1="42" y1="110" x2="58" y2="110" />
            <line x1="50" y1="102" x2="50" y2="118" />

            {/* Mid Field Crosshair */}
            <line x1="680" y1="160" x2="696" y2="160" />
            <line x1="688" y1="152" x2="688" y2="168" />
            <circle cx="688" cy="160" r="2" fill="none" />

            {/* Machine Interface Alignment Cross */}
            <line x1="1060" y1="210" x2="1076" y2="210" />
            <line x1="1068" y1="202" x2="1068" y2="218" />
          </g>
        </g>

        {/* ══════════════════════════════════════════════════════════════════
            LAYER 9: TECHNICAL FRAME
            Delicate perimeter border with futuristic corner instruments
           ══════════════════════════════════════════════════════════════════ */}
        <g className="lab-technical-frame" stroke="rgba(0, 180, 230, 0.16)" strokeWidth="0.8" fill="none">
          {/* Perimeter Framing Lines */}
          <line x1="48" y1="24" x2="1392" y2="24" />
          <line x1="48" y1="796" x2="1392" y2="796" />
          <line x1="24" y1="48" x2="24" y2="772" />
          <line x1="1416" y1="48" x2="1416" y2="772" />

          {/* Corner L-Brackets with accent ticks */}
          {/* Top-Left */}
          <path d="M 24 48 L 24 24 L 48 24" stroke="rgba(0, 212, 255, 0.45)" strokeWidth="1.2" />
          <rect x="28" y="28" width="5" height="5" fill="rgba(0, 212, 255, 0.25)" stroke="none" />

          {/* Top-Right */}
          <path d="M 1392 24 L 1416 24 L 1416 48" stroke="rgba(0, 212, 255, 0.45)" strokeWidth="1.2" />
          <rect x="1407" y="28" width="5" height="5" fill="rgba(0, 212, 255, 0.25)" stroke="none" />

          {/* Bottom-Left */}
          <path d="M 24 772 L 24 796 L 48 796" stroke="rgba(0, 212, 255, 0.45)" strokeWidth="1.2" />
          <rect x="28" y="787" width="5" height="5" fill="rgba(0, 212, 255, 0.25)" stroke="none" />

          {/* Bottom-Right */}
          <path d="M 1392 796 L 1416 796 L 1416 772" stroke="rgba(0, 212, 255, 0.45)" strokeWidth="1.2" />
          <rect x="1407" y="787" width="5" height="5" fill="rgba(0, 212, 255, 0.25)" stroke="none" />
        </g>
      </svg>
    </div>
  );
}

export default memo(HeroLabBackgroundComponent);
