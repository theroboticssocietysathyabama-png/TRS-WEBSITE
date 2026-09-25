const css = `
.dome-svg-root {
  width: 100%;
  height: 100%;
  overflow: visible;
  user-select: none;
}

/* ── Progressive Step-by-Step Entrance Animation ────────────────── */
@keyframes domeBaseIn {
  0% {
    opacity: 0;
    transform: translateY(18px) scaleY(0.7);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scaleY(1);
  }
}

@keyframes domeWindowsIn {
  0% {
    opacity: 0;
    transform: scaleY(0);
    transform-origin: center 360px;
  }
  100% {
    opacity: 1;
    transform: scaleY(1);
    transform-origin: center 360px;
  }
}

@keyframes domeArcIn {
  0% {
    opacity: 0;
    transform: scale(0.92);
    transform-origin: 280px 320px;
    filter: drop-shadow(0 0 0px transparent);
  }
  60% {
    opacity: 0.9;
    filter: drop-shadow(0 0 16px rgba(0, 212, 255, 0.7));
  }
  100% {
    opacity: 1;
    transform: scale(1);
    transform-origin: 280px 320px;
    filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.4));
  }
}

@keyframes domeRibsIn {
  0% {
    opacity: 0;
    transform: scaleY(0.65);
    transform-origin: 280px 48px;
  }
  100% {
    opacity: 1;
    transform: scaleY(1);
    transform-origin: 280px 48px;
  }
}

@keyframes domeRingsIn {
  0% {
    opacity: 0;
    transform: scaleX(0.45);
    transform-origin: 280px center;
  }
  100% {
    opacity: 1;
    transform: scaleX(1);
    transform-origin: 280px center;
  }
}

@keyframes domeLanternIn {
  0% {
    opacity: 0;
    transform: translateY(-16px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes domeOrbitsIn {
  0% {
    opacity: 0;
    transform: scale(0.85);
    transform-origin: 280px 200px;
  }
  100% {
    opacity: 1;
    transform: scale(1);
    transform-origin: 280px 200px;
  }
}

@keyframes domeFadeIn {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

/* Staged reveal triggers when active */
.dome-active .dome-part-base {
  animation: domeBaseIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;
}

.dome-active .dome-part-windows {
  animation: domeWindowsIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.22s both;
}

.dome-active .dome-part-arc {
  animation: domeArcIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.38s both;
}

.dome-active .dome-part-ribs {
  animation: domeRibsIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.54s both;
}

.dome-active .dome-part-rings {
  animation: domeRingsIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.68s both;
}

.dome-active .dome-part-lantern {
  animation: domeLanternIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.82s both;
}

.dome-active .dome-part-orbits {
  animation: domeOrbitsIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.95s both;
}

.dome-active .dome-part-extra {
  animation: domeFadeIn 0.5s ease 1.1s both;
}

/* Hidden while inactive */
.dome-inactive g,
.dome-inactive path,
.dome-inactive rect,
.dome-inactive line,
.dome-inactive circle,
.dome-inactive text {
  opacity: 0 !important;
}

@media (prefers-reduced-motion: reduce) {
  .dome-active .dome-part-base,
  .dome-active .dome-part-windows,
  .dome-active .dome-part-arc,
  .dome-active .dome-part-ribs,
  .dome-active .dome-part-rings,
  .dome-active .dome-part-lantern,
  .dome-active .dome-part-orbits,
  .dome-active .dome-part-extra {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
`;

export default function DomeSVG({ active = true }: { active?: boolean }) {
  return (
    <svg
      viewBox="0 0 560 500"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`dome-svg-root ${active ? 'dome-active' : 'dome-inactive'}`}
    >
      <style>{css}</style>
      <defs>
        <filter id="g3" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b1"/>
          <feGaussianBlur stdDeviation="10" result="b2"/>
          <feMerge><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="g1" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* ── Step 1: Drum base & cornice ────────────────────── */}
      <g className="dome-part-base">
        <rect x="150" y="360" width="260" height="28"
          stroke="rgba(0,212,255,0.45)" strokeWidth="1.2" fill="rgba(0,212,255,0.02)" />
        <line x1="145" y1="320" x2="415" y2="320" stroke="#00d4ff" strokeWidth="1.8" filter="url(#g1)" />
        <line x1="145" y1="320" x2="145" y2="388" stroke="rgba(0,212,255,0.4)" strokeWidth="1.2" />
        <line x1="415" y1="320" x2="415" y2="388" stroke="rgba(0,212,255,0.4)" strokeWidth="1.2" />
      </g>

      {/* ── Step 2: Drum windows (arches) ─────────────────── */}
      <g className="dome-part-windows" filter="url(#g1)" stroke="#00d4ff" strokeWidth="1.3" fill="none">
        {[164, 191, 218, 245, 297, 324, 351, 378].map((x, i) => (
          <path key={i} d={`M${x} 360 L${x} 334 Q${x} 322 ${x+9} 322 Q${x+18} 322 ${x+18} 334 L${x+18} 360`} />
        ))}
      </g>

      {/* ── Step 3: Main structural dome arc ──────────────── */}
      <g className="dome-part-arc">
        {/* Dark opaque backdrop shielding path behind dome interior */}
        <path d="M 148 320 Q 148 72 280 46 Q 412 72 412 320 Z"
          fill="rgba(1, 4, 15, 0.9)" />
        <path d="M 148 320 Q 148 72 280 46 Q 412 72 412 320"
          stroke="#00d4ff" strokeWidth="2.2" filter="url(#g3)" />
      </g>

      {/* ── Step 4: Internal ribs (subtle wireframe) ────────────── */}
      <g className="dome-part-ribs" filter="url(#g1)" stroke="rgba(0,212,255,0.4)" strokeWidth="1.1" fill="none">
        <path d="M 178 320 Q 170 192 250 80" />
        <path d="M 208 320 Q 200 172 262 70" />
        <path d="M 240 320 Q 232 152 277 58" />
        <path d="M 320 320 Q 328 152 283 58" />
        <path d="M 352 320 Q 360 172 298 70" />
        <path d="M 382 320 Q 390 192 310 80" />
      </g>

      {/* ── Step 5: Latitude rings ────────────────────────── */}
      <g className="dome-part-rings">
        <path d="M 160 290 Q 280 264 400 290" stroke="#00d4ff" strokeWidth="1.4" filter="url(#g1)" />
        <path d="M 182 237 Q 280 210 378 237" stroke="#00d4ff" strokeWidth="1.4" filter="url(#g1)" />
        <path d="M 215 184 Q 280 162 345 184" stroke="#00d4ff" strokeWidth="1.3" filter="url(#g1)" />
      </g>

      {/* ── Step 6: Lantern, Cupola & Finial Beacon ───────── */}
      <g className="dome-part-lantern">
        <path d="M 245 84 L 240 68 Q 240 52 280 48 Q 320 52 320 68 L 315 84"
          stroke="#00d4ff" strokeWidth="1.6" filter="url(#g1)" />
        <path d="M 240 68 Q 240 42 280 36 Q 320 42 320 68"
          stroke="#00d4ff" strokeWidth="2" filter="url(#g3)" />
        <line x1="280" y1="36" x2="280" y2="12" stroke="#00d4ff" strokeWidth="2.2" filter="url(#g3)" />
        <circle cx="280" cy="9" r="5.5" stroke="#00d4ff" strokeWidth="1.5" fill="rgba(0,212,255,0.15)" filter="url(#g3)">
          <animate attributeName="r" values="4;7;4" dur="2.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="280" cy="9" r="2.5" fill="#00d4ff" filter="url(#g3)" />
      </g>

      {/* ── Step 7: Spinning cyber orbits ─────────────────── */}
      <g className="dome-part-orbits">
        <circle cx="280" cy="200" r="210" stroke="rgba(0,212,255,0.06)" strokeWidth="1" strokeDasharray="5 18">
          <animateTransform attributeName="transform" type="rotate" from="0 280 200" to="360 280 200" dur="45s" repeatCount="indefinite"/>
        </circle>
        <circle cx="280" cy="200" r="185" stroke="rgba(0,212,255,0.04)" strokeWidth="0.8" strokeDasharray="2 22">
          <animateTransform attributeName="transform" type="rotate" from="0 280 200" to="-360 280 200" dur="30s" repeatCount="indefinite"/>
        </circle>
      </g>

      {/* ── Step 8: Blueprint Outer Edge Contact Lines (Clamped to Outer Contour) ── */}
      <g className="dome-part-extra">
        {/* Upper Horizontal Dashed Line — Clamped to Outer Left Curve */}
        <line x1="40" y1="110" x2="197" y2="110" stroke="#00d4ff" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.85" filter="url(#g1)" />

        {/* Lower Angled Pointer Line — Clamped to Outer Left Edge */}
        <path d="M 50 330 L 110 330 L 160 290" stroke="#00d4ff" strokeWidth="1.2" opacity="0.85" filter="url(#g1)" fill="none" />
      </g>

      {/* ── Step 9: Centered Technical Coordinates Badge (Bottom Margin, Zero Dome Collision) ── */}
      <g className="dome-part-extra">
        <rect x="150" y="452" width="260" height="34" rx="6"
          fill="rgba(2, 8, 24, 0.92)" stroke="rgba(0, 212, 255, 0.35)" strokeWidth="1.2" filter="url(#g1)" />
        <text x="280" y="474" textAnchor="middle" fontFamily="Share Tech Mono, monospace" fontSize="14" fontWeight="700"
          fill="#00d4ff" letterSpacing="1.5">LAT 12.878°N  LON 80.220°E</text>
      </g>
    </svg>
  );
}



