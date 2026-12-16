import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { useTexture } from '@react-three/drei';
import { clamp01, remap, easeInOutCubic, easeOutCubic } from './animUtils';

/**
 * Logo-reveal scene — the emblem's three concentric rings draw themselves
 * on one at a time, outermost first, each with its own bilateral sweep from
 * 12 o'clock and its own pair of glowing tracer heads, before the S/T/R
 * monogram fades up and the wordmark follows. Everything outside those
 * rings/glyph/text — including the decorative low-poly corner graphic baked
 * into the source artwork — is masked out permanently, so nothing is ever
 * visible before its own stage draws it in.
 * The emblem + wordmark are the project's actual trs-logo-hd.png texture,
 * revealed progressively via a mask shader; the particles and tracer heads
 * are genuine animated 3D geometry layered on top so the sequence reads as
 * something being drawn circle by circle, not a video wiping over a still
 * image.
 */

// ── measured from public/assets/logos/trs-logo.jpg (500x500); trs-logo-hd.png
// is the same artwork at 4.8x scale (2400x2400), so these fractions
// (0-1 of image size) are unchanged ────────────────────────────────────
const CENTER = new THREE.Vector2(256 / 500, 1 - 202.5 / 500); // uv space

// three concentric ring bands, outer to inner, measured off the source art
const RINGS = [
  { inner: 85.0 / 500, outer: 100.0 / 500 }, // outer ring
  { inner: 72.0 / 500, outer: 82.5 / 500 }, // middle (dashed/tick) ring
  { inner: 55.5 / 500, outer: 70.0 / 500 }, // inner ring, encircles the monogram
] as const;
const GLYPH_R = 55.5 / 500; // the S/T/R monogram strokes themselves

const TITLE_BAND = { x0: 0.2, x1: 0.8, y0: 1 - 330 / 500, y1: 1 - 312 / 500 };
const SUBTITLE_BAND = { x0: 0.3, x1: 0.72, y0: 1 - 370 / 500, y1: 1 - 350 / 500 };

const PLANE_SIZE = 3.4; // world units, matches <planeGeometry args={[3.4, 3.4]}>
const ACCENT = new THREE.Color('#00d4ff'); // matches the site's --cyan accent

// Starts the texture fetch the moment this module evaluates (rather than
// waiting for Scene's first render) so it's already in flight well before
// the Suspense boundary needs it.
// Swapped from trs-logo.jpg (500x500, heavily JPEG-compressed) to a
// 2400x2400 PNG derived from it — the canvas displays this artwork up to
// ~860px and then zooms it 2.2x on the handoff (~1900px peak), so the old
// 500px source was being upscaled nearly 4x, which is what read as soft/
// blocky "video" quality. Same crop/proportions, so none of the UV-space
// measurements below needed to change.
useTexture.preload('/assets/logos/trs-logo.jpg');

function uvToLocal(uOff: number, vOff: number, out: THREE.Vector2) {
  out.set(uOff * PLANE_SIZE, vOff * PLANE_SIZE);
  return out;
}

// ── stage boundaries (fraction of total scroll progress) — the three rings
// form in sequence, followed by individual elegant appearances for T, R, and S
// one after another, culminating in the wordmark reveal ───────────────
const STAGE = {
  particlesStart: 0.0,
  particlesEnd: 0.22,
  ring: [
    { start: 0.0, end: 0.22 },
    { start: 0.20, end: 0.38 },
    { start: 0.35, end: 0.48 },
  ],
  // T, R, S appear separately, one after another:
  letterT: { start: 0.48, end: 0.58 },
  letterR: { start: 0.58, end: 0.68 },
  letterS: { start: 0.68, end: 0.78 },
  unityGlow: { start: 0.78, end: 0.84 },
  titleStart: 0.82,
  titleEnd: 0.91,
  subtitleStart: 0.89,
  subtitleEnd: 0.98,
};

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform vec2 uCenter;
  uniform vec2 uRing0R; // x = inner, y = outer
  uniform vec2 uRing1R;
  uniform vec2 uRing2R;
  uniform float uRing0Progress;
  uniform float uRing1Progress;
  uniform float uRing2Progress;
  uniform float uGlyphR;
  
  // Separate opacity & subtle luminance for T, R, S
  uniform float uOpacityT;
  uniform float uOpacityR;
  uniform float uOpacityS;
  uniform float uGlowT;
  uniform float uGlowR;
  uniform float uGlowS;
  uniform float uUnityGlow;

  uniform vec4 uTitleBand;
  uniform vec4 uSubtitleBand;
  uniform float uTitleOpacity;
  uniform float uSubtitleOpacity;

  float insideBand(vec2 uv, vec4 band) {
    return step(band.x, uv.x) * step(uv.x, band.y) * step(band.z, uv.y) * step(uv.y, band.w);
  }

  // bilateral sweep from 12 o'clock with silky smooth feathering
  float sweepAlpha(float angleFromTop, float progress) {
    float threshold = progress * 3.14159265;
    return smoothstep(threshold + 0.18, threshold - 0.12, angleFromTop);
  }

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    vec2 d = vUv - uCenter;
    float dist = length(d);
    vec2 dir = normalize(d);
    float angleFromTop = acos(clamp(dir.y, -1.0, 1.0));

    float alpha = 0.0;
    vec3 col = tex.rgb;

    if (dist <= uRing0R.y && dist >= uRing0R.x) {
      alpha = sweepAlpha(angleFromTop, uRing0Progress);
    } else if (dist <= uRing1R.y && dist >= uRing1R.x) {
      alpha = sweepAlpha(angleFromTop, uRing1Progress);
    } else if (dist <= uRing2R.y && dist >= uRing2R.x) {
      alpha = sweepAlpha(angleFromTop, uRing2Progress);
    } else if (dist < uGlyphR) {
      vec2 p = vUv - uCenter;

      // ── Pixel-accurate segmentation for T, R, and S ──
      // 1. Boundary separating T (left stem + top-left cap) from R and S:
      // In the lower half, passes directly through the black gap at p.x = -0.030.
      // In the upper half, slants along the isometric seam between T and S.
      float cutT_x = (p.y < 0.038) ? -0.030 : (-0.030 + (p.y - 0.038) * 0.48);
      float isT = 1.0 - smoothstep(cutT_x - 0.002, cutT_x + 0.002, p.x);

      // 2. Boundary separating S (top right) from R (bottom right):
      // Passes through the horizontal black gap at p.y ≈ 0.038.
      float cutSR_y = 0.038 - (p.x - 0.02) * 0.06;
      float isS = (1.0 - isT) * smoothstep(cutSR_y - 0.002, cutSR_y + 0.002, p.y);
      float isR = (1.0 - isT) * (1.0 - smoothstep(cutSR_y - 0.002, cutSR_y + 0.002, p.y));

      // Separate, classy illumination for T, then R, then S (one after another)
      float alphaT = uOpacityT;
      float alphaR = uOpacityR;
      float alphaS = uOpacityS;

      // Soft platinum luminance boost when each letter appears
      vec3 colT = tex.rgb * (1.0 + uGlowT * 0.28);
      vec3 colR = tex.rgb * (1.0 + uGlowR * 0.28);
      vec3 colS = tex.rgb * (1.0 + uGlowS * 0.28);

      col = colT * isT + colR * isR + colS * isS;
      alpha = alphaT * isT + alphaR * isR + alphaS * isS;

      // Subtle unity ambient bloom breath across all 3
      if (uUnityGlow > 0.0) {
        col += vec3(0.85, 0.94, 1.0) * uUnityGlow * 0.20 * tex.r;
      }
    }

    float titleMask = insideBand(vUv, uTitleBand);
    float subtitleMask = insideBand(vUv, uSubtitleBand);
    if (titleMask > 0.5) { col = tex.rgb; alpha = uTitleOpacity; }
    if (subtitleMask > 0.5) { col = tex.rgb; alpha = uSubtitleOpacity; }

    gl_FragColor = vec4(col * alpha, 1.0);
  }
`;

// ── subtle starlight motes that gently settle onto the outermost ring ───
const PARTICLE_COUNT = 36;

function useParticleField() {
  return useMemo(() => {
    const seeds = new Array(PARTICLE_COUNT).fill(0).map((_, i) => {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 + Math.random() * 0.25;
      const outR = 0.55 + Math.random() * 0.45;
      const stagger = Math.random() * 0.55;
      const wobble = 0.2 + Math.random() * 0.5;
      const size = 0.035 + Math.random() * 0.035;
      return { angle, outR, stagger, wobble, size };
    });
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const alphas = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);
    return { seeds, positions, alphas, sizes };
  }, []);
}

const PARTICLE_VERTEX = /* glsl */ `
  attribute float aAlpha;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (260.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const PARTICLE_FRAGMENT = /* glsl */ `
  precision highp float;
  varying float vAlpha;
  uniform vec3 uColor;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float core = smoothstep(0.5, 0.0, d);
    if (core <= 0.0) discard;
    gl_FragColor = vec4(uColor, core * vAlpha);
  }
`;

function Particles({
  progressRef,
  centerLocal,
  targetR,
}: {
  progressRef: MutableRefObject<number>;
  centerLocal: THREE.Vector2;
  targetR: number;
}) {
  const { seeds, positions, alphas, sizes } = useParticleField();
  const pointsRef = useRef<THREE.Points>(null);
  const geomRef = useRef<THREE.BufferGeometry>(null);

  const uniforms = useMemo(() => ({ uColor: { value: new THREE.Color('#b8e2f8') } }), []);

  useFrame(() => {
    const p = clamp01(progressRef.current);
    const geom = geomRef.current;
    if (!geom) return;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const s = seeds[i];
      const localStart = STAGE.particlesStart + s.stagger * (STAGE.particlesEnd - STAGE.particlesStart) * 0.6;
      const localEnd = Math.min(localStart + 0.16, STAGE.particlesEnd);
      const t = easeInOutCubic(remap(p, localStart, localEnd));

      const burstT = easeOutCubic(clamp01(t / 0.35));
      const settleT = easeInOutCubic(clamp01((t - 0.35) / 0.65));
      const radius = t < 0.35 ? THREE.MathUtils.lerp(0.05, s.outR, burstT) : THREE.MathUtils.lerp(s.outR, targetR, settleT);

      const angle = s.angle + Math.sin(p * 5.0 + i) * 0.03 * s.wobble;
      const x = centerLocal.x + Math.cos(angle) * radius;
      const y = centerLocal.y + Math.sin(angle) * radius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = 0.02;

      const fadeIn = easeOutCubic(clamp01(t / 0.15));
      const fadeOut = 1 - easeInOutCubic(clamp01((t - 0.75) / 0.25));
      alphas[i] = Math.max(0, Math.min(fadeIn, fadeOut)) * 0.75;
      sizes[i] = s.size * (0.7 + 0.3 * fadeIn);
    }

    const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
    const alphaAttr = geom.getAttribute('aAlpha') as THREE.BufferAttribute;
    const sizeAttr = geom.getAttribute('aSize') as THREE.BufferAttribute;
    posAttr.needsUpdate = true;
    alphaAttr.needsUpdate = true;
    sizeAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geomRef}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} usage={THREE.DynamicDrawUsage} />
        <bufferAttribute attach="attributes-aAlpha" args={[alphas, 1]} usage={THREE.DynamicDrawUsage} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} usage={THREE.DynamicDrawUsage} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={PARTICLE_VERTEX}
        fragmentShader={PARTICLE_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ── subtle starlight light glints that guide the ring drawing ───────────
function TracerHeads({
  progressRef,
  centerLocal,
  midR,
  start,
  end,
}: {
  progressRef: MutableRefObject<number>;
  centerLocal: THREE.Vector2;
  midR: number;
  start: number;
  end: number;
}) {
  const leftRef = useRef<THREE.Mesh>(null);
  const rightRef = useRef<THREE.Mesh>(null);
  const matLeftRef = useRef<THREE.MeshBasicMaterial>(null);
  const matRightRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    const p = clamp01(progressRef.current);
    const ringT = remap(p, start, end);
    const angle = ringT * Math.PI;
    const r = midR * PLANE_SIZE;

    const lx = centerLocal.x - Math.sin(angle) * r;
    const rx = centerLocal.x + Math.sin(angle) * r;
    const y = centerLocal.y + Math.cos(angle) * r;

    if (leftRef.current) leftRef.current.position.set(lx, y, 0.03);
    if (rightRef.current) rightRef.current.position.set(rx, y, 0.03);

    const span = end - start;
    const fadeEdge = Math.min(0.06, span * 0.25);
    const visible =
      easeOutCubic(clamp01(remap(p, start, start + fadeEdge))) *
      (1 - easeInOutCubic(clamp01(remap(p, end - fadeEdge, end))));
    if (matLeftRef.current) matLeftRef.current.opacity = visible * 0.85;
    if (matRightRef.current) matRightRef.current.opacity = visible * 0.85;
  });

  return (
    <>
      <mesh ref={leftRef}>
        <circleGeometry args={[0.035, 20]} />
        <meshBasicMaterial ref={matLeftRef} color="#d4eeff" transparent toneMapped={false} />
      </mesh>
      <mesh ref={rightRef}>
        <circleGeometry args={[0.035, 20]} />
        <meshBasicMaterial ref={matRightRef} color="#d4eeff" transparent toneMapped={false} />
      </mesh>
    </>
  );
}

export default function Scene({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { camera, gl, scene } = useThree();

  const logoTexture = useTexture('/assets/logos/trs-logo.jpg');
  logoTexture.colorSpace = THREE.SRGBColorSpace;
  logoTexture.anisotropy = 8;
  logoTexture.generateMipmaps = true;
  logoTexture.minFilter = THREE.LinearMipmapLinearFilter;
  logoTexture.magFilter = THREE.LinearFilter;

  useEffect(() => {
    gl.compile(scene, camera);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const centerLocal = useMemo(() => uvToLocal(CENTER.x - 0.5, CENTER.y - 0.5, new THREE.Vector2()), []);
  const ringMidR = useMemo(() => RINGS.map((r) => (r.inner + r.outer) / 2), []);

  const uniforms = useMemo(
    () => ({
      uMap: { value: logoTexture },
      uCenter: { value: CENTER },
      uRing0R: { value: new THREE.Vector2(RINGS[0].inner, RINGS[0].outer) },
      uRing1R: { value: new THREE.Vector2(RINGS[1].inner, RINGS[1].outer) },
      uRing2R: { value: new THREE.Vector2(RINGS[2].inner, RINGS[2].outer) },
      uRing0Progress: { value: 0 },
      uRing1Progress: { value: 0 },
      uRing2Progress: { value: 0 },
      uGlyphR: { value: GLYPH_R },
      uOpacityT: { value: 0 },
      uOpacityR: { value: 0 },
      uOpacityS: { value: 0 },
      uGlowT: { value: 0 },
      uGlowR: { value: 0 },
      uGlowS: { value: 0 },
      uUnityGlow: { value: 0 },
      uTitleBand: { value: new THREE.Vector4(TITLE_BAND.x0, TITLE_BAND.x1, TITLE_BAND.y0, TITLE_BAND.y1) },
      uSubtitleBand: { value: new THREE.Vector4(SUBTITLE_BAND.x0, SUBTITLE_BAND.x1, SUBTITLE_BAND.y0, SUBTITLE_BAND.y1) },
      uTitleOpacity: { value: 0 },
      uSubtitleOpacity: { value: 0 },
    }),
    [logoTexture]
  );

  useFrame((state) => {
    const p = clamp01(progressRef.current);
    const u = materialRef.current?.uniforms;

    if (u) {
      // Ring Sweeps
      u.uRing0Progress.value = remap(p, STAGE.ring[0].start, STAGE.ring[0].end);
      u.uRing1Progress.value = remap(p, STAGE.ring[1].start, STAGE.ring[1].end);
      u.uRing2Progress.value = remap(p, STAGE.ring[2].start, STAGE.ring[2].end);

      // Letter T (Left Stem & Facet) - Smooth, classy illumination
      const opT = easeOutCubic(clamp01(remap(p, STAGE.letterT.start, STAGE.letterT.end)));
      const glowT = Math.sin(clamp01(remap(p, STAGE.letterT.start, STAGE.letterT.end + 0.04)) * Math.PI);
      u.uOpacityT.value = opT;
      u.uGlowT.value = glowT;

      // Letter R (Center-Right Glyph & Leg) - Smooth, classy illumination
      const opR = easeOutCubic(clamp01(remap(p, STAGE.letterR.start, STAGE.letterR.end)));
      const glowR = Math.sin(clamp01(remap(p, STAGE.letterR.start, STAGE.letterR.end + 0.04)) * Math.PI);
      u.uOpacityR.value = opR;
      u.uGlowR.value = glowR;

      // Letter S (Top-Right Isometric Crest) - Smooth, classy illumination
      const opS = easeOutCubic(clamp01(remap(p, STAGE.letterS.start, STAGE.letterS.end)));
      const glowS = Math.sin(clamp01(remap(p, STAGE.letterS.start, STAGE.letterS.end + 0.04)) * Math.PI);
      u.uOpacityS.value = opS;
      u.uGlowS.value = glowS;

      // Monogram Cohesive Settle Glow
      const unityT = clamp01(remap(p, STAGE.unityGlow.start, STAGE.unityGlow.end));
      u.uUnityGlow.value = Math.sin(unityT * Math.PI);

      // Wordmark Reveal
      u.uTitleOpacity.value = easeInOutCubic(remap(p, STAGE.titleStart, STAGE.titleEnd));
      u.uSubtitleOpacity.value = easeInOutCubic(remap(p, STAGE.subtitleStart, STAGE.subtitleEnd));
    }

    if (groupRef.current) {
      // Gentle, organic, subtle luxury breath
      const idleBreath = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.004;
      groupRef.current.scale.set(idleBreath, idleBreath, 1);
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.25) * 0.003;
    }

    // Silky, calm cinematic camera dolly
    const dollyT = easeInOutCubic(p);
    const targetZ = THREE.MathUtils.lerp(9.0, 7.6, dollyT);
    camera.position.z = targetZ;
    camera.position.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.04;
    camera.position.y = Math.cos(state.clock.elapsedTime * 0.10) * 0.03;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <color attach="background" args={['#000000']} />

      <group ref={groupRef}>
        <mesh>
          <planeGeometry args={[PLANE_SIZE, PLANE_SIZE]} />
          <shaderMaterial
            ref={materialRef}
            vertexShader={VERTEX}
            fragmentShader={FRAGMENT}
            uniforms={uniforms}
            transparent={false}
            toneMapped={false}
          />
        </mesh>

        <Particles progressRef={progressRef} centerLocal={centerLocal} targetR={ringMidR[0] * PLANE_SIZE} />
        <TracerHeads progressRef={progressRef} centerLocal={centerLocal} midR={ringMidR[0]} start={STAGE.ring[0].start} end={STAGE.ring[0].end} />
        <TracerHeads progressRef={progressRef} centerLocal={centerLocal} midR={ringMidR[1]} start={STAGE.ring[1].start} end={STAGE.ring[1].end} />
        <TracerHeads progressRef={progressRef} centerLocal={centerLocal} midR={ringMidR[2]} start={STAGE.ring[2].start} end={STAGE.ring[2].end} />
      </group>

      {/* Classy, velvety bloom: subtle atmospheric glow with high threshold */}
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.22} luminanceThreshold={0.52} luminanceSmoothing={0.35} mipmapBlur radius={0.5} />
      </EffectComposer>
    </>
  );
}
