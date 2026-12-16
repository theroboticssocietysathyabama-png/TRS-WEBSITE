import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three-stdlib';
import { OrbitControls } from 'three-stdlib';

export default function Robot3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const W = canvas.clientWidth  || 420;
    const H = canvas.clientHeight || 520;
    const isMobile = window.innerWidth <= 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(W, H, false);
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.65;

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, W / H, 0.1, 100);
    camera.position.set(0, 1.6, 7.5);
    const clock  = new THREE.Clock();

    /* ── Controls ── */
    const controls = new OrbitControls(camera, canvas);
    controls.target.set(0, 1.0, 0);
    controls.enableDamping   = true;
    controls.dampingFactor   = 0.06;
    controls.autoRotate      = true;
    controls.autoRotateSpeed = 1.8;
    controls.enablePan       = false;
    controls.minDistance     = 3;
    controls.maxDistance     = 14;
    controls.minPolarAngle   = 0.2;
    controls.maxPolarAngle   = Math.PI * 0.78;
    controls.update();

    /* ── Lights ── */
    scene.add(new THREE.AmbientLight(0x406088, 3.8));

    const key = new THREE.DirectionalLight(0xf4f8ff, 6.4);
    key.position.set(4, 7, 3);
    if (!isMobile) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.bias = -0.001;
    }
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x99baff, 3.2);
    fill.position.set(-4, 3, -3);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xd494ff, 2.6);
    rim.position.set(0, 4, -5);
    scene.add(rim);

    const reactL = new THREE.PointLight(0x00ddff, 5.8, 5);
    reactL.position.set(0, 1.1, 0.55);
    scene.add(reactL);

    /* ── Ground rings ── */
    const mkRing = (R: number, thick: number, col: number, op: number) => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(R, thick, 6, isMobile ? 40 : 80),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op })
      );
      m.rotation.x = Math.PI / 2;
      m.position.y = 0.02;
      scene.add(m);
      return m;
    };
    const ring1 = mkRing(2.2, 0.018, 0x00ddff, 0.85);
    const ring2 = mkRing(1.6, 0.013, 0x0099ff, 0.55);
    const ring3 = mkRing(1.0, 0.011, 0x8800ff, 0.60);

    /* 6 spoke lines */
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2),
        ]),
        new THREE.LineBasicMaterial({ color: 0x00aaff, transparent: true, opacity: 0.25 })
      );
      line.position.y = 0.02;
      scene.add(line);
    }
    /* 12 dots on outer ring */
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const d = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 6, 6),
        new THREE.MeshBasicMaterial({ color: 0x00ffff })
      );
      d.position.set(Math.cos(a) * 2.2, 0.02, Math.sin(a) * 2.2);
      scene.add(d);
    }

    /* ── Auto-fit camera ── */
    function frameObject(object: THREE.Object3D, padding = 1.35) {
      const box    = new THREE.Box3().setFromObject(object);
      const size   = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const fovV   = THREE.MathUtils.degToRad(camera.fov);
      const fovH   = 2 * Math.atan(Math.tan(fovV / 2) * camera.aspect);
      const distance = Math.max(maxDim / 2 / Math.tan(fovV / 2), maxDim / 2 / Math.tan(fovH / 2)) * padding;
      const direction = new THREE.Vector3(0, 0.25, 1).normalize();
      camera.position.copy(center).addScaledVector(direction, distance);
      camera.near = Math.max(0.05, distance / 100);
      camera.far  = distance * 20;
      camera.updateProjectionMatrix();
      controls.target.copy(center);
      controls.minDistance = distance * 0.45;
      controls.maxDistance = distance * 2.5;
      controls.update();
    }

    const disposeObject3D = (root: THREE.Object3D) => {
      root.traverse(obj => {
        const meshOrLine = obj as THREE.Mesh | THREE.Line;
        if (meshOrLine.geometry) {
          meshOrLine.geometry.dispose();
        }
        const mat = (meshOrLine as { material?: THREE.Material | THREE.Material[] }).material;
        if (Array.isArray(mat)) {
          mat.forEach(m => m?.dispose());
        } else if (mat) {
          mat.dispose();
        }
      });
    };

    /* ── Apply realistic materials ── */
    function applyMaterials(model: THREE.Object3D) {
      model.traverse(child => {
        if (!(child as THREE.Mesh).isMesh) return;
        const mesh = child as THREE.Mesh;
        if (!isMobile) {
          mesh.castShadow    = true;
          mesh.receiveShadow = true;
        }
        const name = (mesh.name || '').toLowerCase();
        let mat: THREE.MeshStandardMaterial;
        if (name.includes('eye') || name.includes('visor') || name.includes('lens')) {
          mat = new THREE.MeshStandardMaterial({
            color: 0x002244, metalness: 0.3, roughness: 0.2,
            emissive: new THREE.Color(0x00bbff), emissiveIntensity: 4.5,
          });
        } else if (name.includes('chest') || name.includes('torso') || name.includes('body')) {
          mat = new THREE.MeshStandardMaterial({
            color: 0x586e8a, metalness: 0.88, roughness: 0.2,
          });
        } else if (name.includes('joint') || name.includes('sphere') || name.includes('pelvis')) {
          mat = new THREE.MeshStandardMaterial({
            color: 0x3d4b5a, metalness: 0.9, roughness: 0.18,
          });
        } else {
          mat = new THREE.MeshStandardMaterial({
            color: 0x647a90, metalness: 0.84, roughness: 0.24,
          });
        }
        const prevMat = mesh.material;
        if (Array.isArray(prevMat)) {
          prevMat.forEach(m => m?.dispose());
        } else if (prevMat) {
          prevMat.dispose();
        }
        mesh.material = mat;
      });
    }

    /* ── Load model ── */
    let disposed = false;
    let mixer: THREE.AnimationMixer | null = null;
    let loadedModel: THREE.Object3D | null = null;

    const loader = new GLTFLoader();
    loader.load(
      '/assets/models/RobotExpressive.glb',
      (gltf) => {
        if (disposed) {
          disposeObject3D(gltf.scene);
          return;
        }
        loadedModel = gltf.scene;
        loadedModel.scale.setScalar(1.1);
        applyMaterials(loadedModel);
        scene.add(loadedModel);
        if (gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(loadedModel);
          const idle = THREE.AnimationClip.findByName(gltf.animations, 'Idle') || gltf.animations[0];
          if (idle) mixer.clipAction(idle).play();
        }
        frameObject(loadedModel);
      },
      undefined,
      (err) => { console.warn('GLTFLoader error', err); }
    );

    /* ── Resize ── */
    const ro = new ResizeObserver(() => {
      if (disposed) return;
      const w = canvas.clientWidth  || W;
      const h = canvas.clientHeight || H;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(canvas);

    /* ── Click to spin ── */
    let interactTimer: number | null = null;
    const onInteract = () => {
      controls.autoRotateSpeed = 8;
      if (interactTimer !== null) window.clearTimeout(interactTimer);
      interactTimer = window.setTimeout(() => {
        if (!disposed) controls.autoRotateSpeed = 1.8;
      }, 900);
    };
    canvas.addEventListener('click',    onInteract);
    canvas.addEventListener('touchend', onInteract);

    /* ── Visibility & Pausing ── */
    let isIntersecting = true;
    let isVisible = document.visibilityState === 'visible';
    const io = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      isVisible = isIntersecting && document.visibilityState === 'visible';
    }, { threshold: 0.05 });
    io.observe(canvas);

    const onVisibilityChange = () => {
      isVisible = isIntersecting && document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    /* ── Render loop ── */
    let frame = 0;
    let raf = 0;
    function loop() {
      if (disposed) return;
      raf = requestAnimationFrame(loop);
      if (!isVisible) return;

      frame++;
      const dt = Math.min(clock.getDelta(), 0.1);
      if (mixer) mixer.update(dt);
      controls.update();
      reactL.intensity = 5 + Math.sin(frame * 0.05) * 1.4;
      ring3.rotation.y += 0.018;
      ring2.rotation.y -= 0.010;
      ring1.material.opacity = 0.6 + Math.sin(frame * 0.022) * 0.22;
      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (interactTimer !== null) window.clearTimeout(interactTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('click',    onInteract);
      canvas.removeEventListener('touchend', onInteract);
      controls.dispose();
      disposeObject3D(scene);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab', touchAction: 'pan-y' }}
    />
  );
}
