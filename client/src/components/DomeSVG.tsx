export default function DomeSVG() {
  return (
    <svg
      viewBox="0 0 480 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', overflow: 'visible' }}
    >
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

      {/* Drum base */}
      <rect x="110" y="368" width="260" height="28"
        stroke="rgba(0,212,255,0.5)" strokeWidth="1.2" fill="rgba(0,212,255,0.02)" />

      {/* Drum windows */}
      <g filter="url(#g1)" stroke="#00d4ff" strokeWidth="1.3" fill="none">
        {[124,151,178,205,257,284,311,338].map((x,i) => (
          <path key={i} d={`M${x} 368 L${x} 342 Q${x} 330 ${x+9} 330 Q${x+18} 330 ${x+18} 342 L${x+18} 368`} />
        ))}
      </g>

      {/* Drum cornice */}
      <line x1="108" y1="328" x2="372" y2="328" stroke="#00d4ff" strokeWidth="1.8" filter="url(#g1)" />
      <line x1="108" y1="328" x2="108" y2="396" stroke="rgba(0,212,255,0.45)" strokeWidth="1.2" />
      <line x1="372" y1="328" x2="372" y2="396" stroke="rgba(0,212,255,0.45)" strokeWidth="1.2" />

      {/* Main dome arc */}
      <path d="M 108 328 Q 108 80 240 52 Q 372 80 372 328"
        stroke="#00d4ff" strokeWidth="2.2" filter="url(#g3)" />

      {/* Ribs */}
      <g filter="url(#g1)" stroke="rgba(0,212,255,0.5)" strokeWidth="1.1" fill="none">
        <path d="M 138 328 Q 130 200 210 88" />
        <path d="M 168 328 Q 160 180 222 78" />
        <path d="M 200 328 Q 192 160 237 66" />
        <path d="M 280 328 Q 288 160 243 66" />
        <path d="M 312 328 Q 320 180 258 78" />
        <path d="M 342 328 Q 350 200 270 88" />
      </g>

      {/* Latitude rings */}
      <path d="M 120 298 Q 240 272 360 298" stroke="#00d4ff" strokeWidth="1.4" filter="url(#g1)" />
      <path d="M 142 245 Q 240 218 338 245" stroke="#00d4ff" strokeWidth="1.4" filter="url(#g1)" />
      <path d="M 175 192 Q 240 170 305 192" stroke="#00d4ff" strokeWidth="1.3" filter="url(#g1)" />

      {/* Lantern */}
      <path d="M 205 90 L 200 74 Q 200 58 240 54 Q 280 58 280 74 L 275 90"
        stroke="#00d4ff" strokeWidth="1.6" filter="url(#g1)" />
      <path d="M 200 74 Q 200 48 240 42 Q 280 48 280 74"
        stroke="#00d4ff" strokeWidth="2" filter="url(#g3)" />

      {/* Finial */}
      <line x1="240" y1="42" x2="240" y2="10" stroke="#00d4ff" strokeWidth="2.2" filter="url(#g3)" />
      <circle cx="240" cy="7" r="5.5" stroke="#00d4ff" strokeWidth="1.5" fill="rgba(0,212,255,0.1)" filter="url(#g3)">
        <animate attributeName="r" values="4;7;4" dur="2.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="240" cy="7" r="2.5" fill="#00d4ff" filter="url(#g3)" />

      {/* Spinning orbits */}
      <circle cx="240" cy="200" r="210" stroke="rgba(0,212,255,0.06)" strokeWidth="1" strokeDasharray="5 18">
        <animateTransform attributeName="transform" type="rotate" from="0 240 200" to="360 240 200" dur="45s" repeatCount="indefinite"/>
      </circle>
      <circle cx="240" cy="200" r="185" stroke="rgba(0,212,255,0.04)" strokeWidth="0.8" strokeDasharray="2 22">
        <animateTransform attributeName="transform" type="rotate" from="0 240 200" to="-360 240 200" dur="30s" repeatCount="indefinite"/>
      </circle>

      {/* Scan line */}
      <line x1="108" y1="60" x2="372" y2="60" stroke="rgba(0,212,255,0.55)" strokeWidth="1" filter="url(#g1)">
        <animate attributeName="y1" values="60;396;60" dur="5s" begin="2s" repeatCount="indefinite"/>
        <animate attributeName="y2" values="60;396;60" dur="5s" begin="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;.9;.9;0" keyTimes="0;0.04;0.94;1" dur="5s" begin="2s" repeatCount="indefinite"/>
      </line>

      {/* Coordinate labels */}
      <text x="10" y="458" fontFamily="Share Tech Mono,monospace" fontSize="8"
        fill="rgba(0,212,255,0.4)" letterSpacing="1">LAT 12.878°N  LON 80.220°E</text>
      <text x="480" y="458" textAnchor="end" fontFamily="Share Tech Mono,monospace" fontSize="8"
        fill="rgba(0,212,255,0.35)" letterSpacing="1">EST. 1987 // BLOCK-A</text>
    </svg>
  );
}
