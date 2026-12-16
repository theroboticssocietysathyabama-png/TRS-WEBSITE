import { useEffect, useRef, useState, useCallback } from 'react';

interface Props {
  src: string;
  onConfirm: (croppedDataUrl: string) => void;
  onCancel: () => void;
}

const CANVAS_WIDTH = 280;
const CANVAS_HEIGHT = 373; // 3:4 portrait aspect ratio for team cards
const aspect = 3 / 4;

const css = `
@keyframes ic-fade { from{opacity:0;} to{opacity:1;} }
@keyframes ic-up   { from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;} }

.ic-bg {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(1, 2, 8, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: ic-fade .22s ease-out;
}
.ic-modal {
  background: #03081c; 
  border: 1px solid rgba(0, 212, 255, 0.35); 
  border-radius: 18px;
  width: 100%;
  max-width: 440px;
  max-height: 94vh;
  overflow-y: auto;
  padding: 1.75rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(0, 212, 255, 0.2);
  animation: ic-up .28s cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  position: relative;
}
.ic-modal::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 18px; height: 18px;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.ic-title {
  font-family: var(--font-display);
  font-size: 1.15rem; 
  font-weight: 800; 
  color: #fff;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.ic-subtitle {
  font-size: .82rem; 
  color: var(--text-dim); 
  margin-top: .3rem;
  line-height: 1.4;
}

/* The draggable viewport */
.ic-viewport {
  width: 100%;
  max-width: 280px;
  aspect-ratio: 3 / 4;
  position: relative;
  margin: 0 auto;
  border-radius: 14px;
  overflow: hidden;
  background: #010208; 
  border: 1.5px solid rgba(0, 212, 255, 0.35);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
  cursor: grab;
  user-select: none;
  touch-action: none;
}
.ic-viewport:active { cursor: grabbing; }
.ic-viewport canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }

/* Crosshair grid overlay */
.ic-grid-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(0, 212, 255, .15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, .15) 1px, transparent 1px);
  background-size: 33.33% 33.33%;
}

/* Zoom slider */
.ic-zoom-row {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.ic-zoom-label {
  font-family: var(--font-mono);
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: rgba(232, 240, 255, 0.7);
  flex-shrink: 0;
}
.ic-zoom-slider {
  flex: 1;
  appearance: none;
  height: 4px;
  background: linear-gradient(90deg, var(--accent) var(--pct,50%), rgba(0,212,255,0.15) var(--pct,50%));
  border-radius: 3px;
  outline: none;
  cursor: pointer;
}
.ic-zoom-slider::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid #010208;
  cursor: pointer;
  box-shadow: 0 0 10px rgba(0,212,255,0.6);
}
.ic-zoom-val {
  font-family: var(--font-mono);
  font-size: .8rem; 
  color: var(--accent);
  min-width: 42px;
  text-align: right;
  font-weight: 700;
}

/* Preview strip */
.ic-previews {
  display: flex;
  gap: 1rem;
  align-items: center;
  padding: 0.85rem 1rem;
  background: rgba(1, 2, 8, 0.5);
  border: 1px solid rgba(0, 212, 255, 0.15);
  border-radius: 12px;
}
.ic-preview-item { display: flex; flex-direction: column; align-items: center; gap: .35rem; }
.ic-preview-label { 
  font-family: var(--font-mono); 
  font-size: .62rem; 
  color: rgba(232, 240, 255, 0.6); 
  letter-spacing: .08em; 
  text-transform: uppercase; 
  font-weight: 700;
}
.ic-preview-square {
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid rgba(0, 212, 255, 0.35);
  display: block;
}

/* Buttons */
.ic-footer {
  display: flex;
  gap: .75rem;
  justify-content: flex-end;
  padding-top: 1rem;
  border-top: 1px solid rgba(0,212,255,0.15);
}
.ic-btn-p { 
  padding: .65rem 1.35rem; 
  background: var(--accent); 
  border: none; 
  border-radius: 8px; 
  color: #010208; 
  font-family: var(--font-mono);
  font-size: .82rem; 
  font-weight: 800; 
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer; 
  transition: all .25s ease; 
  box-shadow: 0 0 14px rgba(0, 212, 255, 0.35);
}
.ic-btn-p:hover { 
  background: #fff; 
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
  transform: translateY(-1px);
}

.ic-btn-s { 
  padding: .65rem 1.15rem; 
  background: transparent; 
  border: 1px solid rgba(232, 240, 255, 0.2); 
  border-radius: 8px; 
  color: var(--text-dim); 
  font-family: var(--font-mono);
  font-size: .82rem; 
  font-weight: 700; 
  letter-spacing: 0.04em;
  cursor: pointer; 
  transition: all .2s ease; 
}
.ic-btn-s:hover { 
  background: rgba(232, 240, 255, 0.08); 
  border-color: rgba(232, 240, 255, 0.4); 
  color: #fff; 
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
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      imgRef.current = img;
      fitToViewport(img);
    };
    img.onerror = () => {
      if (cancelled) return;
      imgRef.current = null;
    };
    img.src = src;
    return () => { cancelled = true; };
  }, [src]);

  /* Non-passive wheel zoom listener (avoids React 18 passive preventDefault error) */
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      setZoom(z => Math.min(Math.max(z * (e.deltaY < 0 ? 1.08 : 0.93), 0.1), 10));
    };
    vp.addEventListener('wheel', handleWheel, { passive: false });
    return () => vp.removeEventListener('wheel', handleWheel);
  }, []);

  /* Fit whole image into viewport on first load */
  const fitToViewport = (img: HTMLImageElement) => {
    const vp = viewportRef.current;
    const vpW = vp?.clientWidth || CANVAS_WIDTH;
    const vpH = vp?.clientHeight || CANVAS_HEIGHT;
    const scale = Math.max(vpW / img.width, vpH / img.height);
    setZoom(scale);
    setOffset({ x: 0, y: 0 });
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const vp = viewportRef.current;
    if (!canvas || !img || !vp) return;
    const w_vp = vp.clientWidth || CANVAS_WIDTH;
    const h_vp = vp.clientHeight || CANVAS_HEIGHT;
    canvas.width = w_vp;
    canvas.height = h_vp;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#010208';
    ctx.fillRect(0, 0, w_vp, h_vp);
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
    const w = 54;
    const h = 72; // 3:4 aspect
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(main, 0, 0, w, h);
  }, []);

  /* Redraw whenever zoom/offset changes */
  useEffect(() => {
    draw();
    drawPreviews();
  }, [draw, drawPreviews]);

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

  /* Export cropped at high resolution (600x800) */
  const confirm = () => {
    const img = imgRef.current;
    const vp = viewportRef.current;
    if (!img || !vp) {
      onConfirm(src);
      return;
    }
    const outW = 600;
    const outH = 800; // 3:4 crisp portrait card size
    const outCanvas = document.createElement('canvas');
    outCanvas.width = outW;
    outCanvas.height = outH;
    const outCtx = outCanvas.getContext('2d');
    if (!outCtx) {
      try {
        const fallback = canvasRef.current?.toDataURL('image/jpeg', 0.9) ?? src;
        onConfirm(fallback);
      } catch {
        onConfirm(src);
      }
      return;
    }
    outCtx.fillStyle = '#010208';
    outCtx.fillRect(0, 0, outW, outH);

    const w_vp = vp.clientWidth || CANVAS_WIDTH;
    const h_vp = vp.clientHeight || CANVAS_HEIGHT;
    const scale = outW / w_vp;

    const w = img.width * zoom * scale;
    const h = img.height * zoom * scale;
    const x = ((w_vp - img.width * zoom) / 2 + offset.x) * scale;
    const y = ((h_vp - img.height * zoom) / 2 + offset.y) * scale;

    try {
      outCtx.drawImage(img, x, y, w, h);
      const croppedData = outCanvas.toDataURL('image/jpeg', 0.92);
      onConfirm(croppedData);
    } catch {
      onConfirm(src);
    }
  };

  const zoomPct = Math.round(zoom * 100);
  const sliderPct = Math.min(Math.max(((zoom - 0.1) / 9.9) * 100, 0), 100);

  return (
    <>
      <style>{css}</style>
      <div className="ic-bg" onClick={e => { if (e.target === e.currentTarget) onCancel(); }}>
        <div className="ic-modal">
          <div>
            <div className="ic-title">Adjust Profile Photo</div>
            <div className="ic-subtitle">Drag to center · scroll or use slider to zoom</div>
          </div>

          {/* Draggable viewport */}
          <div
            ref={viewportRef}
            className="ic-viewport"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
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
              min={0.1} max={10} step={0.01}
              value={zoom}
              style={{ '--pct': `${sliderPct}%` } as React.CSSProperties}
              onChange={e => setZoom(Number(e.target.value))}
            />
            <span className="ic-zoom-val">{zoomPct}%</span>
          </div>

          {/* Live previews */}
          <div className="ic-previews">
            <div className="ic-preview-item">
              <canvas ref={previewSRef} width={54} height={72}
                className="ic-preview-square"
                style={{ width: 54, height: 72 }} />
              <span className="ic-preview-label">Card</span>
            </div>
            <div style={{ fontSize: '.76rem', color: 'var(--text-dim)', marginLeft: 'auto', lineHeight: 1.5, fontFamily: 'var(--font-body)' }}>
              Card preview matches the<br />
              exact 3:4 frame on the Team page.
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
