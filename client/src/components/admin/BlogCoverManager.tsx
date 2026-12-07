import React, { useState, useRef, useEffect, useCallback } from 'react';
import { parseBlogCover, serializeBlogCover, BlogCoverConfig, DEFAULT_BLOG_COVER } from '../../utils/blogCover';
import { resolveMediaUrl } from '../../services/mediaUrl';

interface BlogCoverManagerProps {
  value?: string;
  onChange: (serializedCover: string) => void;
  onSaveDirect?: (serializedCover: string) => Promise<void>;
  title?: string;
  disabled?: boolean;
}

const CROP_ASPECT = 16 / 9;
const TARGET_WIDTH = 1200;
const TARGET_HEIGHT = 675;

export default function BlogCoverManager({
  value = '',
  onChange,
  onSaveDirect,
  title = '',
  disabled = false,
}: BlogCoverManagerProps) {
  // Current active cover configuration
  const currentCover = parseBlogCover(value, title);
  const hasCover = Boolean(currentCover.src);

  // Modal open states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);
  const [showUnsavedConfirm, setShowUnsavedConfirm] = useState(false);

  // Editor states (within modal)
  const [workingImageSrc, setWorkingImageSrc] = useState<string>('');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imgNaturalSize, setImgNaturalSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [fit, setFit] = useState<'cover' | 'contain'>('cover');
  const [position, setPosition] = useState<'center' | 'top' | 'bottom' | 'left' | 'right'>('center');
  const [altText, setAltText] = useState<string>('');

  // Dirty tracking for unsaved warning
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [statusToast, setStatusToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Refs
  const fileInputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const isDraggingViewportRef = useRef(false);

  // Trigger temporary notification
  const notify = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusToast({ text, type });
    setTimeout(() => setStatusToast(null), 3500);
  };

  // Open modal & initialize state
  const handleOpenModal = () => {
    if (disabled) return;
    setWorkingImageSrc(currentCover.src || '');
    setFit(currentCover.fit);
    setPosition(currentCover.position);
    setAltText(currentCover.alt || '');
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsDirty(false);
    setIsModalOpen(true);
  };

  // Attempt to close modal (guards against unsaved changes)
  const handleRequestCloseModal = () => {
    if (isDirty) {
      setShowUnsavedConfirm(true);
    } else {
      forceCloseModal();
    }
  };

  const forceCloseModal = () => {
    setShowUnsavedConfirm(false);
    setIsModalOpen(false);
    setIsDirty(false);
    setWorkingImageSrc('');
    setImageLoaded(false);
  };

  // Handle incoming file selection
  const processSelectedFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      notify('Please select a valid image file (JPG, PNG, or WEBP).', 'error');
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      notify('Selected image exceeds the 25 MB limit.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setWorkingImageSrc(result);
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setIsDirty(true);
      }
    };
    reader.onerror = () => {
      notify('Failed to read the image file. Please try another image.', 'error');
    };
    reader.readAsDataURL(file);
  };

  // Load natural dimensions when workingImageSrc changes
  useEffect(() => {
    if (!workingImageSrc) {
      setImageLoaded(false);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setImgNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
      setImageLoaded(true);
    };
    img.onerror = () => {
      setImageLoaded(false);
      notify('Could not load image preview. Please check file format.', 'error');
    };
    img.src = resolveMediaUrl(workingImageSrc);
  }, [workingImageSrc]);

  // Pan handlers for crop viewport (Mouse + Touch)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!imageLoaded) return;
    isDraggingViewportRef.current = true;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingViewportRef.current || !dragStartRef.current) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + deltaX,
      y: dragStartRef.current.panY + deltaY,
    });
    setIsDirty(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingViewportRef.current = false;
    dragStartRef.current = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Reset viewport pan & zoom
  const handleResetPosition = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setFit('cover');
    setPosition('center');
    setIsDirty(true);
  };

  // Reset whole modal state
  const handleResetAll = () => {
    setWorkingImageSrc(currentCover.src || '');
    setFit(currentCover.fit);
    setPosition(currentCover.position);
    setAltText(currentCover.alt || '');
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsDirty(false);
  };

  // Save Cover: Render onto offscreen 1200x675 canvas with pan, zoom, fit, position
  const handleSaveCover = async () => {
    if (!workingImageSrc) {
      notify('Please select an image first.', 'error');
      return;
    }

    setIsSaving(true);

    try {
      // Create offscreen image
      const img = new Image();
      img.crossOrigin = 'anonymous';

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image failed to load onto canvas'));
        img.src = resolveMediaUrl(workingImageSrc);
      });

      const canvas = document.createElement('canvas');
      canvas.width = TARGET_WIDTH;
      canvas.height = TARGET_HEIGHT;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        throw new Error('Canvas 2D context is not available');
      }

      // Draw background for contain mode
      ctx.fillStyle = '#010208';
      ctx.fillRect(0, 0, TARGET_WIDTH, TARGET_HEIGHT);

      // Compute display bounds based on fit, zoom, and pan
      const vpEl = viewportRef.current;
      const vpW = vpEl ? vpEl.clientWidth : 560;
      const vpH = vpEl ? vpEl.clientHeight : 315;
      const scaleToCanvas = TARGET_WIDTH / (vpW || 1);

      let drawW: number;
      let drawH: number;

      if (fit === 'contain') {
        const ratio = Math.min(TARGET_WIDTH / img.naturalWidth, TARGET_HEIGHT / img.naturalHeight);
        drawW = img.naturalWidth * ratio * zoom;
        drawH = img.naturalHeight * ratio * zoom;
      } else {
        // cover
        const ratio = Math.max(TARGET_WIDTH / img.naturalWidth, TARGET_HEIGHT / img.naturalHeight);
        drawW = img.naturalWidth * ratio * zoom;
        drawH = img.naturalHeight * ratio * zoom;
      }

      // Position offsets
      let baseOffsetX = (TARGET_WIDTH - drawW) / 2;
      let baseOffsetY = (TARGET_HEIGHT - drawH) / 2;

      if (position === 'top') baseOffsetY = 0;
      else if (position === 'bottom') baseOffsetY = TARGET_HEIGHT - drawH;
      else if (position === 'left') baseOffsetX = 0;
      else if (position === 'right') baseOffsetX = TARGET_WIDTH - drawW;

      // Add user pan scaled to canvas resolution
      const finalX = baseOffsetX + pan.x * scaleToCanvas;
      const finalY = baseOffsetY + pan.y * scaleToCanvas;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, finalX, finalY, drawW, drawH);

      // Export high quality JPEG
      const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.88);

      const serialized = serializeBlogCover({
        src: croppedDataUrl,
        fit,
        position,
        alt: altText.trim(),
      });

      // Update via direct API if provided (e.g. standalone card button)
      if (onSaveDirect) {
        await onSaveDirect(serialized);
      }

      // Always update parent form state
      onChange(serialized);

      notify('Blog cover updated successfully.', 'success');
      setIsDirty(false);
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error saving cover:', err);
      notify('Unable to save cover image. Please try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Remove Cover confirmation
  const handleConfirmRemove = async () => {
    setShowRemoveConfirm(false);
    try {
      if (onSaveDirect) {
        await onSaveDirect('');
      }
      onChange('');
      notify('Cover image removed.', 'success');
    } catch (err) {
      console.error('Error removing cover:', err);
      notify('Could not remove cover image. Please try again.', 'error');
    }
  };

  return (
    <div className="bcm-root">
      {/* Toast Alert */}
      {statusToast && (
        <div className={`bcm-toast ${statusToast.type}`}>
          {statusToast.text}
        </div>
      )}

      {/* ── 1. Main Cover Preview Card ── */}
      <div className="bcm-card">
        <div className="bcm-card-header">
          <div className="bcm-card-title-group">
            <span className="bcm-card-title">Blog Cover Image</span>
            <span className="bcm-card-hint">Displayed on blog cards, search, and article headers</span>
          </div>

          {/* Status Badge */}
          <div className={`bcm-status-badge ${hasCover ? 'uploaded' : 'empty'}`}>
            <span className="bcm-status-dot">{hasCover ? '●' : '○'}</span>
            <span>{hasCover ? 'Cover uploaded' : 'No cover'}</span>
          </div>
        </div>

        {/* 16:9 Aspect Ratio Preview Area */}
        <div className="bcm-preview-frame">
          {hasCover ? (
            <div className="bcm-image-container">
              <img
                src={resolveMediaUrl(currentCover.src)}
                alt={currentCover.alt || title || 'Blog Cover'}
                className="bcm-preview-img"
                style={{
                  objectFit: currentCover.fit,
                  objectPosition: currentCover.position,
                }}
              />
              <div className="bcm-preview-overlay">
                <span className="bcm-spec-tag">16:9 Ratio • {currentCover.fit.toUpperCase()}</span>
                {currentCover.alt && (
                  <span className="bcm-alt-tag" title={currentCover.alt}>
                    ALT: {currentCover.alt}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="bcm-empty-placeholder" onClick={handleOpenModal}>
              <div className="bcm-placeholder-icon">
                <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
              <div className="bcm-placeholder-title">No cover image uploaded</div>
              <div className="bcm-placeholder-sub">
                A 16:9 cover image makes this article look professional and engaging across TRS.
              </div>
              <button
                type="button"
                className="bcm-btn bcm-btn-primary"
                style={{ marginTop: '0.75rem' }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenModal();
                }}
                disabled={disabled}
              >
                Upload Cover
              </button>
            </div>
          )}
        </div>

        {/* Card Actions Bar */}
        {hasCover && (
          <div className="bcm-card-actions">
            <button
              type="button"
              className="bcm-btn bcm-btn-secondary"
              onClick={handleOpenModal}
              disabled={disabled}
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              Change Cover
            </button>

            <button
              type="button"
              className="bcm-btn bcm-btn-danger"
              onClick={() => setShowRemoveConfirm(true)}
              disabled={disabled}
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              Remove Cover
            </button>
          </div>
        )}
      </div>

      {/* ── 2. Modal: Upload & Interactive 16:9 Crop Editor ── */}
      {isModalOpen && (
        <div className="bcm-modal-overlay" onClick={handleRequestCloseModal}>
          <div className="bcm-modal-container" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="bcm-modal-header">
              <div>
                <h3 className="bcm-modal-title">Blog Cover Image</h3>
                <p className="bcm-modal-desc">Upload, crop to 16:9, and adjust accessibility for your article.</p>
              </div>
              <button
                type="button"
                className="bcm-modal-close-btn"
                onClick={handleRequestCloseModal}
                aria-label="Close modal"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="bcm-modal-body">
              {!workingImageSrc ? (
                /* Drag & Drop Upload Zone */
                <div
                  className={`bcm-dropzone ${isDraggingFile ? 'drag-over' : ''}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(true);
                  }}
                  onDragLeave={() => setIsDraggingFile(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(false);
                    const files = e.dataTransfer?.files;
                    if (files && files[0]) processSelectedFile(files[0]);
                  }}
                >
                  <div className="bcm-dropzone-icon">
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <div className="bcm-dropzone-main-text">Drag and drop your cover image here</div>
                  <div className="bcm-dropzone-sub-text">or click below to choose a file from your computer</div>

                  <button
                    type="button"
                    className="bcm-btn bcm-btn-primary"
                    style={{ marginTop: '0.85rem' }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Browse Files
                  </button>

                  <div className="bcm-dropzone-specs">
                    <span>Supported formats: <strong>JPG, PNG, WEBP</strong></span>
                    <span>•</span>
                    <span>Recommended: <strong>1200 × 675 px (16:9)</strong></span>
                    <span>•</span>
                    <span>Max size: <strong>25 MB</strong></span>
                  </div>
                </div>
              ) : (
                /* Interactive 16:9 Crop Editor & Settings */
                <div className="bcm-crop-section">
                  <div className="bcm-crop-topbar">
                    <span className="bcm-crop-guide">
                      Drag image to reposition • Use slider to zoom
                    </span>
                    <button
                      type="button"
                      className="bcm-text-link"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Choose Different Image
                    </button>
                  </div>

                  {/* 16:9 Draggable Interactive Crop Viewport */}
                  <div
                    ref={viewportRef}
                    className="bcm-crop-viewport"
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                  >
                    {imageLoaded && (
                      <div
                        className="bcm-crop-img-layer"
                        style={{
                          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                          objectFit: fit,
                          objectPosition: position,
                        }}
                      >
                        <img
                          src={resolveMediaUrl(workingImageSrc)}
                          alt="Crop preview"
                          className="bcm-crop-source-img"
                          draggable={false}
                          style={{
                            objectFit: fit,
                            objectPosition: position,
                          }}
                        />
                      </div>
                    )}

                    {/* Rule-of-Thirds Grid Overlay */}
                    <div className="bcm-rule-of-thirds" />

                    {/* 16:9 Aspect Tag */}
                    <div className="bcm-aspect-badge">16:9 Fixed Crop</div>
                  </div>

                  {/* Crop Controls Bar */}
                  <div className="bcm-controls-bar">
                    {/* Zoom Slider */}
                    <div className="bcm-zoom-group">
                      <span className="bcm-control-label">Zoom</span>
                      <button
                        type="button"
                        className="bcm-step-btn"
                        onClick={() => {
                          setZoom((prev) => Math.max(1, +(prev - 0.1).toFixed(2)));
                          setIsDirty(true);
                        }}
                        title="Zoom out"
                      >
                        -
                      </button>
                      <input
                        type="range"
                        min="1"
                        max="3"
                        step="0.05"
                        value={zoom}
                        onChange={(e) => {
                          setZoom(parseFloat(e.target.value));
                          setIsDirty(true);
                        }}
                        className="bcm-zoom-slider"
                      />
                      <button
                        type="button"
                        className="bcm-step-btn"
                        onClick={() => {
                          setZoom((prev) => Math.min(3, +(prev + 0.1).toFixed(2)));
                          setIsDirty(true);
                        }}
                        title="Zoom in"
                      >
                        +
                      </button>
                      <span className="bcm-zoom-val">{Math.round(zoom * 100)}%</span>
                    </div>

                    {/* Reset Position Button */}
                    <button
                      type="button"
                      className="bcm-btn bcm-btn-secondary bcm-btn-sm"
                      onClick={handleResetPosition}
                      title="Reset position and zoom"
                    >
                      ↺ Reset Position
                    </button>
                  </div>

                  {/* ── 4. Cover Display Settings ── */}
                  <div className="bcm-settings-grid">
                    {/* Image Fit */}
                    <div className="bcm-setting-box">
                      <label className="bcm-setting-label">Image Fit</label>
                      <div className="bcm-segmented-pills">
                        <button
                          type="button"
                          className={`bcm-pill-btn ${fit === 'cover' ? 'active' : ''}`}
                          onClick={() => {
                            setFit('cover');
                            setIsDirty(true);
                          }}
                        >
                          Cover (Fill)
                        </button>
                        <button
                          type="button"
                          className={`bcm-pill-btn ${fit === 'contain' ? 'active' : ''}`}
                          onClick={() => {
                            setFit('contain');
                            setIsDirty(true);
                          }}
                        >
                          Contain (Entire)
                        </button>
                      </div>
                    </div>

                    {/* Image Position */}
                    <div className="bcm-setting-box">
                      <label className="bcm-setting-label">Image Position</label>
                      <select
                        value={position}
                        onChange={(e) => {
                          setPosition(e.target.value as any);
                          setIsDirty(true);
                        }}
                        className="bcm-select"
                      >
                        <option value="center">Center</option>
                        <option value="top">Top</option>
                        <option value="bottom">Bottom</option>
                        <option value="left">Left</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                  </div>

                  {/* ── 5. Alt Text for Accessibility ── */}
                  <div className="bcm-alt-section">
                    <label className="bcm-setting-label" htmlFor="bcm-alt-input">
                      Image Alt Text
                    </label>
                    <input
                      id="bcm-alt-input"
                      type="text"
                      value={altText}
                      onChange={(e) => {
                        setAltText(e.target.value);
                        setIsDirty(true);
                      }}
                      placeholder="Describe this image for accessibility..."
                      className="bcm-input"
                    />
                    <span className="bcm-alt-helper">
                      Used by screen readers and helps describe the image.
                    </span>
                  </div>
                </div>
              )}

              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/jpg"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) processSelectedFile(f);
                  e.target.value = '';
                }}
              />
            </div>

            {/* Modal Actions Footer */}
            <div className="bcm-modal-footer">
              <button
                type="button"
                className="bcm-btn bcm-btn-secondary"
                onClick={handleRequestCloseModal}
                disabled={isSaving}
              >
                Cancel
              </button>

              <div className="bcm-modal-footer-right">
                {workingImageSrc && (
                  <button
                    type="button"
                    className="bcm-btn bcm-btn-secondary"
                    onClick={handleResetAll}
                    disabled={isSaving}
                  >
                    Reset
                  </button>
                )}

                <button
                  type="button"
                  className="bcm-btn bcm-btn-primary"
                  onClick={handleSaveCover}
                  disabled={!workingImageSrc || isSaving}
                >
                  {isSaving ? (
                    <>
                      <span className="bcm-spinner" />
                      Saving Cover...
                    </>
                  ) : (
                    'Save Cover'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 7. Remove Cover Confirmation Dialog ── */}
      {showRemoveConfirm && (
        <div className="bcm-confirm-overlay" onClick={() => setShowRemoveConfirm(false)}>
          <div className="bcm-confirm-box" onClick={(e) => e.stopPropagation()}>
            <div className="bcm-confirm-title">Remove blog cover?</div>
            <div className="bcm-confirm-desc">This will remove the current cover image from this blog.</div>
            <div className="bcm-confirm-actions">
              <button
                type="button"
                className="bcm-btn bcm-btn-secondary"
                onClick={() => setShowRemoveConfirm(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="bcm-btn bcm-btn-danger"
                onClick={handleConfirmRemove}
              >
                Remove Cover
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 8. Unsaved Changes Guard Dialog ── */}
      {showUnsavedConfirm && (
        <div className="bcm-confirm-overlay" onClick={() => setShowUnsavedConfirm(false)}>
          <div className="bcm-confirm-box" onClick={(e) => e.stopPropagation()}>
            <div className="bcm-confirm-title">Unsaved changes</div>
            <div className="bcm-confirm-desc">Your cover changes haven't been saved yet.</div>
            <div className="bcm-confirm-actions">
              <button
                type="button"
                className="bcm-btn bcm-btn-secondary"
                onClick={() => setShowUnsavedConfirm(false)}
              >
                Keep Editing
              </button>
              <button
                type="button"
                className="bcm-btn bcm-btn-danger"
                onClick={forceCloseModal}
              >
                Discard Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Component Styles */}
      <style>{`
        .bcm-root {
          width: 100%;
          box-sizing: border-box;
        }

        /* ── Cover Preview Card ── */
        .bcm-card {
          background: rgba(3, 8, 28, 0.72);
          border: 1px solid rgba(0, 212, 255, 0.22);
          border-radius: 14px;
          padding: 1.4rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .bcm-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .bcm-card-title-group {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .bcm-card-title {
          font-family: var(--font-display, 'Orbitron', sans-serif);
          font-size: 0.95rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .bcm-card-hint {
          font-size: 0.76rem;
          color: rgba(232, 240, 255, 0.55);
        }

        /* Status Badge */
        .bcm-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 20px;
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          user-select: none;
        }
        .bcm-status-badge.uploaded {
          background: rgba(34, 197, 94, 0.15);
          border: 1px solid rgba(34, 197, 94, 0.4);
          color: #4ade80;
        }
        .bcm-status-badge.empty {
          background: rgba(148, 163, 184, 0.12);
          border: 1px solid rgba(148, 163, 184, 0.28);
          color: #94a3b8;
        }
        .bcm-status-dot {
          font-weight: 900;
        }

        /* 16:9 Preview Frame */
        .bcm-preview-frame {
          width: 100%;
          aspect-ratio: 16 / 9;
          max-height: 250px;
          border-radius: 10px;
          overflow: hidden;
          background: #01030a;
          border: 1px solid rgba(0, 212, 255, 0.25);
          position: relative;
        }

        .bcm-image-container {
          width: 100%;
          height: 100%;
          position: relative;
        }
        .bcm-preview-img {
          width: 100%;
          height: 100%;
          display: block;
        }
        .bcm-preview-overlay {
          position: absolute;
          bottom: 8px;
          left: 8px;
          right: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          pointer-events: none;
        }
        .bcm-spec-tag, .bcm-alt-tag {
          background: rgba(2, 6, 22, 0.85);
          border: 1px solid rgba(0, 212, 255, 0.35);
          backdrop-filter: blur(8px);
          color: #e2edff;
          font-family: var(--font-mono, monospace);
          font-size: 0.65rem;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 6px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Empty Placeholder */
        .bcm-empty-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          box-sizing: border-box;
          cursor: pointer;
          border: 2px dashed rgba(0, 212, 255, 0.22);
          border-radius: 10px;
          transition: all 0.22s ease;
          text-align: center;
        }
        .bcm-empty-placeholder:hover {
          background: rgba(0, 212, 255, 0.04);
          border-color: rgba(0, 212, 255, 0.45);
        }
        .bcm-placeholder-icon {
          color: var(--accent, #00d4ff);
          opacity: 0.8;
          margin-bottom: 0.4rem;
        }
        .bcm-placeholder-title {
          font-family: var(--font-display, sans-serif);
          font-size: 0.88rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }
        .bcm-placeholder-sub {
          font-size: 0.74rem;
          color: rgba(232, 240, 255, 0.6);
          max-width: 380px;
          line-height: 1.4;
        }

        /* Card Actions */
        .bcm-card-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        /* ── Modal Overlay & Container ── */
        .bcm-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 10010;
          background: rgba(1, 4, 15, 0.88);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          box-sizing: border-box;
        }
        .bcm-modal-container {
          background: #03081e;
          border: 1px solid rgba(0, 212, 255, 0.35);
          border-radius: 18px;
          width: 100%;
          max-width: 680px;
          max-height: 92vh;
          overflow-y: auto;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(0, 212, 255, 0.18);
          display: flex;
          flex-direction: column;
          animation: bcm-slide-up 0.25s cubic-bezier(0.2, 0.9, 0.3, 1);
        }
        @keyframes bcm-slide-up {
          from { opacity: 0; transform: translateY(18px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .bcm-modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid rgba(0, 212, 255, 0.15);
        }
        .bcm-modal-title {
          font-family: var(--font-display, sans-serif);
          font-size: 1.15rem;
          font-weight: 800;
          color: #ffffff;
          margin: 0;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .bcm-modal-desc {
          font-size: 0.8rem;
          color: rgba(232, 240, 255, 0.6);
          margin: 0.25rem 0 0 0;
        }
        .bcm-modal-close-btn {
          background: transparent;
          border: none;
          color: rgba(232, 240, 255, 0.6);
          font-size: 1.25rem;
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 6px;
          transition: all 0.2s ease;
        }
        .bcm-modal-close-btn:hover {
          color: #fff;
          background: rgba(255, 255, 255, 0.1);
        }

        .bcm-modal-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        /* Dropzone */
        .bcm-dropzone {
          border: 2px dashed rgba(0, 212, 255, 0.3);
          background: rgba(0, 212, 255, 0.03);
          border-radius: 14px;
          padding: 2.5rem 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: all 0.24s ease;
        }
        .bcm-dropzone.drag-over {
          border-color: var(--accent, #00d4ff);
          background: rgba(0, 212, 255, 0.08);
          box-shadow: inset 0 0 25px rgba(0, 212, 255, 0.15);
        }
        .bcm-dropzone-icon {
          color: var(--accent, #00d4ff);
          margin-bottom: 0.75rem;
        }
        .bcm-dropzone-main-text {
          font-size: 0.98rem;
          font-weight: 700;
          color: #ffffff;
        }
        .bcm-dropzone-sub-text {
          font-size: 0.8rem;
          color: rgba(232, 240, 255, 0.6);
          margin-top: 0.25rem;
        }
        .bcm-dropzone-specs {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          justify-content: center;
          font-family: var(--font-mono, monospace);
          font-size: 0.7rem;
          color: rgba(232, 240, 255, 0.5);
          margin-top: 1.25rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          width: 100%;
        }

        /* Crop Viewport (16:9) */
        .bcm-crop-section {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }
        .bcm-crop-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.78rem;
        }
        .bcm-crop-guide {
          color: rgba(232, 240, 255, 0.65);
          font-family: var(--font-mono, monospace);
        }
        .bcm-text-link {
          background: none;
          border: none;
          color: var(--accent, #00d4ff);
          font-family: var(--font-mono, monospace);
          font-size: 0.75rem;
          font-weight: 700;
          cursor: pointer;
          text-decoration: underline;
          padding: 0;
        }
        .bcm-text-link:hover {
          color: #fff;
        }

        .bcm-crop-viewport {
          width: 100%;
          aspect-ratio: 16 / 9;
          position: relative;
          overflow: hidden;
          background: #010208;
          border: 1.5px solid rgba(0, 212, 255, 0.45);
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
          cursor: grab;
          touch-action: none;
          user-select: none;
        }
        .bcm-crop-viewport:active {
          cursor: grabbing;
        }

        .bcm-crop-img-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          transform-origin: center center;
          will-change: transform;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .bcm-crop-source-img {
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        /* Rule of Thirds Lines */
        .bcm-rule-of-thirds {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(0, 212, 255, 0.18) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.18) 1px, transparent 1px);
          background-size: 33.33% 33.33%;
        }

        .bcm-aspect-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          background: rgba(1, 4, 15, 0.85);
          border: 1px solid rgba(0, 212, 255, 0.35);
          padding: 3px 8px;
          border-radius: 6px;
          font-family: var(--font-mono, monospace);
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--accent, #00d4ff);
          pointer-events: none;
        }

        /* Controls Bar (Zoom + Reset) */
        .bcm-controls-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          background: rgba(1, 4, 15, 0.6);
          border: 1px solid rgba(0, 212, 255, 0.18);
          border-radius: 10px;
          padding: 0.75rem 1rem;
        }
        .bcm-zoom-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1;
          min-width: 200px;
        }
        .bcm-control-label {
          font-family: var(--font-mono, monospace);
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          color: rgba(232, 240, 255, 0.7);
        }
        .bcm-step-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #ffffff;
          width: 24px;
          height: 24px;
          border-radius: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-weight: 800;
          transition: all 0.18s ease;
        }
        .bcm-step-btn:hover {
          background: rgba(0, 212, 255, 0.25);
          border-color: var(--accent, #00d4ff);
        }
        .bcm-zoom-slider {
          flex: 1;
          appearance: none;
          height: 5px;
          background: rgba(0, 212, 255, 0.2);
          border-radius: 3px;
          outline: none;
          cursor: pointer;
        }
        .bcm-zoom-slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--accent, #00d4ff);
          border: 2px solid #010208;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(0, 212, 255, 0.6);
        }
        .bcm-zoom-val {
          font-family: var(--font-mono, monospace);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent, #00d4ff);
          min-width: 36px;
          text-align: right;
        }

        /* Display Settings Grid */
        .bcm-settings-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .bcm-setting-box {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .bcm-setting-label {
          font-family: var(--font-mono, monospace);
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          color: rgba(232, 240, 255, 0.85);
          letter-spacing: 0.04em;
        }
        .bcm-segmented-pills {
          display: flex;
          background: rgba(1, 4, 15, 0.7);
          border: 1px solid rgba(0, 212, 255, 0.2);
          border-radius: 8px;
          padding: 3px;
          gap: 4px;
        }
        .bcm-pill-btn {
          flex: 1;
          padding: 6px 10px;
          border: none;
          background: transparent;
          color: rgba(232, 240, 255, 0.6);
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          font-weight: 700;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .bcm-pill-btn.active {
          background: var(--accent, #00d4ff);
          color: #010208;
          box-shadow: 0 0 12px rgba(0, 212, 255, 0.4);
        }

        .bcm-select, .bcm-input {
          background: rgba(1, 4, 15, 0.75);
          border: 1px solid rgba(0, 212, 255, 0.22);
          border-radius: 8px;
          padding: 8px 12px;
          color: #ffffff;
          font-family: var(--font-body, sans-serif);
          font-size: 0.88rem;
          outline: none;
          transition: border-color 0.2s ease;
          width: 100%;
          box-sizing: border-box;
        }
        .bcm-select:focus, .bcm-input:focus {
          border-color: var(--accent, #00d4ff);
          box-shadow: 0 0 10px rgba(0, 212, 255, 0.25);
        }

        /* Alt Text Section */
        .bcm-alt-section {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .bcm-alt-helper {
          font-size: 0.72rem;
          color: rgba(232, 240, 255, 0.55);
        }

        /* Modal Footer */
        .bcm-modal-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.15rem 1.5rem;
          border-top: 1px solid rgba(0, 212, 255, 0.15);
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .bcm-modal-footer-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        /* Buttons Standard */
        .bcm-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 0.55rem 1.1rem;
          border-radius: 8px;
          font-family: var(--font-mono, monospace);
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.2, 0.9, 0.3, 1);
          border: none;
          outline: none;
        }
        .bcm-btn-sm {
          padding: 0.4rem 0.8rem;
          font-size: 0.7rem;
        }
        .bcm-btn-primary {
          background: var(--accent, #00d4ff);
          color: #010208;
          box-shadow: 0 0 14px rgba(0, 212, 255, 0.35);
        }
        .bcm-btn-primary:hover:not(:disabled) {
          background: #ffffff;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
          transform: translateY(-1px);
        }
        .bcm-btn-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .bcm-btn-secondary {
          background: transparent;
          border: 1px solid rgba(232, 240, 255, 0.2);
          color: rgba(232, 240, 255, 0.85);
        }
        .bcm-btn-secondary:hover:not(:disabled) {
          background: rgba(232, 240, 255, 0.08);
          border-color: rgba(232, 240, 255, 0.4);
          color: #ffffff;
        }

        .bcm-btn-danger {
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #f87171;
        }
        .bcm-btn-danger:hover:not(:disabled) {
          background: #ef4444;
          color: #ffffff;
          box-shadow: 0 0 14px rgba(239, 68, 68, 0.5);
        }

        /* Confirmation Dialogs */
        .bcm-confirm-overlay {
          position: fixed;
          inset: 0;
          z-index: 10020;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .bcm-confirm-box {
          background: #03081c;
          border: 1px solid rgba(0, 212, 255, 0.35);
          border-radius: 14px;
          padding: 1.5rem;
          width: 100%;
          max-width: 400px;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.9);
          animation: bcm-slide-up 0.2s ease-out;
        }
        .bcm-confirm-title {
          font-family: var(--font-display, sans-serif);
          font-size: 1.05rem;
          font-weight: 800;
          color: #ffffff;
        }
        .bcm-confirm-desc {
          font-size: 0.85rem;
          color: rgba(232, 240, 255, 0.7);
          line-height: 1.45;
        }
        .bcm-confirm-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 0.75rem;
        }

        /* Toast */
        .bcm-toast {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 10030;
          font-family: var(--font-mono, monospace);
          font-size: 0.8rem;
          font-weight: 700;
          padding: 10px 20px;
          border-radius: 10px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8);
          animation: bcm-slide-up 0.2s ease;
        }
        .bcm-toast.success {
          background: #00d4ff;
          color: #010208;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.4);
        }
        .bcm-toast.error {
          background: #ef4444;
          color: #ffffff;
          box-shadow: 0 0 20px rgba(239, 68, 68, 0.4);
        }

        /* Spinner */
        .bcm-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(0, 0, 0, 0.3);
          border-top-color: #000000;
          border-radius: 50%;
          animation: bcm-spin 0.6s linear infinite;
        }
        @keyframes bcm-spin {
          to { transform: rotate(360deg); }
        }

        /* Responsive Mobile Adjustments */
        @media (max-width: 640px) {
          .bcm-card {
            padding: 1.1rem;
          }
          .bcm-settings-grid {
            grid-template-columns: 1fr;
          }
          .bcm-controls-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .bcm-modal-footer {
            flex-direction: column;
            align-items: stretch;
          }
          .bcm-modal-footer-right {
            display: flex;
            flex-direction: column;
            width: 100%;
          }
          .bcm-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
