import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface MicroNode {
  x: number;
  y: number;
  z: number;
  originX: number;
  originY: number;
  originZ: number;
  phase: number;
}

interface MicroPulse {
  nodeA: number;
  nodeB: number;
  progress: number;
  speed: number;
}

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.set(0, 0, 120);

    // ── 1. Micro Neural Network Nodes (Periphery & Corners) ──
    // Clustered towards edges/periphery to leave center & text completely unobstructed
    const NODE_COUNT = 28;
    const CONNECT_DIST = 36;
    const MAX_CONNECTIONS = 45;

    const nodes: MicroNode[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      // Favor outer edges: positioned in margins and corners
      const sideX = (i % 2 === 0 ? 1 : -1) * (50 + Math.random() * 85);
      const sideY = (i % 4 < 2 ? 1 : -1) * (25 + Math.random() * 55);
      const sideZ = (Math.random() - 0.5) * 35;

      nodes.push({
        x: sideX,
        y: sideY,
        z: sideZ,
        originX: sideX,
        originY: sideY,
        originZ: sideZ,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Micro Pinpoint Nodes
    const nodeGeo = new THREE.BufferGeometry();
    const nodePos = new Float32Array(NODE_COUNT * 3);
    const nodeColors = new Float32Array(NODE_COUNT * 3);

    for (let i = 0; i < NODE_COUNT; i++) {
      nodePos[i * 3] = nodes[i].x;
      nodePos[i * 3 + 1] = nodes[i].y;
      nodePos[i * 3 + 2] = nodes[i].z;

      // Subtle cyan and ice-white
      if (i % 2 === 0) {
        nodeColors[i * 3] = 0.0;
        nodeColors[i * 3 + 1] = 0.83;
        nodeColors[i * 3 + 2] = 1.0;
      } else {
        nodeColors[i * 3] = 0.8;
        nodeColors[i * 3 + 1] = 0.92;
        nodeColors[i * 3 + 2] = 1.0;
      }
    }

    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
    nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const nodeMat = new THREE.PointsMaterial({
      size: 1.6,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    scene.add(nodePoints);

    // ── 2. Hairline Synapse Connections ───────────────────────
    const lineGeo = new THREE.BufferGeometry();
    const linePos = new Float32Array(MAX_CONNECTIONS * 2 * 3);
    const lineColors = new Float32Array(MAX_CONNECTIONS * 2 * 3);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lineSegments);

    // ── 3. Sparse Micro Data Pulses ───────────────────────────
    const PULSE_COUNT = 6;
    const pulses: MicroPulse[] = [];
    for (let i = 0; i < PULSE_COUNT; i++) {
      const a = Math.floor(Math.random() * NODE_COUNT);
      let b = Math.floor(Math.random() * NODE_COUNT);
      if (a === b) b = (b + 1) % NODE_COUNT;
      pulses.push({
        nodeA: a,
        nodeB: b,
        progress: Math.random(),
        speed: 0.002 + Math.random() * 0.003,
      });
    }

    const pulseGeo = new THREE.BufferGeometry();
    const pulsePos = new Float32Array(PULSE_COUNT * 3);
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePos, 3));

    const pulseMat = new THREE.PointsMaterial({
      color: 0x00d4ff,
      size: 2.2,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
    scene.add(pulsePoints);

    // ── 4. Delicate Micro Schematic Crosshairs & Corner Ticks ──
    const microSchematicGeo = new THREE.BufferGeometry();
    const microPts: number[] = [];

    // Subtle corner markers and technical crosshairs in outer margins
    const crossCenters = [
      [-130, 65, -20], [130, 65, -20],
      [-130, -65, -20], [130, -65, -20],
      [-70, 70, -25], [70, 70, -25],
      [-70, -70, -25], [70, -70, -25],
    ];

    const cSize = 2.5;
    crossCenters.forEach(([cx, cy, cz]) => {
      // Horizontal cross tick
      microPts.push(cx - cSize, cy, cz, cx + cSize, cy, cz);
      // Vertical cross tick
      microPts.push(cx, cy - cSize, cz, cx, cy + cSize, cz);
    });

    // Subtle corner framing brackets
    const bracketSize = 7;
    // Top-Left bracket
    microPts.push(-145, 75, -20, -145 + bracketSize, 75, -20);
    microPts.push(-145, 75, -20, -145, 75 - bracketSize, -20);

    // Top-Right bracket
    microPts.push(145, 75, -20, 145 - bracketSize, 75, -20);
    microPts.push(145, 75, -20, 145, 75 - bracketSize, -20);

    // Bottom-Left bracket
    microPts.push(-145, -75, -20, -145 + bracketSize, -75, -20);
    microPts.push(-145, -75, -20, -145, -75 + bracketSize, -20);

    // Bottom-Right bracket
    microPts.push(145, -75, -20, 145 - bracketSize, -75, -20);
    microPts.push(145, -75, -20, 145, -75 + bracketSize, -20);

    microSchematicGeo.setAttribute('position', new THREE.Float32BufferAttribute(microPts, 3));

    const microSchematicMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.08,
    });
    const microSchematicLines = new THREE.LineSegments(microSchematicGeo, microSchematicMat);
    scene.add(microSchematicLines);

    // ── 5. Mouse Parallax (Very Gentle) ──────────────────────
    let hmx = 0, hmy = 0;
    let targetRotX = 0, targetRotY = 0;

    const onMouse = (e: MouseEvent) => {
      hmx = (e.clientX / window.innerWidth - 0.5) * 2;
      hmy = -(e.clientY / window.innerHeight - 0.5) * 2;
      targetRotY = hmx * 0.04;
      targetRotX = hmy * 0.025;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize, { passive: true });

    // ── 6. Render Loop ───────────────────────────────────────
    let raf = 0;
    let t = 0;
    let lastFrame = 0;
    const TARGET_MS = 25; // ~40 fps target for fluid, low-power rendering

    function animate(now: number) {
      raf = requestAnimationFrame(animate);

      if (document.hidden || now - lastFrame < TARGET_MS) return;
      lastFrame = now;

      const dt = Math.min((now - (lastFrame - TARGET_MS)) / 16.67, 2.5);
      t += 0.005 * dt;

      // Update Node Positions with smooth, gentle micro-oscillations
      for (let i = 0; i < NODE_COUNT; i++) {
        const node = nodes[i];
        node.phase += 0.008 * dt;

        node.x = node.originX + Math.sin(node.phase + t * 0.6) * 3;
        node.y = node.originY + Math.cos(node.phase * 0.8 + t * 0.5) * 2.5;
        node.z = node.originZ + Math.sin(node.phase * 0.6 + t * 0.4) * 1.5;

        nodePos[i * 3] = node.x;
        nodePos[i * 3 + 1] = node.y;
        nodePos[i * 3 + 2] = node.z;
      }
      nodeGeo.attributes.position.needsUpdate = true;

      // Calculate Sparse Hairline Connections
      let lineIdx = 0;
      const activeConnections: { a: number; b: number }[] = [];

      for (let i = 0; i < NODE_COUNT && lineIdx < MAX_CONNECTIONS; i++) {
        for (let j = i + 1; j < NODE_COUNT && lineIdx < MAX_CONNECTIONS; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < CONNECT_DIST * CONNECT_DIST) {
            const dist = Math.sqrt(distSq);
            const alpha = Math.max(0, 1 - dist / CONNECT_DIST) * 0.18;

            const pIdx = lineIdx * 6;
            linePos[pIdx] = nodes[i].x;
            linePos[pIdx + 1] = nodes[i].y;
            linePos[pIdx + 2] = nodes[i].z;

            linePos[pIdx + 3] = nodes[j].x;
            linePos[pIdx + 4] = nodes[j].y;
            linePos[pIdx + 5] = nodes[j].z;

            // Subtle gradient line
            lineColors[pIdx] = 0.0;
            lineColors[pIdx + 1] = 0.83 * alpha * 2;
            lineColors[pIdx + 2] = 1.0 * alpha * 2;

            lineColors[pIdx + 3] = 0.6 * alpha * 1.5;
            lineColors[pIdx + 4] = 0.9 * alpha * 1.5;
            lineColors[pIdx + 5] = 1.0 * alpha * 1.5;

            activeConnections.push({ a: i, b: j });
            lineIdx++;
          }
        }
      }

      // Zero out unused lines
      for (let k = lineIdx * 6; k < MAX_CONNECTIONS * 6; k++) {
        linePos[k] = 0;
        lineColors[k] = 0;
      }
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate = true;

      // Update Data Pulses
      for (let i = 0; i < PULSE_COUNT; i++) {
        const p = pulses[i];
        p.progress += p.speed * dt;

        if (p.progress >= 1) {
          p.progress = 0;
          if (activeConnections.length > 0) {
            const conn = activeConnections[Math.floor(Math.random() * activeConnections.length)];
            p.nodeA = conn.a;
            p.nodeB = conn.b;
          } else {
            p.nodeA = Math.floor(Math.random() * NODE_COUNT);
            p.nodeB = (p.nodeA + 1) % NODE_COUNT;
          }
        }

        const nodeA = nodes[p.nodeA];
        const nodeB = nodes[p.nodeB];
        if (nodeA && nodeB) {
          const prg = p.progress;
          pulsePos[i * 3] = nodeA.x + (nodeB.x - nodeA.x) * prg;
          pulsePos[i * 3 + 1] = nodeA.y + (nodeB.y - nodeA.y) * prg;
          pulsePos[i * 3 + 2] = nodeA.z + (nodeB.z - nodeA.z) * prg;
        }
      }
      pulseGeo.attributes.position.needsUpdate = true;

      // Smooth, gentle Camera Damping via mouse parallax
      scene.rotation.y += (targetRotY - scene.rotation.y) * 0.02 * dt;
      scene.rotation.x += (targetRotX - scene.rotation.x) * 0.02 * dt;

      renderer.render(scene, camera);
    }

    const startId = setTimeout(() => {
      raf = requestAnimationFrame(animate);
    }, 40);

    return () => {
      clearTimeout(startId);
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      nodeGeo.dispose();
      lineGeo.dispose();
      pulseGeo.dispose();
      microSchematicGeo.dispose();
      nodeMat.dispose();
      lineMat.dispose();
      pulseMat.dispose();
      microSchematicMat.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    />
  );
}
