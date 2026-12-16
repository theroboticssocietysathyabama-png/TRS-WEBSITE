import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCanvasProps {
  fixed?: boolean;
  className?: string;
}

export default function HeroCanvas({ fixed = false, className }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const getSize = () => ({
      w: fixed ? window.innerWidth : (canvas.clientWidth || window.innerWidth),
      h: fixed ? window.innerHeight : (canvas.clientHeight || window.innerHeight),
    });

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const initialSize = getSize();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(initialSize.w, initialSize.h, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, initialSize.w / Math.max(initialSize.h, 1), 1, 1000);
    camera.position.set(0, 0, 130);

    // ── 1. Sparse Microscopic Star Particles ───────────────────
    // Low count with wide distribution guarantees vast expanses of empty darkness
    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 70 : 135;

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const alphas = new Float32Array(PARTICLE_COUNT);
    const twinkleSpeeds = new Float32Array(PARTICLE_COUNT);
    const twinklePhases = new Float32Array(PARTICLE_COUNT);
    const velocities: { x: number; y: number; z: number }[] = [];

    // Spatial boundaries in 3D world space
    const BOUND_X = 170;
    const BOUND_Y = 110;
    const BOUND_Z = 70;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * BOUND_X * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * BOUND_Y * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * BOUND_Z * 2;

      // Serene micro-drift velocities
      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.016,
        z: (Math.random() - 0.5) * 0.01,
      });

      // Color distribution:
      // ~84% dim off-white / silvery grey
      // ~10% subtle muted slate blue
      // ~6% warm amber / orange
      const roll = Math.random();
      if (roll < 0.84) {
        // Dim off-white / silvery grey
        const lum = 0.78 + Math.random() * 0.18;
        colors[i * 3] = lum * 0.94;
        colors[i * 3 + 1] = lum * 0.97;
        colors[i * 3 + 2] = lum * 1.0;
        alphas[i] = 0.32 + Math.random() * 0.30;
      } else if (roll < 0.94) {
        // Subtle muted slate blue
        colors[i * 3] = 0.40 + Math.random() * 0.10;
        colors[i * 3 + 1] = 0.62 + Math.random() * 0.12;
        colors[i * 3 + 2] = 0.88 + Math.random() * 0.10;
        alphas[i] = 0.40 + Math.random() * 0.32;
      } else {
        // Occasional warm amber / soft orange
        colors[i * 3] = 0.92 + Math.random() * 0.08;
        colors[i * 3 + 1] = 0.60 + Math.random() * 0.12;
        colors[i * 3 + 2] = 0.30 + Math.random() * 0.10;
        alphas[i] = 0.45 + Math.random() * 0.32;
      }

      // Microscopic sizes: only a handful (~8%) slightly larger
      const isSlightlyLarger = Math.random() < 0.08;
      sizes[i] = isSlightlyLarger ? 3.6 + Math.random() * 1.2 : 1.8 + Math.random() * 0.9;

      // Slow organic twinkle oscillation
      twinkleSpeeds[i] = 0.3 + Math.random() * 1.2;
      twinklePhases[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute('aTwinkleSpeed', new THREE.BufferAttribute(twinkleSpeeds, 1));
    geometry.setAttribute('aTwinklePhase', new THREE.BufferAttribute(twinklePhases, 1));

    // Custom Shader for soft circular star points with distance attenuation
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        attribute float aTwinkleSpeed;
        attribute float aTwinklePhase;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uTime;
        uniform float uPixelRatio;

        void main() {
          vColor = aColor;
          // Very gentle, calm twinkle oscillation
          float twinkle = sin(uTime * aTwinkleSpeed + aTwinklePhase) * 0.18;
          vAlpha = clamp(aAlpha + twinkle, 0.12, 0.95);

          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          // Microscopic size with realistic distance attenuation and 1.8px min floor
          float pSize = aSize * uPixelRatio * (140.0 / -mvPosition.z);
          gl_PointSize = max(pSize, 1.8 * uPixelRatio);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;

          // Soft circular falloff: solid core, soft anti-aliased edge, minimal glow
          float falloff = smoothstep(0.5, 0.12, d);
          gl_FragColor = vec4(vColor, falloff * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // ── 2. Mouse Parallax (Very Gentle & Heavily Damped) ─────────
    let hmx = 0, hmy = 0;
    let targetRotX = 0, targetRotY = 0;

    const onMouse = (e: MouseEvent) => {
      hmx = (e.clientX / window.innerWidth - 0.5) * 2;
      hmy = -(e.clientY / window.innerHeight - 0.5) * 2;
      targetRotY = hmx * 0.035;
      targetRotX = hmy * 0.022;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    const onResize = () => {
      const { w, h } = getSize();
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(pr);
      material.uniforms.uPixelRatio.value = pr;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize, { passive: true });
    let ro: ResizeObserver | null = null;
    if (!fixed && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(canvas);
    }

    // ── 3. Render Loop ───────────────────────────────────────────
    let raf = 0;
    let lastTime = performance.now();

    function animate(now: number) {
      raf = requestAnimationFrame(animate);

      if (document.hidden) return;

      const delta = Math.min((now - lastTime) * 0.001, 0.1);
      lastTime = now;

      material.uniforms.uTime.value += delta;

      // Subtle drift across space with boundary wrap
      const posAttr = geometry.attributes.position;
      const posArr = posAttr.array as Float32Array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const vel = velocities[i];
        posArr[i * 3] += vel.x;
        posArr[i * 3 + 1] += vel.y;
        posArr[i * 3 + 2] += vel.z;

        // Wrap around spatial bounds
        if (posArr[i * 3] > BOUND_X) posArr[i * 3] = -BOUND_X;
        else if (posArr[i * 3] < -BOUND_X) posArr[i * 3] = BOUND_X;

        if (posArr[i * 3 + 1] > BOUND_Y) posArr[i * 3 + 1] = -BOUND_Y;
        else if (posArr[i * 3 + 1] < -BOUND_Y) posArr[i * 3 + 1] = BOUND_Y;

        if (posArr[i * 3 + 2] > BOUND_Z) posArr[i * 3 + 2] = -BOUND_Z;
        else if (posArr[i * 3 + 2] < -BOUND_Z) posArr[i * 3 + 2] = BOUND_Z;
      }
      posAttr.needsUpdate = true;

      // Camera oscillation and mouse parallax
      const timeSec = material.uniforms.uTime.value;
      camera.position.x = Math.sin(timeSec * 0.05) * 2.5;
      camera.position.y = Math.cos(timeSec * 0.04) * 1.8;

      scene.rotation.y += (targetRotY - scene.rotation.y) * 0.03;
      scene.rotation.x += (targetRotX - scene.rotation.x) * 0.03;

      renderer.render(scene, camera);
    }

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [fixed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: fixed ? 'fixed' : 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        width: fixed ? '100vw' : '100%',
        height: fixed ? '100vh' : '100%',
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 38%, #030718 0%, #01030a 60%, #000104 100%)',
        willChange: 'transform',
      }}
    />
  );
}
