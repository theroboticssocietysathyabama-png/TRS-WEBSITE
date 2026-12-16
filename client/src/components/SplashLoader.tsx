const css = `
.splash-splash {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.6s ease;
  pointer-events: all;
  overflow: hidden;
}

/* Phase classes */
.splash-in   { opacity: 1; }
.splash-hold { opacity: 1; }
.splash-grow { opacity: 1; }
/* fade starts partway through the zoom and finishes with it, so the zoom
   and the dissolve into the home page read as one continuous motion
   instead of a hard cut at the end of the scale-up */
.splash-out  {
  opacity: 0;
  transition: opacity 0.85s cubic-bezier(0.33, 0, 0.2, 1);
  pointer-events: none;
}

.splash-canvasWrap {
  width: min(95vmin, 860px);
  height: min(95vmin, 860px);
  transform: scale(1);
  transition: transform 1.3s cubic-bezier(0.19, 0.04, 0.14, 1);
  will-change: transform;
}
.splash-grow .splash-canvasWrap,
.splash-out .splash-canvasWrap {
  transform: scale(2.2);
}
@media (max-width: 480px) {
  .splash-canvasWrap { width: 99vmin; height: 99vmin; }
}
`;

import { useCallback, useEffect, useRef, useState } from 'react';
import TRSLogoReveal from './TRSIntro/TRSLogoReveal';

const REVEAL_DURATION = 6.4; // original duration for the rings, glyph, and wordmark to fully form
const HOLD_MS = 950; // let the fully-formed logo sit for a beat before the zoom starts
const FADE_START_MS = 420; // fade begins once the zoom is clearly under way
const FADE_MS = 900; // matches the .splash-out opacity transition above

export default function SplashLoader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'grow' | 'out'>('in');
  const timers = useRef<number[]>([]);
  const completedRef = useRef(false);

  // Lock body scroll while splash loader is opaque; unlock once fade-out begins
  useEffect(() => {
    if (phase === 'out') return;
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = origOverflow;
    };
  }, [phase]);

  const triggerCompletion = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;

    setPhase('hold');
    timers.current.push(window.setTimeout(() => setPhase('grow'), HOLD_MS));
    timers.current.push(window.setTimeout(() => setPhase('out'), HOLD_MS + FADE_START_MS));
    timers.current.push(window.setTimeout(() => onDone(), HOLD_MS + FADE_START_MS + FADE_MS));
  }, [onDone]);

  // Safety watchdog timer: if WebGL or device stalls, ensure website always appears cleanly
  useEffect(() => {
    const safetyTimeout = window.setTimeout(() => {
      if (!completedRef.current) {
        triggerCompletion();
      }
    }, (REVEAL_DURATION * 1000) + 1200);

    return () => {
      window.clearTimeout(safetyTimeout);
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, [triggerCompletion]);

  return (
    <div className={`splash-splash splash-${phase}`} role="progressbar" aria-label="Loading The Robotics Society">
      <style>{css}</style>
      <div className="splash-canvasWrap">
        <TRSLogoReveal duration={REVEAL_DURATION} onComplete={triggerCompletion} />
      </div>
    </div>
  );
}
