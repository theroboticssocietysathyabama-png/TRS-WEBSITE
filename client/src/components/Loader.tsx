import React from 'react';

const css = `
.load-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
}
.load-wrap.full {
  min-height: 100vh;
  background: #010208;
  position: fixed;
  inset: 0;
  z-index: 999;
}
.load-wrap.inline {
  min-height: calc(100vh - 5rem);
  background: transparent;
  width: 100%;
}
.loader-svg {
  width: 72px;
  height: 72px;
  animation: loader-spin 1.1s linear infinite;
}
.loader-circle {
  stroke: var(--cyan, #00d4ff);
  stroke-width: 5;
  stroke-dasharray: 21 21; /* 3 segments, 3 gaps */
  stroke-linecap: butt;
}
@keyframes loader-spin {
  to { transform: rotate(360deg); }
}
`;

export default function Loader({ fullScreen = true }: { fullScreen?: boolean }) {
  return (
    <div className={`load-wrap ${fullScreen ? 'full' : 'inline'}`}>
      <style>{css}</style>
      <svg className="loader-svg" viewBox="0 0 50 50">
        <circle 
          className="loader-circle" 
          cx="25" 
          cy="25" 
          r="20" 
          fill="none" 
        />
      </svg>
    </div>
  );
}
