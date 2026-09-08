// Small deterministic keyframe/easing utilities for the scroll-driven intro.
// Everything here is a pure function of a 0..1 progress value so the
// animation stays perfectly synced with scroll position — no time-based
// drift, no autoplay.

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

// Remaps p from [a,b] to [0,1], clamped.
export function remap(p: number, a: number, b: number): number {
  if (a === b) return p < a ? 0 : 1;
  return clamp01((p - a) / (b - a));
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export interface Frame {
  /** progress 0..1 at which this frame's values apply exactly */
  p: number;
  /** arbitrary tuple of numeric values: e.g. [x,y,z,rx,ry,rz,scale] */
  v: number[];
  ease?: (t: number) => number;
}

/** Piecewise-interpolate an array of numeric tracks across keyframes. */
export function sampleTrack(p: number, frames: Frame[]): number[] {
  const clamped = clamp01(p);
  if (clamped <= frames[0].p) return frames[0].v;
  const last = frames[frames.length - 1];
  if (clamped >= last.p) return last.v;

  for (let i = 0; i < frames.length - 1; i++) {
    const a = frames[i];
    const b = frames[i + 1];
    if (clamped >= a.p && clamped <= b.p) {
      const localT = (clamped - a.p) / (b.p - a.p || 1);
      const eased = (b.ease ?? easeInOutCubic)(localT);
      return a.v.map((val, idx) => lerp(val, b.v[idx], eased));
    }
  }
  return last.v;
}
