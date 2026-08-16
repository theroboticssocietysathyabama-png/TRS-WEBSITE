import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Low-power renderer — smooth on all devices
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,                   // off = much faster
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(1);            // always 1 — no HiDPI overhead
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 800);
    camera.position.z = 80;

    // ── Minimal star field (cut from 600 → 280) ───────────
    const STARS = 280;
    const sGeo  = new THREE.BufferGeometry();
    const sPos  = new Float32Array(STARS * 3);
    const sVel  = new Float32Array(STARS);
    for (let i = 0; i < STARS; i++) {
      sPos[i*3]   = (Math.random() - 0.5) * 350;
      sPos[i*3+1] = (Math.random() - 0.5) * 250;
      sPos[i*3+2] = (Math.random() - 0.5) * 350;
      sVel[i]     = 0.05 + Math.random() * 0.08;
    }
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    scene.add(new THREE.Points(sGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.5, transparent: true, opacity: 0.7 })
    ));

    // ── Cyan particles (cut from 180 → 80) ────────────────
    const PARTS = 80;
    const pGeo  = new THREE.BufferGeometry();
    const pPos  = new Float32Array(PARTS * 3);
    const pVel  = new Float32Array(PARTS * 2);
    for (let i = 0; i < PARTS; i++) {
      pPos[i*3]   = (Math.random() - 0.5) * 260;
      pPos[i*3+1] = (Math.random() - 0.5) * 150;
      pPos[i*3+2] = (Math.random() - 0.5) * 60;
      pVel[i*2]   = (Math.random() - 0.5) * 0.02;
      pVel[i*2+1] = (Math.random() - 0.5) * 0.015;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    scene.add(new THREE.Points(pGeo,
      new THREE.PointsMaterial({ color: 0x00d4ff, size: 0.65, transparent: true, opacity: 0.45 })
    ));

    // ── Scan beam ─────────────────────────────────────────
    const scanMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.07, side: THREE.DoubleSide });
    const scan    = new THREE.Mesh(new THREE.PlaneGeometry(350, 0.7), scanMat);
    scan.position.set(0, 70, -10);
    scene.add(scan);

    // ── Mouse parallax ────────────────────────────────────
    let hmx = 0, hmy = 0;
    const onMouse = (e: MouseEvent) => {
      hmx = (e.clientX / window.innerWidth  - 0.5);
      hmy = -(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    // ── Resize ────────────────────────────────────────────
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize, { passive: true });

    // ── Render loop — capped at ~40 fps to stay smooth ────
    let raf = 0;
    let t   = 0;
    let lastFrame = 0;
    const TARGET_MS = 25; // ~40 fps cap

    function animate(now: number) {
      raf = requestAnimationFrame(animate);

      // Skip frame if tab hidden or not enough time has passed
      if (document.hidden || now - lastFrame < TARGET_MS) return;
      lastFrame = now;

      const dt = Math.min((now - (lastFrame - TARGET_MS)) / 16.67, 3);
      t += 0.002 * dt;

      // Stars fly forward
      for (let i = 0; i < STARS; i++) {
        sPos[i*3+2] += sVel[i] * dt;
        if (sPos[i*3+2] > 90) {
          sPos[i*3+2] = -180;
          sPos[i*3]   = (Math.random() - 0.5) * 350;
          sPos[i*3+1] = (Math.random() - 0.5) * 250;
        }
      }
      sGeo.attributes.position.needsUpdate = true;

      // Particles drift
      for (let i = 0; i < PARTS; i++) {
        pPos[i*3]   += pVel[i*2]   * dt;
        pPos[i*3+1] += pVel[i*2+1] * dt;
        if (Math.abs(pPos[i*3])   > 130) pVel[i*2]   *= -1;
        if (Math.abs(pPos[i*3+1]) > 75)  pVel[i*2+1] *= -1;
      }
      pGeo.attributes.position.needsUpdate = true;

      // Subtle scene rotation from mouse
      scene.rotation.y += (hmx * 0.05 - scene.rotation.y) * 0.02 * dt;
      scene.rotation.x += (hmy * 0.03 - scene.rotation.x) * 0.02 * dt;


      scan.position.y -= 0.45 * dt;
      if (scan.position.y < -80) scan.position.y = 80;
      scanMat.opacity = 0.05 + 0.04 * Math.sin(t * 4);

      renderer.render(scene, camera);
    }

    // Defer first frame by 1 tick so React painting completes first
    const startId = setTimeout(() => {
      raf = requestAnimationFrame(animate);
    }, 50);

    return () => {
      clearTimeout(startId);
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      sGeo.dispose(); pGeo.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0, zIndex: 1,
        width: '100%', height: '100%', pointerEvents: 'none',
        willChange: 'transform',
      }}
    />
  );
}
