import { useEffect, useRef, useState, useCallback } from 'react';

interface Props {
  src: string;
  onConfirm: (croppedDataUrl: string) => void;
  onCancel: () => void;
}

const CANVAS_SIZE = 300; // output square px

const css = `
@keyframes ic-fade { from{opacity:0;} to{opacity:1;} }
@keyframes ic-up   { from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;} }

.ic-bg {
  position:fixed; inset:0; z-index:300;
  background:rgba(1,2,8,.75);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display:flex; align-items:center; justify-content:center;
  padding:1rem;
  animation:ic-fade .22s ease-out;
}
.ic-modal {
  background: rgba(3, 8, 28, 0.95); 
  border:1px solid rgba(0, 212, 255, 0.22); 
  border-radius:18px;
  width:100%; max-width:480px;
  padding:2rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 212, 255, 0.15);
  animation:ic-up .28s cubic-bezier(0.22, 1, 0.36, 1);
  display:flex; flex-direction:column; gap:1.5rem;
  position: relative;
}
.ic-modal::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 16px; height: 16px;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.ic-title {
  font-family: var(--font-display);
  font-size: 1.05rem; 
  font-weight:800; 
  color:#fff;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.ic-subtitle {
  font-size:.82rem; 
  color: var(--text-dim); 
  margin-top:.3rem;
}

/* The draggable viewport */
.ic-viewport {
  width:100%; aspect-ratio: 260/220; position:relative;
  border-radius:12px; overflow:hidden;
  background: rgba(1, 2, 8, 0.8); 
  border: 1px solid rgba(0, 212, 255, 0.16);
  cursor:grab; user-select:none; touch-action:none;
}
.ic-viewport:active { cursor:grabbing; }
.ic-viewport canvas { position:absolute; top:0; left:0; }

/* Crosshair grid overlay */
.ic-grid-overlay {
  position:absolute; inset:0; pointer-events:none;
  background-image:
    linear-gradient(rgba(0, 212, 255, .15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, .15) 1px, transparent 1px);
  background-size: 33.33% 33.33%;
}

/* Zoom slider */
.ic-zoom-row {
  display:flex; align-items:center; gap:1rem;
}
.ic-zoom-label {
  font-family: var(--font-mono);
  font-size:.68rem; font-weight:700; letter-spacing:.15em;
  text-transform:uppercase; color: rgba(232, 240, 255, 0.5); flex-shrink:0;
}
.ic-zoom-slider {
  flex:1; appearance:none; height:3px;
  background:linear-gradient(90deg, var(--accent) var(--pct,50%), rgba(0,212,255,0.12) var(--pct,50%));
  border-radius:3px; outline:none; cursor:pointer;
}
.ic-zoom-slider::-webkit-slider-thumb {
  appearance:none; width:16px; height:16px;
  border-radius:50%; background: var(--accent);
  border:2px solid #010208; cursor:pointer;
  box-shadow:0 0 8px rgba(0,212,255,0.5);
}
.ic-zoom-val {
  font-family: var(--font-mono);
  font-size:.76rem; 
  color: var(--accent); min-width:38px; text-align:right;
}

/* Preview strip */
.ic-previews {
  display:flex; gap:1rem; align-items:center;
  padding: 1rem;
  background: rgba(1, 2, 8, 0.4);
  border: 1px solid rgba(0, 212, 255, 0.1);
  border-radius: 12px;
}
.ic-preview-item { display:flex; flex-direction:column; align-items:center; gap:.4rem; }
.ic-preview-label { 
  font-family: var(--font-mono); 
  font-size:.58rem; 
  color: rgba(232, 240, 255, 0.4); 
  letter-spacing:.08em; 
  text-transform:uppercase; 
}
.ic-preview-square {
  border-radius:6px; object-fit:cover; border:1px solid rgba(0, 212, 255, 0.2); display:block;
}

/* Buttons */
.ic-footer { display:flex; gap:.75rem; justify-content:flex-end; padding-top:1rem; border-top: 1px solid rgba(0,212,255,0.15); }
.ic-btn-p { 
  padding:.7rem 1.3rem; 
  background: var(--accent); 
  border:none; 
  border-radius:10px; 
  color:#010208; 
  font-family: var(--font-display);
  font-size:.8rem; 
  font-weight:700; 
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor:pointer; 
  transition: all .25s ease; 
  box-shadow: 0 4px 12px rgba(0, 212, 255, 0.2);
}
.ic-btn-p:hover { 
  background:#fff; 
  box-shadow: 0 6px 18px rgba(255, 255, 255, 0.3);
}

.ic-btn-s { 
  padding:.7rem 1.2rem; 
  background:transparent; 
  border: 1px solid rgba(232, 240, 255, 0.15); 
  border-radius:10px; 
  color: var(--text-dim); 
  font-family: var(--font-display);
  font-size:.8rem; 
  font-weight:600; 
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor:pointer; 
  transition:all .2s ease; 
}
.ic-btn-s:hover { 
  background: rgba(232, 240, 255, 0.05); 
  border-color: rgba(232, 240, 255, 0.3); 
  color:#fff; 
}
`;

export default function ImageCropper({ src, onConfirm, onCancel }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewSRef = useRef<HTMLCanvasElement>(null);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragStart = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  /* Load image */
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      fitToViewport(img);
    };
    img.src = src;
  }, [src]);

  const aspect = 260 / 220;

  /* Fit whole image into viewport on first load */
  const fitToViewport = (img: HTMLImageElement) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vpW = vp.clientWidth || CANVAS_SIZE;
    const vpH = vp.clientHeight || (vpW / aspect);
    const scale = Math.max(vpW / img.width, vpH / img.height);
    setZoom(scale);
    setOffset({ x: 0, y: 0 });
  };

  /* Redraw whenever zoom/offset changes */
  useEffect(() => {
    draw();
    drawPreviews();
  });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const vp = viewportRef.current;
    if (!canvas || !img || !vp) return;
    const w_vp = vp.clientWidth || CANVAS_SIZE;
    const h_vp = vp.clientHeight || (w_vp / aspect);
    canvas.width = w_vp;
    canvas.height = h_vp;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, w_vp, h_vp);
    const w = img.width * zoom;
    const h = img.height * zoom;
    const x = (w_vp - w) / 2 + offset.x;
    const y = (h_vp - h) / 2 + offset.y;
    ctx.drawImage(img, x, y, w, h);
  }, [zoom, offset]);

  const drawPreviews = useCallback(() => {
    const main = canvasRef.current;
    if (!main) return;
    const c = previewSRef.current;
    if (!c) return;
    const w = 65;
    const h = 55;
    c.width = w; c.height = h;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(main, 0, 0, w, h);
  }, []);

  /* ── Drag ── */
  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStart.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setOffset({ x: dragStart.current.ox + dx, y: dragStart.current.oy + dy });
  };
  const onPointerUp = () => { dragStart.current = null; };

  /* Wheel zoom */
  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom(z => Math.min(Math.max(z * (e.deltaY < 0 ? 1.08 : 0.93), 0.3), 8));
  };

  /* Export cropped */
  const confirm = () => {
    const src = canvasRef.current?.toDataURL('image/jpeg', 0.9) ?? '';
    onConfirm(src);
  };

  const zoomPct = Math.round(zoom * 100);
  const sliderPct = ((zoom - 0.3) / 7.7) * 100;

  return (
    <>
      <style>{css}</style>
      <div className="ic-bg" onClick={e => { if (e.target === e.currentTarget) onCancel(); }}>
        <div className="ic-modal">
          <div>
            <div className="ic-title">Adjust Profile Photo</div>
            <div className="ic-subtitle">Drag to reposition · scroll or use slider to zoom</div>
          </div>

          {/* Draggable viewport */}
          <div
            ref={viewportRef}
            className="ic-viewport"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            onWheel={onWheel}
          >
            <canvas ref={canvasRef} />
            {/* Rule-of-thirds grid */}
            <div className="ic-grid-overlay" />
          </div>

          {/* Zoom slider */}
          <div className="ic-zoom-row">
            <span className="ic-zoom-label">Zoom</span>
            <input
              type="range" className="ic-zoom-slider"
              min={0.3} max={8} step={0.01}
              value={zoom}
              style={{ '--pct': `${sliderPct}%` } as React.CSSProperties}
              onChange={e => setZoom(Number(e.target.value))}
            />
            <span className="ic-zoom-val">{zoomPct}%</span>
          </div>

          {/* Live previews */}
          <div className="ic-previews">
            <div className="ic-preview-item">
              <canvas ref={previewSRef} width={65} height={55}
                className="ic-preview-square"
                style={{ width: 65, height: 55 }} />
              <span className="ic-preview-label">Card</span>
            </div>
            <div style={{ fontSize: '.76rem', color: 'var(--text-dim)', marginLeft: 'auto', lineHeight: 1.6, fontFamily: 'var(--font-body)' }}>
              Drag the image to center<br />
              the subject in the card frame.
            </div>
          </div>

          <div className="ic-footer">
            <button className="ic-btn-s" onClick={onCancel}>Cancel</button>
            <button className="ic-btn-p" onClick={confirm}>Use This Photo</button>
          </div>
        </div>
      </div>
    </>
  );
}
