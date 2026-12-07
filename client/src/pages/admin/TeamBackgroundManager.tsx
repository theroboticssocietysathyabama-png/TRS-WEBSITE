import React, { useState, useEffect, useRef } from 'react';
import {
  fetchTeamBackground,
  saveTeamBackground,
  uploadTeamBackgroundImage,
  removeTeamBackground,
  restoreDefaultTeamBackground,
} from '../../services/admin/teamBackgroundService';
import { DEFAULT_TEAM_BACKGROUND } from '../../content/teamBackgroundContent';
import type { TeamBackgroundConfig } from '../../types';
import Loader from '../../components/Loader';
import { IconImage, IconSave, IconTrash, IconEye, IconClose } from '../../components/admin/AdminIcons';
import { resolveMediaUrl } from '../../services/mediaUrl';

const css = `
.tbm-root {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  font-family: var(--font-body);
}

.tbm-card {
  background: rgba(3, 8, 28, 0.78);
  border: 1px solid rgba(0, 212, 255, 0.16);
  border-radius: 16px;
  padding: 1.8rem;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
  position: relative;
}

.tbm-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(0, 212, 255, 0.12);
  flex-wrap: wrap;
  gap: 1rem;
}

.tbm-card-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 10px;
}

.tbm-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
@media (max-width: 960px) {
  .tbm-grid-2 { grid-template-columns: 1fr; }
}

.tbm-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}
.tbm-field:last-child { margin-bottom: 0; }

.tbm-label {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(232, 240, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tbm-select, .tbm-input {
  background: rgba(1, 4, 18, 0.85);
  border: 1px solid rgba(0, 212, 255, 0.22);
  border-radius: 8px;
  padding: 0.7rem 1rem;
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.86rem;
  outline: none;
  transition: all 0.2s ease;
  width: 100%;
  box-sizing: border-box;
}
.tbm-select:focus, .tbm-input:focus {
  border-color: #00d4ff;
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.3);
}

.tbm-range-wrap {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.tbm-range {
  flex: 1;
  accent-color: #00d4ff;
  height: 6px;
  border-radius: 3px;
  cursor: pointer;
}
.tbm-range-val {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  font-weight: 700;
  color: #00d4ff;
  min-width: 45px;
  text-align: right;
}

/* Upload zone */
.tbm-upload-zone {
  border: 2px dashed rgba(0, 212, 255, 0.3);
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  background: rgba(0, 212, 255, 0.02);
  transition: all 0.2s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}
.tbm-upload-zone:hover {
  border-color: #00d4ff;
  background: rgba(0, 212, 255, 0.05);
}
.tbm-upload-icon {
  width: 40px;
  height: 40px;
  color: #00d4ff;
  filter: drop-shadow(0 0 8px rgba(0, 212, 255, 0.5));
}
.tbm-upload-text {
  font-size: 0.95rem;
  color: #fff;
  font-weight: 600;
}
.tbm-upload-hint {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-dim);
}

/* Toggle Switch */
.tbm-toggle-wrap {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.tbm-switch {
  position: relative;
  display: inline-block;
  width: 52px;
  height: 28px;
}
.tbm-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.tbm-slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 28px;
  transition: 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.tbm-slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 3px;
  bottom: 3px;
  background-color: #fff;
  border-radius: 50%;
  transition: 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.tbm-switch input:checked + .tbm-slider {
  background-color: rgba(0, 212, 255, 0.25);
  border-color: #00d4ff;
  box-shadow: 0 0 12px rgba(0, 212, 255, 0.4);
}
.tbm-switch input:checked + .tbm-slider:before {
  transform: translateX(24px);
  background-color: #00d4ff;
  box-shadow: 0 0 8px #00d4ff;
}

/* Action Buttons */
.tbm-actions {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
  margin-top: 1.5rem;
}

.tbm-btn {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 0.65rem 1.35rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid transparent;
  outline: none;
}
.tbm-btn-primary {
  background: #00d4ff;
  color: #010208;
  border-color: #00d4ff;
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.35);
}
.tbm-btn-primary:hover:not(:disabled) {
  background: #fff;
  border-color: #fff;
  color: #000;
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.6);
}
.tbm-btn-secondary {
  background: rgba(4, 12, 34, 0.8);
  border-color: rgba(0, 212, 255, 0.3);
  color: #e8f0ff;
}
.tbm-btn-secondary:hover:not(:disabled) {
  border-color: #00d4ff;
  color: #fff;
  background: rgba(0, 212, 255, 0.12);
}
.tbm-btn-danger {
  background: rgba(255, 80, 80, 0.1);
  border-color: rgba(255, 80, 80, 0.35);
  color: #ff8080;
}
.tbm-btn-danger:hover:not(:disabled) {
  background: #ff5050;
  border-color: #ff5050;
  color: #fff;
  box-shadow: 0 0 16px rgba(255, 80, 80, 0.5);
}
.tbm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Toast */
.tbm-toast {
  padding: 0.85rem 1.25rem;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  animation: tbm-fade-in 0.25s ease;
}
.tbm-toast-success {
  background: rgba(0, 255, 170, 0.1);
  border: 1px solid rgba(0, 255, 170, 0.4);
  color: #00ffaa;
}
.tbm-toast-error {
  background: rgba(255, 80, 80, 0.1);
  border: 1px solid rgba(255, 80, 80, 0.4);
  color: #ff8080;
}
@keyframes tbm-fade-in {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Live Preview Stage */
.tbm-preview-box {
  position: relative;
  width: 100%;
  min-height: 380px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(0, 212, 255, 0.35);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 212, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  background: #010208;
  margin: 0 auto;
  transition: max-width 0.3s ease;
}
.tbm-preview-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.tbm-preview-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: background-color 0.2s ease;
}
.tbm-preview-card {
  position: relative;
  z-index: 2;
  background: rgba(2, 6, 22, 0.84);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 14px;
  padding: 1.5rem 1.8rem;
  max-width: 80%;
  text-align: center;
}
.tbm-preview-title {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 900;
  color: #fff;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}
.tbm-preview-title span { color: #00d4ff; }
.tbm-preview-text {
  font-size: 0.8rem;
  line-height: 1.55;
  color: rgba(232, 240, 255, 0.9);
}

.tbm-view-toggle {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.tbm-view-btn {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 5px 12px;
  border-radius: 6px;
  background: rgba(4, 12, 34, 0.8);
  border: 1px solid rgba(0, 212, 255, 0.2);
  color: var(--text-dim);
  cursor: pointer;
}
.tbm-view-btn.active {
  background: #00d4ff;
  border-color: #00d4ff;
  color: #010208;
  font-weight: 700;
}
`;

export default function TeamBackgroundManager() {
  const [config, setConfig] = useState<TeamBackgroundConfig>({ ...DEFAULT_TEAM_BACKGROUND });
  const [originalConfig, setOriginalConfig] = useState<TeamBackgroundConfig>({ ...DEFAULT_TEAM_BACKGROUND });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4500);
  };

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchTeamBackground();
      setConfig(data);
      setOriginalConfig(data);
    } catch {
      showToast('Failed to load background settings.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      showToast('Image file size must be less than 10MB.', 'error');
      return;
    }

    const validMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validMimes.includes(file.type)) {
      showToast('Please upload a valid image file (JPG, PNG, WEBP).', 'error');
      return;
    }

    setUploading(true);
    try {
      const uploadedConfig = await uploadTeamBackgroundImage(file);
      setConfig(uploadedConfig);
      setOriginalConfig(uploadedConfig);
      showToast('Image uploaded and stored in MongoDB GridFS successfully!', 'success');
    } catch (err) {
      showToast((err as Error).message || 'Failed to upload image.', 'error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const saved = await saveTeamBackground(config);
      setConfig(saved);
      setOriginalConfig(saved);
      showToast('Team Page background configuration saved successfully!');
    } catch (err) {
      showToast((err as Error).message || 'Failed to save background configuration.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreDefault = async () => {
    if (!window.confirm('Are you sure you want to restore the default Team Page background?')) return;
    setSaving(true);
    try {
      const reset = await restoreDefaultTeamBackground();
      setConfig(reset);
      setOriginalConfig(reset);
      showToast('Restored default Team Page background.');
    } catch {
      showToast('Failed to restore default background.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    if (!window.confirm('Are you sure you want to disable and remove the custom background?')) return;
    setSaving(true);
    try {
      const updated = await removeTeamBackground();
      setConfig(updated);
      setOriginalConfig(updated);
      showToast('Custom background disabled.');
    } catch {
      showToast('Failed to remove custom background.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    setConfig({ ...originalConfig });
    showToast('Discarded unsaved changes.');
  };

  if (loading) {
    return <Loader fullScreen={false} />;
  }

  const previewMaxWidth =
    previewMode === 'mobile' ? '375px' : previewMode === 'tablet' ? '720px' : '1000px';

  return (
    <div className="tbm-root">
      <style>{css}</style>

      {toast && (
        <div className={`tbm-toast tbm-toast-${toast.type}`}>
          <span>{toast.msg}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <IconClose size={14} />
          </button>
        </div>
      )}

      {/* Main Settings Card */}
      <div className="tbm-card">
        <div className="tbm-card-header">
          <div className="tbm-card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconImage size={20} /> Team Page Background Configuration
          </div>
          <div className="tbm-toggle-wrap">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: config.enabled ? '#00d4ff' : 'var(--text-dim)', fontWeight: 700 }}>
              {config.enabled ? 'BACKGROUND: ENABLED' : 'BACKGROUND: DISABLED'}
            </span>
            <label className="tbm-switch">
              <input
                type="checkbox"
                checked={config.enabled}
                onChange={e => setConfig(prev => ({ ...prev, enabled: e.target.checked }))}
              />
              <span className="tbm-slider" />
            </label>
          </div>
        </div>

        <div className="tbm-grid-2">
          {/* Left Column: Image Upload & Selection */}
          <div>
            <div className="tbm-field">
              <label className="tbm-label">Background Asset</label>
              <div
                className="tbm-upload-zone"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleFileUpload}
                  disabled={uploading}
                />
                <svg className="tbm-upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <div className="tbm-upload-text">
                  {uploading ? 'Uploading Image...' : 'Click to Upload / Replace Background'}
                </div>
                <div className="tbm-upload-hint">
                  Supports JPG, PNG, WEBP (Max: 10MB)
                </div>
              </div>
            </div>

            <div className="tbm-field" style={{ marginTop: '1rem' }}>
              <label className="tbm-label">Image URL / Path</label>
              <input
                type="text"
                className="tbm-input"
                value={config.imageUrl}
                onChange={e => setConfig(prev => ({ ...prev, imageUrl: e.target.value }))}
                placeholder="/assets/backgrounds/team-bg.png"
              />
            </div>
          </div>

          {/* Right Column: Display & Position Controls */}
          <div>
            <div className="tbm-grid-2" style={{ gap: '1rem' }}>
              <div className="tbm-field">
                <label className="tbm-label">Horizontal Position</label>
                <select
                  className="tbm-select"
                  value={config.positionHorizontal || 'center'}
                  onChange={e => {
                    const h = e.target.value as any;
                    const v = config.positionVertical || '25%';
                    setConfig(prev => ({
                      ...prev,
                      positionHorizontal: h,
                      position: `${h} ${v}`,
                    }));
                  }}
                >
                  <option value="center">Center</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                  <option value="25%">25%</option>
                  <option value="50%">50%</option>
                  <option value="75%">75%</option>
                </select>
              </div>

              <div className="tbm-field">
                <label className="tbm-label">Vertical Position</label>
                <select
                  className="tbm-select"
                  value={config.positionVertical || '25%'}
                  onChange={e => {
                    const v = e.target.value as any;
                    const h = config.positionHorizontal || 'center';
                    setConfig(prev => ({
                      ...prev,
                      positionVertical: v,
                      position: `${h} ${v}`,
                    }));
                  }}
                >
                  <option value="25%">25% (Recommended for Team)</option>
                  <option value="15%">15% (Upper)</option>
                  <option value="35%">35% (Mid-Upper)</option>
                  <option value="center">Center (50%)</option>
                  <option value="top">Top (0%)</option>
                  <option value="bottom">Bottom (100%)</option>
                </select>
              </div>
            </div>

            <div className="tbm-grid-2" style={{ gap: '1rem', marginTop: '1rem' }}>
              <div className="tbm-field">
                <label className="tbm-label">Background Size</label>
                <select
                  className="tbm-select"
                  value={config.size || 'cover'}
                  onChange={e => setConfig(prev => ({ ...prev, size: e.target.value as any }))}
                >
                  <option value="cover">Cover (Fill Frame)</option>
                  <option value="contain">Contain (Fit Frame)</option>
                  <option value="auto">Auto (Original Scale)</option>
                </select>
              </div>

              <div className="tbm-field">
                <label className="tbm-label">Background Repeat</label>
                <select
                  className="tbm-select"
                  value={config.repeat || 'no-repeat'}
                  onChange={e => setConfig(prev => ({ ...prev, repeat: e.target.value as any }))}
                >
                  <option value="no-repeat">No Repeat</option>
                  <option value="repeat">Repeat</option>
                  <option value="repeat-x">Repeat X</option>
                  <option value="repeat-y">Repeat Y</option>
                </select>
              </div>
            </div>

            {/* Overlay Opacity Slider */}
            <div className="tbm-field" style={{ marginTop: '1.25rem' }}>
              <label className="tbm-label">
                <span>Dark Overlay Opacity</span>
                <span>{Math.round((config.overlayOpacity ?? 0.15) * 100)}%</span>
              </label>
              <div className="tbm-range-wrap">
                <input
                  type="range"
                  className="tbm-range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={config.overlayOpacity ?? 0.15}
                  onChange={e => setConfig(prev => ({ ...prev, overlayOpacity: parseFloat(e.target.value) }))}
                />
                <span className="tbm-range-val">
                  {Math.round((config.overlayOpacity ?? 0.15) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="tbm-actions">
          <button
            type="button"
            className="tbm-btn tbm-btn-primary"
            onClick={handleSave}
            disabled={saving || uploading}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <IconSave size={14} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>

          <button
            type="button"
            className="tbm-btn tbm-btn-secondary"
            onClick={handleDiscard}
            disabled={saving || uploading}
          >
            Discard
          </button>

          <button
            type="button"
            className="tbm-btn tbm-btn-secondary"
            onClick={handleRestoreDefault}
            disabled={saving || uploading}
          >
            Restore Default
          </button>

          <button
            type="button"
            className="tbm-btn tbm-btn-danger"
            onClick={handleRemove}
            disabled={saving || uploading}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <IconTrash size={14} /> Disable / Remove
          </button>
        </div>
      </div>

      {/* Real-time Interactive Live Preview */}
      <div className="tbm-card">
        <div className="tbm-card-header">
          <div className="tbm-card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconEye size={18} /> Real-time Live Preview
          </div>
          <div className="tbm-view-toggle">
            <button
              type="button"
              className={`tbm-view-btn ${previewMode === 'desktop' ? 'active' : ''}`}
              onClick={() => setPreviewMode('desktop')}
            >
              Desktop (1020px)
            </button>
            <button
              type="button"
              className={`tbm-view-btn ${previewMode === 'tablet' ? 'active' : ''}`}
              onClick={() => setPreviewMode('tablet')}
            >
              Tablet (720px)
            </button>
            <button
              type="button"
              className={`tbm-view-btn ${previewMode === 'mobile' ? 'active' : ''}`}
              onClick={() => setPreviewMode('mobile')}
            >
              Mobile (375px)
            </button>
          </div>
        </div>

        <div className="tbm-preview-box" style={{ maxWidth: previewMaxWidth }}>
          {config.enabled && config.imageUrl ? (
            <>
              <img
                src={resolveMediaUrl(config.imageUrl)}
                alt="Team Showcase Preview"
                className="tbm-preview-img"
                style={{
                  objectFit: config.size === 'auto' ? 'none' : (config.size as any),
                  objectPosition: config.position || `${config.positionHorizontal || 'center'} ${config.positionVertical || '25%'}`,
                }}
              />
              <div
                className="tbm-preview-overlay"
                style={{
                  backgroundColor: `rgba(1, 2, 8, ${config.overlayOpacity ?? 0.15})`,
                }}
              />
            </>
          ) : (
            <div style={{ color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
              Custom Background Disabled (Normal Website Cyber Grid Active)
            </div>
          )}

          {/* Sample Team Text Card Overlay */}
          <div className="tbm-preview-card">
            <div className="tbm-preview-title">
              The <span>Team</span>
            </div>
            <div className="tbm-preview-text">
              Our team is a collective of driven minds united by a shared pursuit of technological excellence and meaningful innovation.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
