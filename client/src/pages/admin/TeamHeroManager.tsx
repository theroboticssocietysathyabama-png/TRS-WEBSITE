import { useEffect, useState, useRef } from 'react';
import {
  fetchTeamBackground,
  saveTeamBackground,
  uploadTeamBackgroundImage,
  restoreDefaultTeamBackground,
} from '../../services/admin/teamBackgroundService';
import { DEFAULT_TEAM_BACKGROUND } from '../../content/teamBackgroundContent';
import type { TeamBackgroundConfig } from '../../types';
import Loader from '../../components/Loader';
import { IconImage, IconUpload, IconCheck, IconClose } from '../../components/admin/AdminIcons';
import { resolveMediaUrl } from '../../services/mediaUrl';

const css = `
.thm-wrap {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding-bottom: 3rem;
}

.thm-card {
  background: rgba(4, 10, 30, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 16px;
  padding: 1.75rem;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.6);
  position: relative;
  overflow: hidden;
}

.thm-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.thm-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 10px;
}

.thm-sub {
  color: var(--muted);
  font-size: 0.85rem;
  margin-top: 4px;
}

/* Dual Live Previews */
.thm-previews-grid {
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
}
@media (max-width: 900px) {
  .thm-previews-grid {
    grid-template-columns: 1fr;
  }
}

.thm-preview-box {
  background: rgba(2, 6, 20, 0.9);
  border: 1px solid rgba(0, 212, 255, 0.25);
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.thm-preview-hdr {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--cyan);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* Desktop Preview Frame */
.thm-desk-frame {
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  background: #010208;
  border: 1px solid rgba(0, 212, 255, 0.2);
  transition: height 0.3s ease;
}
.thm-desk-frame.compact { height: 180px; }
.thm-desk-frame.normal  { height: 230px; }
.thm-desk-frame.large   { height: 290px; }

.thm-frame-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Live Overlay Layer in Admin Preview */
.thm-frame-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(1, 2, 8, 0.25) 0%,
    rgba(2, 6, 20, 0.6) 50%,
    rgba(1, 2, 8, 0.85) 100%
  );
  pointer-events: none;
  z-index: 1;
}

.thm-frame-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem;
  pointer-events: none;
}

.thm-frame-card {
  background: rgba(2, 6, 22, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(0, 212, 255, 0.35);
  border-radius: 10px;
  padding: 0.75rem 1.2rem;
  text-align: center;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.75);
  max-width: 90%;
}

.thm-frame-title {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 3px;
  letter-spacing: 0.05em;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
}

.thm-frame-sub {
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: #e0edff;
  line-height: 1.35;
}

/* Mobile Preview Frame */
.thm-mob-container {
  display: flex;
  justify-content: center;
  width: 100%;
}
.thm-mob-frame {
  width: 230px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  background: #010208;
  border: 2px solid rgba(0, 212, 255, 0.3);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.7);
  transition: height 0.3s ease;
}
.thm-mob-frame.compact { height: 150px; }
.thm-mob-frame.normal  { height: 190px; }
.thm-mob-frame.large   { height: 230px; }

.thm-mob-card {
  padding: 0.5rem 0.6rem;
  border-radius: 8px;
}
.thm-mob-card .thm-frame-title {
  font-size: 0.78rem;
  margin-bottom: 2px;
}
.thm-mob-card .thm-frame-sub {
  font-size: 0.62rem;
  line-height: 1.25;
}

/* Form Controls */
.thm-controls-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
@media (max-width: 768px) {
  .thm-controls-grid {
    grid-template-columns: 1fr;
  }
}

.thm-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.thm-label {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--white);
  letter-spacing: 0.08em;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.thm-val-badge {
  color: var(--cyan);
  font-weight: 800;
}

.thm-slider {
  -webkit-appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: rgba(0, 212, 255, 0.2);
  outline: none;
  cursor: pointer;
}
.thm-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--cyan);
  cursor: pointer;
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.8);
}
.thm-slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--cyan);
  cursor: pointer;
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.8);
  border: none;
}

.thm-slider-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.7rem;
  color: var(--muted);
  font-family: var(--font-mono);
}

/* Height Radio Group */
.thm-pills {
  display: flex;
  gap: 0.5rem;
}
.thm-pill {
  flex: 1;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(0, 212, 255, 0.2);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s ease;
}
.thm-pill:hover {
  border-color: var(--cyan);
  color: #ffffff;
}
.thm-pill.active {
  background: rgba(0, 212, 255, 0.2);
  border-color: var(--cyan);
  color: #ffffff;
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.35);
}

/* Upload Area */
.thm-upload-box {
  border: 2px dashed rgba(0, 212, 255, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.25s ease;
  background: rgba(0, 212, 255, 0.03);
}
.thm-upload-box:hover {
  border-color: var(--cyan);
  background: rgba(0, 212, 255, 0.08);
}

.thm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
  flex-wrap: wrap;
}

.thm-toast {
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  font-size: 0.85rem;
  font-family: var(--font-mono);
  margin-bottom: 1.25rem;
}
.thm-toast.success {
  background: rgba(0, 255, 160, 0.15);
  border: 1px solid #00ffa0;
  color: #a0ffdf;
}
.thm-toast.error {
  background: rgba(255, 80, 80, 0.15);
  border: 1px solid #ff5050;
  color: #ffb0b0;
}
.thm-wrap .btn-p, .thm-wrap .btn-s {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0.7rem 1.35rem;
  border-radius: 10px;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}
.thm-wrap .btn-p {
  background: var(--cyan);
  border: none;
  color: #010208;
  box-shadow: 0 0 18px rgba(0, 212, 255, 0.25);
}
.thm-wrap .btn-p:hover:not(:disabled) {
  background: #ffffff;
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.45);
}
.thm-wrap .btn-s {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(232, 240, 255, 0.2);
  color: rgba(232, 240, 255, 0.85);
}
.thm-wrap .btn-s:hover:not(:disabled) {
  border-color: var(--cyan);
  color: #ffffff;
}
.thm-wrap .btn-p:disabled, .thm-wrap .btn-s:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
`;

export default function TeamHeroManager() {
  const [config, setConfig] = useState<TeamBackgroundConfig>({ ...DEFAULT_TEAM_BACKGROUND });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchTeamBackground()
      .then(d => setConfig(d))
      .catch(() => setConfig({ ...DEFAULT_TEAM_BACKGROUND }))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    return () => {
      if (localPreview && localPreview.startsWith('blob:')) {
        URL.revokeObjectURL(localPreview);
      }
    };
  }, [localPreview]);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 5000);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validation
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      showToast('error', 'Invalid file type. Please upload a PNG, JPEG, or WebP image.');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      showToast('error', 'File size exceeds 15MB limit.');
      return;
    }

    // Instant local preview
    const previewUrl = URL.createObjectURL(file);
    setLocalPreview(previewUrl);

    setUploading(true);
    try {
      const uploaded = await uploadTeamBackgroundImage(file);
      setConfig(prev => ({
        ...prev,
        imageUrl: uploaded.imageUrl,
        backgroundImage: uploaded.backgroundImage,
        enabled: true,
        updatedAt: uploaded.updatedAt,
      }));
      showToast('success', 'Hero image uploaded and updated successfully!');
    } catch (err: any) {
      showToast('error', `Failed to upload image: ${err.message || 'Server error'}`);
    } finally {
      setLocalPreview(null);
      URL.revokeObjectURL(previewUrl);
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await saveTeamBackground(config);
      setConfig(updated);
      showToast('success', 'Team Page Hero settings saved successfully!');
    } catch (err: any) {
      showToast('error', `Failed to save settings: ${err.message || 'Network error'}`);
    } finally {
      setSaving(false);
    }
  };

  const handleRestore = async () => {
    if (!window.confirm('Reset Team Page Hero to default settings?')) return;
    setSaving(true);
    try {
      const def = await restoreDefaultTeamBackground();
      setConfig(def);
      setLocalPreview(null);
      showToast('success', 'Restored default Team Page Hero settings.');
    } catch (err: any) {
      showToast('error', `Failed to restore default: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader fullScreen={false} />;
  }

  const activeImageUrl = localPreview || resolveMediaUrl(config.imageUrl || '/assets/backgrounds/team-bg.png');
  const deskFocal = config.desktopFocalX ?? 50;
  const mobFocal = config.mobileFocalX ?? 50;
  const deskH = config.desktopHeight || 'normal';
  const mobH = config.mobileHeight || 'normal';

  return (
    <div className="thm-wrap">
      <style>{css}</style>

      {toast && (
        <div className={`thm-toast ${toast.type}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          {toast.type === 'success' ? <IconCheck size={14} /> : <IconClose size={14} />}
          {toast.message}
        </div>
      )}

      <div className="thm-card">
        <div className="thm-title-row">
          <div>
            <div className="thm-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconImage size={20} /> Team Page Hero Banner
            </div>
            <div className="thm-sub">Configure landscape banner, responsive heights, and mobile focal point alignment.</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#e8f0ff' }}>
              <input
                type="checkbox"
                checked={config.enabled}
                onChange={e => setConfig(prev => ({ ...prev, enabled: e.target.checked }))}
                style={{ accentColor: 'var(--cyan)', width: '16px', height: '16px' }}
              />
              Enable Hero Banner
            </label>
          </div>
        </div>

        {/* ── LIVE DUAL PREVIEWS (IMAGE + OVERLAY TEXT COMPOSITION) ── */}
        <div className="thm-previews-grid">
          {/* Desktop Preview */}
          <div className="thm-preview-box">
            <div className="thm-preview-hdr">
              <span>Desktop Live Preview ({deskH.toUpperCase()})</span>
              <span>Focal: {deskFocal}%</span>
            </div>
            <div className={`thm-desk-frame ${deskH}`}>
              <img
                src={activeImageUrl}
                alt="Desktop Preview"
                className="thm-frame-img"
                style={{ objectPosition: `${deskFocal}% center` }}
              />
              <div className="thm-frame-scrim" />
              <div className="thm-frame-overlay">
                <div className="thm-frame-card">
                  <div className="thm-frame-title">OUR <span style={{ color: 'var(--cyan)' }}>TEAM</span></div>
                  <div className="thm-frame-sub">Meet the people behind The Robotics Society</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Preview */}
          <div className="thm-preview-box">
            <div className="thm-preview-hdr">
              <span>Mobile Live Preview ({mobH.toUpperCase()})</span>
              <span>Focal: {mobFocal}%</span>
            </div>
            <div className="thm-mob-container">
              <div className={`thm-mob-frame ${mobH}`}>
                <img
                  src={activeImageUrl}
                  alt="Mobile Preview"
                  className="thm-frame-img"
                  style={{ objectPosition: `${mobFocal}% center` }}
                />
                <div className="thm-frame-scrim" />
                <div className="thm-frame-overlay">
                  <div className="thm-frame-card thm-mob-card">
                    <div className="thm-frame-title">OUR <span style={{ color: 'var(--cyan)' }}>TEAM</span></div>
                    <div className="thm-frame-sub">Meet the people behind TRS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── SCROLL INTERACTION NOTE ── */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.85rem 1.25rem',
          background: 'rgba(0, 212, 255, 0.05)',
          border: '1px solid rgba(0, 212, 255, 0.2)',
          borderRadius: '10px',
          marginBottom: '1.8rem',
          fontSize: '0.78rem',
          fontFamily: 'var(--font-mono)',
          color: '#c8e2ff',
        }}>
          <span style={{ color: 'var(--cyan)', fontWeight: 800 }}>SCROLL-REVEAL FLOW:</span>
          <span>Initial Load: Pure Photo &bull; Scroll: Text smoothly fades &amp; slides onto photo &bull; Continue: Photo + text move out together</span>
        </div>

        {/* ── IMAGE UPLOAD & REPLACE ── */}
        <div style={{ marginBottom: '1.8rem' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <div
            className="thm-upload-box"
            style={uploading ? { opacity: 0.65, pointerEvents: 'none' } : undefined}
            onClick={() => { if (!uploading) fileInputRef.current?.click(); }}
          >
            <div style={{ fontSize: '1.8rem', marginBottom: '0.4rem', color: 'var(--cyan)' }}>
              <IconUpload size={32} />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--cyan)', fontWeight: 700 }}>
              {uploading ? 'Uploading to Server & Database...' : 'Click to Upload / Replace Team Hero Image'}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--muted)', marginTop: '4px' }}>
              Recommended: High-res Landscape image (16:9 or 21:9) &bull; PNG, JPEG, WebP &bull; Max 15MB
            </div>
          </div>
        </div>

        {/* ── INTERACTIVE FOCAL & HEIGHT CONTROLS ── */}
        <div className="thm-controls-grid">
          {/* Mobile Focal Position Slider */}
          <div className="thm-field">
            <div className="thm-label">
              <span>Mobile Focal Position (Horizontal Crop)</span>
              <span className="thm-val-badge">{mobFocal}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={mobFocal}
              onChange={e => setConfig(prev => ({ ...prev, mobileFocalX: Number(e.target.value) }))}
              className="thm-slider"
            />
            <div className="thm-slider-labels">
              <span>Left (0%)</span>
              <span>Center (50%)</span>
              <span>Right (100%)</span>
            </div>
          </div>

          {/* Desktop Focal Position Slider */}
          <div className="thm-field">
            <div className="thm-label">
              <span>Desktop Focal Position</span>
              <span className="thm-val-badge">{deskFocal}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={deskFocal}
              onChange={e => setConfig(prev => ({ ...prev, desktopFocalX: Number(e.target.value) }))}
              className="thm-slider"
            />
            <div className="thm-slider-labels">
              <span>Left (0%)</span>
              <span>Center (50%)</span>
              <span>Right (100%)</span>
            </div>
          </div>

          {/* Desktop Banner Height */}
          <div className="thm-field">
            <div className="thm-label">
              <span>Desktop Banner Height</span>
              <span className="thm-val-badge">{deskH.toUpperCase()}</span>
            </div>
            <div className="thm-pills">
              {(['compact', 'normal', 'large'] as const).map(h => (
                <button
                  key={h}
                  type="button"
                  className={`thm-pill ${deskH === h ? 'active' : ''}`}
                  onClick={() => setConfig(prev => ({ ...prev, desktopHeight: h }))}
                >
                  {h.charAt(0).toUpperCase() + h.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Banner Height */}
          <div className="thm-field">
            <div className="thm-label">
              <span>Mobile Banner Height</span>
              <span className="thm-val-badge">{mobH.toUpperCase()}</span>
            </div>
            <div className="thm-pills">
              {(['compact', 'normal', 'large'] as const).map(h => (
                <button
                  key={h}
                  type="button"
                  className={`thm-pill ${mobH === h ? 'active' : ''}`}
                  onClick={() => setConfig(prev => ({ ...prev, mobileHeight: h }))}
                >
                  {h.charAt(0).toUpperCase() + h.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── ACTION BUTTONS ── */}
        <div className="thm-actions">
          <button type="button" className="btn-s" onClick={handleRestore} disabled={saving || uploading}>
            Restore Default
          </button>
          <button type="button" className="btn-p" onClick={handleSave} disabled={saving || uploading}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
