import { Suspense, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import Scene from './Scene';

/**
 * Advances progressRef 0→1 over `duration` seconds using the Canvas's own
 * render clock, then fires onComplete once. Driving progress from inside
 * the same rAF loop that renders the scene (rather than a separate GSAP
 * ticker) keeps playback perfectly smooth — there's nothing for it to
 * desync against.
 */
// The first handful of frames after mount are when three.js actually
// compiles the Bloom/postprocessing shader programs on the GPU (the
// gl.compile() warmup below only covers the main scene material, not the
// EffectComposer passes). That compile can stall a frame for well over
// 100ms on first paint. Driving progress off wall-clock time meant that
// stall got silently "eaten" — the reveal would skip straight past its
// opening beats the instant the stall cleared, which is what read as
// lagging at the start. Two changes fix that:
//  1. Accumulate progress from per-frame delta instead of elapsedTime, so
//     a stalled frame just produces one big delta rather than losing the
//     animation on the frames it couldn't render.
//  2. Clamp that delta so even a very long stall only advances the
//     timeline by a small, bounded step instead of jumping.
function ProgressDriver({
  progressRef,
  duration,
  onComplete,
}: {
  progressRef: MutableRefObject<number>;
  duration: number;
  onComplete?: () => void;
}) {
  const firedRef = useRef(false);
  const elapsedRef = useRef(0);
  const startClockRef = useRef<number | null>(null);

  useFrame((state, delta) => {
    if (startClockRef.current === null) {
      startClockRef.current = state.clock.getElapsedTime();
    }
    const wallElapsed = state.clock.getElapsedTime() - startClockRef.current;
    elapsedRef.current += Math.min(delta, 0.08);

    // Keep progress smooth but ensure it never falls behind wall-clock time
    const effectiveElapsed = Math.max(elapsedRef.current, wallElapsed * 0.95);
    const p = Math.min(effectiveElapsed / duration, 1);
    progressRef.current = p;

    if (p >= 1 && !firedRef.current) {
      firedRef.current = true;
      onComplete?.();
    }
  });

  return null;
}

export default function TRSLogoReveal({
  duration = 6.4,
  onComplete,
}: {
  duration?: number;
  onComplete?: () => void;
}) {
  const progressRef = useRef(0);

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: 'high-performance', alpha: false, depth: true, stencil: false }}
      camera={{ fov: 35, near: 0.1, far: 50, position: [0, 0, 9] }}
      style={{ width: '100%', height: '100%' }}
      onCreated={({ gl, scene, camera }) => {
        try {
          gl.compile(scene, camera);
        } catch {
          // Ignore compile warnings in restricted WebGL environments
        }
      }}
      onError={() => {
        onComplete?.();
      }}
    >
      <Suspense fallback={null}>
        <Scene progressRef={progressRef} />
        <ProgressDriver progressRef={progressRef} duration={duration} onComplete={onComplete} />
      </Suspense>
    </Canvas>
  );
}
