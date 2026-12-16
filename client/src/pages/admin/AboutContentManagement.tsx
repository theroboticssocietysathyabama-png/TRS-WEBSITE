import { useEffect, useState, type ChangeEvent, type ReactNode } from 'react';
import Loader from '../../components/Loader';
import { ABOUT_CONTENT_KEY, DEFAULT_ABOUT_CONTENT, DEFAULT_FACULTY_CONTENT, normalizeAboutContent } from '../../content/aboutContent';
import { getSiteData, saveSiteData } from '../../services/admin/contentService';
import { uploadMediaFiles } from '../../services/admin/mediaService';
import { resolveMediaUrl } from '../../services/mediaUrl';
import { getAllTickers, createTicker, updateTicker, toggleTickerStatus, deleteTicker } from '../../services/tickerService';
import type { AboutContent, AboutFacultyContent, AboutHeroMediaItem, AboutHistoryItem, AboutStat, AboutValueItem, FacultyMember } from '../../types';
import type { TickerItem, TickerItemPayload, TickerType } from '../../types/ticker';

const css = `
.ac { display:flex; flex-direction:column; gap:1.4rem; max-width:1200px; margin:0 auto; padding-bottom:3rem; }
.ac-header { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; background:rgba(3,8,28,.7); border:1px solid var(--border); border-radius:12px; padding:1.2rem 1.5rem; }
.ac-title { font-family:var(--font-display); font-size:1.6rem; font-weight:900; color:#fff; text-transform:uppercase; text-shadow:0 0 10px rgba(0,212,255,.25); }
.ac-sub { color:var(--text-dim); font-size:.88rem; margin-top:.2rem; }
.ac-actions { display:flex; gap:.75rem; flex-wrap:wrap; }

/* Sub-nav tabs */
.ac-subtabs { display:flex; gap:.5rem; background:rgba(1,2,8,.7); padding:.4rem; border:1px solid var(--border); border-radius:10px; overflow-x:auto; }
.ac-subtab { display:inline-flex; align-items:center; gap:8px; padding:.65rem 1.1rem; border:0; border-radius:8px; background:transparent; color:var(--text-dim); font-family:var(--font-display); font-size:.78rem; font-weight:700; letter-spacing:.05em; text-transform:uppercase; cursor:pointer; transition:all .2s; white-space:nowrap; }
.ac-subtab:hover { color:#fff; background:rgba(0,212,255,.08); }
.ac-subtab.active { color:#010208; background:var(--accent); font-weight:900; box-shadow:0 0 14px rgba(0,212,255,.4); }

.ac-panel { display:flex; flex-direction:column; gap:1.2rem; }
.ac-section { background:rgba(3,8,28,.65); border:1px solid var(--border); border-radius:10px; overflow:hidden; box-shadow:0 8px 32px rgba(0,0,0,.35); }
.ac-section-head { padding:1rem 1.25rem; border-bottom:1px solid var(--border); background:rgba(1,2,8,.4); display:flex; justify-content:space-between; align-items:center; }
.ac-section-title { font-family:var(--font-display); font-size:.92rem; font-weight:800; color:#fff; text-transform:uppercase; letter-spacing:.06em; }
.ac-section-sub { color:var(--text-dim); font-size:.78rem; margin-top:.2rem; }
.ac-section-body { padding:1.25rem; display:flex; flex-direction:column; gap:1rem; }
.ac-row { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
.ac-row.g3 { grid-template-columns:repeat(3, 1fr); }
.ac-field { display:flex; flex-direction:column; gap:.35rem; min-width:0; }
.ac-field.full { grid-column: 1 / -1; }
.ac-label { font-family:var(--font-mono); font-size:.68rem; letter-spacing:.12em; text-transform:uppercase; color:rgba(232,240,255,.55); }
.ac-input, .ac-textarea, .ac-select { width:100%; background:rgba(1,2,8,.62); border:1px solid rgba(0,212,255,.16); border-radius:8px; padding:.68rem .85rem; color:#fff; font-family:var(--font-body); font-size:.9rem; outline:none; transition:border-color .2s, box-shadow .2s; }
.ac-input:focus, .ac-textarea:focus, .ac-select:focus { border-color:var(--accent); box-shadow:0 0 0 3px rgba(0,212,255,.1); }
.ac-textarea { resize:vertical; min-height:92px; line-height:1.55; }
.ac-select option { background:#010208; color:#fff; }
.ac-list { display:flex; flex-direction:column; gap:.85rem; }
.ac-item { border:1px solid rgba(0,212,255,.12); border-radius:8px; padding:.9rem; background:rgba(1,2,8,.28); display:flex; flex-direction:column; gap:.8rem; }
.ac-item-top { display:flex; align-items:center; justify-content:space-between; gap:.75rem; }
.ac-item-title { font-family:var(--font-mono); color:rgba(232,240,255,.62); font-size:.72rem; letter-spacing:.08em; text-transform:uppercase; }
.ac-mini-grid { display:grid; grid-template-columns:.55fr 1fr; gap:.75rem; }
.ac-media-controls { display:flex; gap:.75rem; flex-wrap:wrap; align-items:end; }
.ac-file { position:absolute; width:1px; height:1px; opacity:0; pointer-events:none; }
.ac-segment { display:flex; gap:1px; width:max-content; overflow:hidden; border:1px solid rgba(0,212,255,.18); border-radius:8px; background:var(--border); }
.ac-segment-btn { min-width:92px; padding:.56rem .8rem; border:0; color:var(--text-dim); background:rgba(1,2,8,.75); font-family:var(--font-mono); font-size:.68rem; letter-spacing:.1em; text-transform:uppercase; cursor:pointer; }
.ac-segment-btn.active { color:#010208; background:var(--accent); font-weight:800; }
.ac-media-thumb { width:100%; aspect-ratio:16/8; border:1px solid rgba(0,212,255,.14); border-radius:8px; overflow:hidden; background:rgba(1,2,8,.65); }
.ac-media-thumb img, .ac-media-thumb video { width:100%; height:100%; object-fit:cover; display:block; }
.ac-crop-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:.75rem; }
.ac-range { width:100%; accent-color:var(--accent); }
.ac-range-val { font-family:var(--font-mono); color:var(--accent); font-size:.7rem; }
.ac-message { font-family:var(--font-mono); font-size:.76rem; padding:.75rem 1rem; border-radius:8px; border:1px solid rgba(0,212,255,.22); color:var(--accent); background:rgba(0,212,255,.07); }
.ac-message.error { color:#ff5050; border-color:rgba(255,80,80,.25); background:rgba(255,80,80,.08); }

/* Ticker Table & Items inside About CMS */
.ticker-table { width:100%; border-collapse:collapse; margin-top:.5rem; }
.ticker-table th, .ticker-table td { padding:.8rem 1rem; text-align:left; border-bottom:1px solid rgba(0,212,255,.12); font-size:.86rem; }
.ticker-table th { font-family:var(--font-mono); font-size:.68rem; color:var(--accent); letter-spacing:.1em; text-transform:uppercase; background:rgba(1,2,8,.5); }
.ticker-table tr:hover td { background:rgba(0,212,255,.03); }
.type-chip { font-family:var(--font-mono); font-size:.64rem; font-weight:700; padding:.2rem .5rem; border-radius:4px; text-transform:uppercase; display:inline-block; border:1px solid currentColor; }
.type-chip.event { color:#00d4ff; border-color:rgba(0,212,255,.4); background:rgba(0,212,255,.1); }
.type-chip.achievement { color:#ffd200; border-color:rgba(255,210,0,.4); background:rgba(255,210,0,.1); }
.type-chip.recruitment { color:#a078ff; border-color:rgba(160,120,255,.4); background:rgba(160,120,255,.1); }
.type-chip.performer { color:#ff8200; border-color:rgba(255,130,0,.4); background:rgba(255,130,0,.1); }
.type-chip.announcement { color:#00ffa0; border-color:rgba(0,255,160,.4); background:rgba(0,255,160,.1); }
.type-chip.blog { color:#ff55aa; border-color:rgba(255,85,170,.4); background:rgba(255,85,170,.1); }
.status-badge { display:inline-flex; align-items:center; gap:6px; cursor:pointer; font-family:var(--font-mono); font-size:.72rem; }
.status-dot { width:8px; height:8px; border-radius:50%; }
.status-dot.on { background:#00ffaa; box-shadow:0 0 8px #00ffaa; }
.status-dot.off { background:#646478; }

.btn-primary, .btn-secondary, .btn-danger, .btn-success { display:inline-flex; align-items:center; justify-content:center; gap:8px; border-radius:8px; font-family:var(--font-display); font-size:.76rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; cursor:pointer; transition:all .2s; }
.btn-primary { padding:.68rem 1.2rem; background:var(--accent); border:0; color:#010208; box-shadow:0 4px 12px rgba(0,212,255,.2); }
.btn-primary:hover:not(:disabled) { background:#fff; }
.btn-secondary { padding:.62rem 1rem; background:transparent; border:1px solid rgba(232,240,255,.16); color:var(--text-dim); }
.btn-secondary:hover { color:#fff; border-color:rgba(232,240,255,.32); background:rgba(232,240,255,.05); }
.btn-danger { padding:.42rem .7rem; background:transparent; border:1px solid rgba(255,80,80,.25); color:#ff5050; font-family:var(--font-mono); font-size:.66rem; }
.btn-danger:hover { background:rgba(255,80,80,.08); border-color:#ff5050; }
.btn-success { padding:.42rem .7rem; background:rgba(0,255,160,.1); border:1px solid rgba(0,255,160,.3); color:#00ffa0; font-family:var(--font-mono); font-size:.66rem; }
.btn-success:hover { background:rgba(0,255,160,.2); }

@media(max-width:768px){.ac-row,.ac-mini-grid,.ac-row.g3{grid-template-columns:1fr;}.ac-actions{width:100%;}.btn-primary,.btn-secondary{flex:1;}}
`;

function cloneDefaultContent(): AboutContent {
  return JSON.parse(JSON.stringify(DEFAULT_ABOUT_CONTENT)) as AboutContent;
}

const emptyStat: AboutStat = { value: '', label: '' };
const emptyValue: AboutValueItem = { icon: '◈', title: '', desc: '' };
const emptyHistoryItem: AboutHistoryItem = { year: '', event: '', detail: '' };
const emptyFacultyMember: FacultyMember = { name: '', role: '', dept: '', photo: '', email: '', linkedin: '' };
type HeroTextField = Exclude<keyof AboutContent['hero'], 'stats' | 'media' | 'mediaTransition'>;
type MissionTextField = Exclude<keyof AboutContent['mission'], 'paragraphs'>;
type TimelineTextField = Exclude<keyof AboutContent['timeline'], 'items'>;
const MAX_MEDIA_FILE_SIZE = 12 * 1024 * 1024;
const ALLOWED_MEDIA_MIME = /^(image\/(jpeg|jpg|png|webp|gif)|video\/(mp4|webm|quicktime|ogg))$/i;
const ALLOWED_PHOTO_MIME = /^image\/(jpeg|jpg|png|webp|gif)$/i;

type SubTab = 'hero' | 'mission' | 'values' | 'timeline' | 'faculty' | 'ticker' | 'preview';

export default function AboutContentManagement() {
  const [activeTab, setActiveTab] = useState<SubTab>('hero');
  const [content, setContent] = useState<AboutContent>(cloneDefaultContent);
  const [pageLoading, setPageLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaUrlType, setMediaUrlType] = useState<AboutHeroMediaItem['type']>('image');

  // Ticker management state inside About CMS
  const [tickers, setTickers] = useState<TickerItem[]>([]);
  const [tickerLoading, setTickerLoading] = useState(false);
  const [tickerBusy, setTickerBusy] = useState(false);
  const [editingTicker, setEditingTicker] = useState<Partial<TickerItemPayload> & { _id?: string } | null>(null);

  const loadTickers = () => {
    setTickerLoading(true);
    getAllTickers()
      .then(setTickers)
      .catch(() => setMessage({ text: 'Could not load ticker items.', type: 'error' }))
      .finally(() => setTickerLoading(false));
  };

  useEffect(() => {
    Promise.all([
      getSiteData().then(data => setContent(normalizeAboutContent(data[ABOUT_CONTENT_KEY]))),
      getAllTickers().then(setTickers),
    ])
      .catch(() => setMessage({ text: 'Could not load saved About content or Tickers. Showing defaults.', type: 'error' }))
      .finally(() => setPageLoading(false));
  }, []);

  const setHero = (field: HeroTextField, value: string) => {
    setContent(current => ({ ...current, hero: { ...current.hero, [field]: value } }));
  };

  const setMission = (field: MissionTextField, value: string) => {
    setContent(current => ({ ...current, mission: { ...current.mission, [field]: value } }));
  };

  const setTimeline = (field: TimelineTextField, value: string) => {
    setContent(current => ({ ...current, timeline: { ...current.timeline, [field]: value } }));
  };

  const updateHeroStat = (index: number, field: keyof AboutStat, value: string) => {
    setContent(current => ({
      ...current,
      hero: {
        ...current.hero,
        stats: current.hero.stats.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
      },
    }));
  };

  const updateMedia = <K extends keyof AboutHeroMediaItem>(index: number, field: K, value: AboutHeroMediaItem[K]) => {
    setContent(current => ({
      ...current,
      hero: {
        ...current.hero,
        media: current.hero.media.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
      },
    }));
  };

  const addMediaItems = (items: AboutHeroMediaItem[]) => {
    setContent(current => ({
      ...current,
      hero: { ...current.hero, media: [...current.hero.media, ...items] },
    }));
  };

  const addMediaFromUrl = () => {
    const src = mediaUrl.trim();
    if (!src) {
      setMessage({ text: 'Enter a media URL before adding it.', type: 'error' });
      return;
    }
    addMediaItems([
      {
        type: mediaUrlType,
        src,
        title: mediaUrlType === 'video' ? 'About hero video' : 'About hero image',
        focalX: 50,
        focalY: 50,
        zoom: 1,
      },
    ]);
    setMediaUrl('');
    setMessage(null);
  };

  const addMediaFromFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (!files.length || uploading) return;

    if (files.length > 4) {
      setMessage({ text: 'Please upload up to 4 files at a time.', type: 'error' });
      return;
    }

    const unsupported = files.find(file => !ALLOWED_MEDIA_MIME.test(file.type));
    if (unsupported) {
      setMessage({ text: `${unsupported.name} has an unsupported file type. Use JPG, PNG, WEBP, GIF, MP4, WebM, MOV, or OGG.`, type: 'error' });
      return;
    }

    const invalid = files.find(file => file.size > MAX_MEDIA_FILE_SIZE);
    if (invalid) {
      setMessage({ text: `${invalid.name} is too large. Keep each upload under 12 MB.`, type: 'error' });
      return;
    }

    setUploading(true);
    try {
      const items = await uploadMediaFiles(files);
      addMediaItems(items);
      setMessage(null);
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error && err.message ? err.message : 'Could not upload one of the selected files.',
        type: 'error',
      });
    } finally {
      setUploading(false);
    }
  };

  const updateMissionParagraph = (index: number, value: string) => {
    setContent(current => ({
      ...current,
      mission: {
        ...current.mission,
        paragraphs: current.mission.paragraphs.map((item, i) => (i === index ? value : item)),
      },
    }));
  };

  const updateStat = (index: number, field: keyof AboutStat, value: string) => {
    setContent(current => ({
      ...current,
      stats: current.stats.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const updateValue = (index: number, field: keyof AboutValueItem, value: string) => {
    setContent(current => ({
      ...current,
      values: current.values.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const updateHistory = (index: number, field: keyof AboutHistoryItem, value: string) => {
    setContent(current => ({
      ...current,
      timeline: {
        ...current.timeline,
        items: current.timeline.items.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
      },
    }));
  };

  const updateFacultyMeta = (field: keyof AboutFacultyContent, value: string) => {
    setContent(current => ({
      ...current,
      faculty: {
        ...DEFAULT_FACULTY_CONTENT,
        ...current.faculty,
        [field]: value,
      },
    }));
  };

  const updateConvenor = (index: number, field: keyof FacultyMember, value: string) => {
    setContent(current => {
      const faculty = current.faculty || DEFAULT_FACULTY_CONTENT;
      return {
        ...current,
        faculty: {
          ...faculty,
          convenors: faculty.convenors.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
        },
      };
    });
  };

  const updatePatron = (index: number, field: keyof FacultyMember, value: string) => {
    setContent(current => {
      const faculty = current.faculty || DEFAULT_FACULTY_CONTENT;
      return {
        ...current,
        faculty: {
          ...faculty,
          patrons: faculty.patrons.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
        },
      };
    });
  };

  const updateCoordinator = (index: number, field: keyof FacultyMember, value: string) => {
    setContent(current => {
      const faculty = current.faculty || DEFAULT_FACULTY_CONTENT;
      return {
        ...current,
        faculty: {
          ...faculty,
          coordinators: faculty.coordinators.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
        },
      };
    });
  };

  const handleFacultyPhotoUpload = async (
    target: 'patron' | 'convenor' | 'coordinator',
    index: number,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || uploading) return;

    if (!ALLOWED_PHOTO_MIME.test(file.type)) {
      setMessage({ text: 'Only JPG, PNG, WEBP, or GIF images are allowed for faculty photos.', type: 'error' });
      return;
    }

    if (file.size > MAX_MEDIA_FILE_SIZE) {
      setMessage({ text: `${file.name} is too large. Keep under 12 MB.`, type: 'error' });
      return;
    }

    setUploading(true);
    try {
      const items = await uploadMediaFiles([file]);
      if (items[0]?.src) {
        if (target === 'patron') {
          updatePatron(index, 'photo', items[0].src);
        } else if (target === 'convenor') {
          updateConvenor(index, 'photo', items[0].src);
        } else {
          updateCoordinator(index, 'photo', items[0].src);
        }
        setMessage(null);
      }
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error && err.message ? err.message : 'Failed to upload photo.',
        type: 'error',
      });
    } finally {
      setUploading(false);
    }
  };

  const validate = () => {
    if (!content.hero.titlePrefix.trim() || !content.hero.titleAccent.trim() || !content.hero.description.trim()) {
      return 'Hero title and description are required.';
    }
    if (!content.hero.media.some(media => media.src.trim())) {
      return 'Add at least one hero image or video.';
    }
    if (!content.mission.titlePrefix.trim() || !content.mission.titleAccent.trim()) {
      return 'Mission title is required.';
    }
    return '';
  };

  const save = async () => {
    const error = validate();
    if (error) {
      setMessage({ text: error, type: 'error' });
      return;
    }

    setSaving(true);
    setMessage(null);
    try {
      const payload = normalizeAboutContent({
        ...content,
        mission: {
          ...content.mission,
          paragraphs: content.mission.paragraphs.map(p => p.trim()).filter(Boolean),
        },
      });
      const saved = await saveSiteData(ABOUT_CONTENT_KEY, payload);
      setContent(normalizeAboutContent(saved));
      setMessage({ text: 'About page content saved successfully.', type: 'success' });
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error && err.message ? err.message : 'Failed to save About page content.',
        type: 'error',
      });
    } finally {
      setSaving(false);
    }
  };

  // Ticker Handlers
  const handleSaveTicker = async () => {
    if (tickerBusy) return;
    if (!editingTicker || !editingTicker.title?.trim()) {
      setMessage({ text: 'Ticker title is required.', type: 'error' });
      return;
    }

    setTickerBusy(true);
    try {
      if (editingTicker._id) {
        await updateTicker(editingTicker._id, editingTicker);
        setMessage({ text: 'Ticker item updated.', type: 'success' });
      } else {
        await createTicker(editingTicker as TickerItemPayload);
        setMessage({ text: 'New ticker item created.', type: 'success' });
      }
      setEditingTicker(null);
      loadTickers();
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error && err.message ? err.message : 'Failed to save ticker item.',
        type: 'error',
      });
    } finally {
      setTickerBusy(false);
    }
  };

  const handleToggleTicker = async (id: string) => {
    if (tickerBusy) return;
    setTickerBusy(true);
    try {
      await toggleTickerStatus(id);
      loadTickers();
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error && err.message ? err.message : 'Failed to toggle ticker status.',
        type: 'error',
      });
    } finally {
      setTickerBusy(false);
    }
  };

  const handleDeleteTicker = async (id: string) => {
    if (tickerBusy) return;
    if (!window.confirm('Delete this ticker item?')) return;
    setTickerBusy(true);
    try {
      await deleteTicker(id);
      setMessage({ text: 'Ticker item deleted.', type: 'success' });
      loadTickers();
    } catch (err: unknown) {
      setMessage({
        text: err instanceof Error && err.message ? err.message : 'Failed to delete ticker item.',
        type: 'error',
      });
    } finally {
      setTickerBusy(false);
    }
  };

  if (pageLoading) {
    return <Loader fullScreen={false} />;
  }

  const getMediaStyle = (media: AboutHeroMediaItem) => ({
    objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%`,
    transform: `scale(${media.zoom ?? 1})`,
  });

  return (
    <>
      <style>{css}</style>
      <div className="ac">
        {/* Header */}
        <div className="ac-header">
          <div>
            <div className="ac-title">About & Ticker CMS</div>
            <div className="ac-sub">Manage hero, mission, history, and live website tickers</div>
          </div>
          <div className="ac-actions">
            <button className="btn-secondary" type="button" onClick={() => setContent(cloneDefaultContent())}>
              Reset Defaults
            </button>
            <button className="btn-primary" type="button" onClick={save} disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* Sub-navigation tabs for maximum user-friendliness */}
        <div className="ac-subtabs">
          <button className={`ac-subtab ${activeTab === 'hero' ? 'active' : ''}`} onClick={() => setActiveTab('hero')}>
            Hero &amp; Media
          </button>
          <button className={`ac-subtab ${activeTab === 'mission' ? 'active' : ''}`} onClick={() => setActiveTab('mission')}>
            Mission &amp; Stats
          </button>
          <button className={`ac-subtab ${activeTab === 'values' ? 'active' : ''}`} onClick={() => setActiveTab('values')}>
            Values &amp; Culture
          </button>
          <button className={`ac-subtab ${activeTab === 'timeline' ? 'active' : ''}`} onClick={() => setActiveTab('timeline')}>
            Timeline
          </button>
          <button className={`ac-subtab ${activeTab === 'faculty' ? 'active' : ''}`} onClick={() => setActiveTab('faculty')}>
            Patrons &amp; Faculty
          </button>
          <button className={`ac-subtab ${activeTab === 'ticker' ? 'active' : ''}`} onClick={() => setActiveTab('ticker')}>
            Ticker Manager
          </button>
          <button className={`ac-subtab ${activeTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveTab('preview')}>
            Live Preview
          </button>
        </div>

        {message && <div className={`ac-message ${message.type === 'error' ? 'error' : ''}`}>{message.text}</div>}

        {/* TAB 1: HERO & MEDIA */}
        {activeTab === 'hero' && (
          <div className="ac-panel">
            <section className="ac-section">
              <div className="ac-section-head">
                <div className="ac-section-title">Hero Section &amp; Visual Media</div>
                <div className="ac-section-sub">Configure top headers, buttons, and background slideshow/videos</div>
              </div>
              <div className="ac-section-body">
                <div className="ac-field">
                  <label className="ac-label">Eyebrow Tag</label>
                  <input className="ac-input" value={content.hero.eyebrow} onChange={e => setHero('eyebrow', e.target.value)} />
                </div>
                <div className="ac-row">
                  <div className="ac-field">
                    <label className="ac-label">Title Prefix</label>
                    <input className="ac-input" value={content.hero.titlePrefix} onChange={e => setHero('titlePrefix', e.target.value)} />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Title Accent</label>
                    <input className="ac-input" value={content.hero.titleAccent} onChange={e => setHero('titleAccent', e.target.value)} />
                  </div>
                </div>
                <div className="ac-field">
                  <label className="ac-label">Description</label>
                  <textarea className="ac-textarea" value={content.hero.description} onChange={e => setHero('description', e.target.value)} />
                </div>
                <div className="ac-row">
                  <div className="ac-field">
                    <label className="ac-label">Primary Button Label</label>
                    <input className="ac-input" value={content.hero.primaryButtonLabel} onChange={e => setHero('primaryButtonLabel', e.target.value)} />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Primary Button Link</label>
                    <input className="ac-input" value={content.hero.primaryButtonTo} onChange={e => setHero('primaryButtonTo', e.target.value)} />
                  </div>
                </div>
                <div className="ac-field" style={{ background: 'rgba(0,212,255,.05)', border: '1px solid rgba(0,212,255,.2)', padding: '1rem', borderRadius: 10, margin: '1rem 0' }}>
                  <label className="ac-label" style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '.78rem', marginBottom: '.4rem' }}>
                    HERO MEDIA TRANSITION MODE
                  </label>
                  <div style={{ fontSize: '.8rem', color: 'var(--text-dim)', marginBottom: '.75rem' }}>
                    Choose transition animation style for background hero media slideshow on public About page.
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {(['fade', 'slide'] as const).map(mode => (
                      <button
                        key={mode}
                        type="button"
                        className={content.hero.mediaTransition === mode ? 'btn-primary' : 'btn-secondary'}
                        style={{ padding: '.65rem 1.4rem', textTransform: 'uppercase', fontWeight: 800 }}
                        onClick={() => setContent(c => ({ ...c, hero: { ...c.hero, mediaTransition: mode } }))}
                      >
                        {mode === 'fade' ? 'Fade Transition' : 'Slide Transition'}
                      </button>
                    ))}
                  </div>
                </div>

                <ArrayEditor
                  title="Hero Slideshow / Media Assets"
                  onAdd={() => {
                    const input = document.getElementById('about-media-upload');
                    if (input instanceof HTMLInputElement) input.click();
                  }}
                  addLabel={uploading ? 'Uploading...' : '+ Upload Media'}
                >
                  <input id="about-media-upload" className="ac-file" type="file" accept="image/*,video/*" multiple onChange={addMediaFromFiles} />
                  <div className="ac-media-controls">
                    <div className="ac-field" style={{ flex: '1 1 260px' }}>
                      <label className="ac-label">Media URL</label>
                      <input className="ac-input" value={mediaUrl} onChange={e => setMediaUrl(e.target.value)} placeholder="https://..." />
                    </div>
                    <div className="ac-field">
                      <label className="ac-label">Type</label>
                      <div className="ac-segment">
                        {(['image', 'video'] as const).map(type => (
                          <button
                            key={type}
                            type="button"
                            className={`ac-segment-btn ${mediaUrlType === type ? 'active' : ''}`}
                            onClick={() => setMediaUrlType(type)}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button className="btn-secondary" type="button" onClick={addMediaFromUrl}>
                      Add URL
                    </button>
                  </div>
                  {content.hero.media.map((media, index) => (
                    <div className="ac-item" key={`${media.src}-${index}`}>
                      <div className="ac-item-top">
                        <div className="ac-item-title">
                          Item {index + 1} — {media.type}
                        </div>
                        <button
                          className="btn-danger"
                          type="button"
                          onClick={() =>
                            setContent(c => ({
                              ...c,
                              hero: { ...c.hero, media: c.hero.media.filter((_, i) => i !== index) },
                            }))
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className="ac-media-thumb">
                        {media.type === 'video' ? (
                          <video src={resolveMediaUrl(media.src)} muted playsInline controls style={getMediaStyle(media)} />
                        ) : (
                          <img src={resolveMediaUrl(media.src)} alt={media.title || 'Hero media'} style={getMediaStyle(media)} />
                        )}
                      </div>
                      <div className="ac-crop-grid">
                        <div className="ac-field">
                          <label className="ac-label">
                            Crop X <span className="ac-range-val">{media.focalX ?? 50}%</span>
                          </label>
                          <input className="ac-range" type="range" min={0} max={100} value={media.focalX ?? 50} onChange={e => updateMedia(index, 'focalX', Number(e.target.value))} />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">
                            Crop Y <span className="ac-range-val">{media.focalY ?? 50}%</span>
                          </label>
                          <input className="ac-range" type="range" min={0} max={100} value={media.focalY ?? 50} onChange={e => updateMedia(index, 'focalY', Number(e.target.value))} />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">
                            Zoom <span className="ac-range-val">{((media.zoom ?? 1) * 100).toFixed(0)}%</span>
                          </label>
                          <input className="ac-range" type="range" min={0.65} max={2.5} step={0.05} value={media.zoom ?? 1} onChange={e => updateMedia(index, 'zoom', Number(e.target.value))} />
                        </div>
                      </div>
                    </div>
                  ))}
                </ArrayEditor>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: MISSION & STATS */}
        {activeTab === 'mission' && (
          <div className="ac-panel">
            <section className="ac-section">
              <div className="ac-section-head">
                <div className="ac-section-title">Mission Statement & Quick Stats</div>
                <div className="ac-section-sub">Describe club goals and key metrics</div>
              </div>
              <div className="ac-section-body">
                <div className="ac-field">
                  <label className="ac-label">Section Tag</label>
                  <input className="ac-input" value={content.mission.tag} onChange={e => setMission('tag', e.target.value)} />
                </div>
                <div className="ac-row">
                  <div className="ac-field">
                    <label className="ac-label">Title Prefix</label>
                    <input className="ac-input" value={content.mission.titlePrefix} onChange={e => setMission('titlePrefix', e.target.value)} />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Title Accent</label>
                    <input className="ac-input" value={content.mission.titleAccent} onChange={e => setMission('titleAccent', e.target.value)} />
                  </div>
                </div>

                <ArrayEditor
                  title="Mission Paragraphs"
                  onAdd={() => setContent(c => ({ ...c, mission: { ...c.mission, paragraphs: [...c.mission.paragraphs, ''] } }))}
                >
                  {content.mission.paragraphs.map((paragraph, index) => (
                    <div className="ac-item" key={index}>
                      <div className="ac-item-top">
                        <div className="ac-item-title">Paragraph {index + 1}</div>
                        <button
                          className="btn-danger"
                          type="button"
                          onClick={() =>
                            setContent(c => ({
                              ...c,
                              mission: { ...c.mission, paragraphs: c.mission.paragraphs.filter((_, i) => i !== index) },
                            }))
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <textarea className="ac-textarea" value={paragraph} onChange={e => updateMissionParagraph(index, e.target.value)} />
                    </div>
                  ))}
                </ArrayEditor>

                <ArrayEditor
                  title="Featured Stats"
                  onAdd={() => setContent(c => ({ ...c, stats: [...c.stats, { ...emptyStat }] }))}
                >
                  {content.stats.map((stat, index) => (
                    <div className="ac-item" key={index}>
                      <div className="ac-item-top">
                        <div className="ac-item-title">Stat {index + 1}</div>
                        <button className="btn-danger" type="button" onClick={() => setContent(c => ({ ...c, stats: c.stats.filter((_, i) => i !== index) }))}>
                          Remove
                        </button>
                      </div>
                      <div className="ac-mini-grid">
                        <input className="ac-input" placeholder="Value (e.g. 50+)" value={stat.value} onChange={e => updateStat(index, 'value', e.target.value)} />
                        <input className="ac-input" placeholder="Label (e.g. Active Projects)" value={stat.label} onChange={e => updateStat(index, 'label', e.target.value)} />
                      </div>
                    </div>
                  ))}
                </ArrayEditor>
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: VALUES & CULTURE */}
        {activeTab === 'values' && (
          <div className="ac-panel">
            <section className="ac-section">
              <div className="ac-section-head">
                <div className="ac-section-title">Core Values & Pillars</div>
                <div className="ac-section-sub">Cards highlighting innovation, teamwork, and domain excellence</div>
              </div>
              <div className="ac-section-body">
                <ArrayEditor title="Value Cards" onAdd={() => setContent(c => ({ ...c, values: [...c.values, { ...emptyValue }] }))}>
                  {content.values.map((value, index) => (
                    <div className="ac-item" key={index}>
                      <div className="ac-item-top">
                        <div className="ac-item-title">Value {index + 1}</div>
                        <button className="btn-danger" type="button" onClick={() => setContent(c => ({ ...c, values: c.values.filter((_, i) => i !== index) }))}>
                          Remove
                        </button>
                      </div>
                      <div className="ac-row">
                        <input className="ac-input" placeholder="Icon (e.g. ◈)" value={value.icon} onChange={e => updateValue(index, 'icon', e.target.value)} />
                        <input className="ac-input" placeholder="Title" value={value.title} onChange={e => updateValue(index, 'title', e.target.value)} />
                      </div>
                      <textarea className="ac-textarea" placeholder="Description" value={value.desc} onChange={e => updateValue(index, 'desc', e.target.value)} />
                    </div>
                  ))}
                </ArrayEditor>
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="ac-panel">
            <section className="ac-section">
              <div className="ac-section-head">
                <div className="ac-section-title">Club History & Milestones</div>
                <div className="ac-section-sub">Chronological timeline of achievements and events</div>
              </div>
              <div className="ac-section-body">
                <div className="ac-field">
                  <label className="ac-label">Section Tag</label>
                  <input className="ac-input" value={content.timeline.tag} onChange={e => setTimeline('tag', e.target.value)} />
                </div>
                <div className="ac-row">
                  <div className="ac-field">
                    <label className="ac-label">Title Prefix</label>
                    <input className="ac-input" value={content.timeline.titlePrefix} onChange={e => setTimeline('titlePrefix', e.target.value)} />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Title Accent</label>
                    <input className="ac-input" value={content.timeline.titleAccent} onChange={e => setTimeline('titleAccent', e.target.value)} />
                  </div>
                </div>
                <ArrayEditor title="Timeline Milestones" onAdd={() => setContent(c => ({ ...c, timeline: { ...c.timeline, items: [...c.timeline.items, { ...emptyHistoryItem }] } }))}>
                  {content.timeline.items.map((item, index) => (
                    <div className="ac-item" key={index}>
                      <div className="ac-item-top">
                        <div className="ac-item-title">Milestone {index + 1}</div>
                        <button className="btn-danger" type="button" onClick={() => setContent(c => ({ ...c, timeline: { ...c.timeline, items: c.timeline.items.filter((_, i) => i !== index) } }))}>
                          Remove
                        </button>
                      </div>
                      <div className="ac-mini-grid">
                        <input className="ac-input" placeholder="Year" value={item.year} onChange={e => updateHistory(index, 'year', e.target.value)} />
                        <input className="ac-input" placeholder="Event Name" value={item.event} onChange={e => updateHistory(index, 'event', e.target.value)} />
                      </div>
                      <textarea className="ac-textarea" placeholder="Milestone details" value={item.detail ?? ''} onChange={e => updateHistory(index, 'detail', e.target.value)} />
                    </div>
                  ))}
                </ArrayEditor>
              </div>
            </section>
          </div>
        )}

        {/* TAB 5: PATRONS, FACULTY CONVENOR & COORDINATORS */}
        {activeTab === 'faculty' && (
          <div className="ac-panel">
            {/* Patrons Section */}
            <section className="ac-section">
              <div className="ac-section-head">
                <div>
                  <div className="ac-section-title">Chief Patrons</div>
                  <div className="ac-section-sub">Configure institutional patrons displayed on the About page</div>
                </div>
              </div>
              <div className="ac-section-body">
                <div className="ac-row g3">
                  <div className="ac-field">
                    <label className="ac-label">Patron Tag</label>
                    <input
                      className="ac-input"
                      value={content.faculty?.patronTag || ''}
                      onChange={e => updateFacultyMeta('patronTag', e.target.value)}
                      placeholder="e.g. ◈ Institutional Leadership"
                    />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Title Prefix</label>
                    <input
                      className="ac-input"
                      value={content.faculty?.patronTitlePrefix || ''}
                      onChange={e => updateFacultyMeta('patronTitlePrefix', e.target.value)}
                      placeholder="e.g. Chief"
                    />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Title Accent</label>
                    <input
                      className="ac-input"
                      value={content.faculty?.patronTitleAccent || ''}
                      onChange={e => updateFacultyMeta('patronTitleAccent', e.target.value)}
                      placeholder="e.g. Patrons"
                    />
                  </div>
                </div>

                <ArrayEditor
                  title="Chief Patrons"
                  onAdd={() =>
                    setContent(c => {
                      const faculty = c.faculty || DEFAULT_FACULTY_CONTENT;
                      return {
                        ...c,
                        faculty: { ...faculty, patrons: [...faculty.patrons, { ...emptyFacultyMember }] },
                      };
                    })
                  }
                >
                  {(content.faculty?.patrons || []).map((patron, index) => (
                    <div className="ac-item" key={index}>
                      <div className="ac-item-top">
                        <div className="ac-item-title">Patron {index + 1}</div>
                        <button
                          className="btn-danger"
                          type="button"
                          onClick={() =>
                            setContent(c => {
                              const faculty = c.faculty || DEFAULT_FACULTY_CONTENT;
                              return {
                                ...c,
                                faculty: { ...faculty, patrons: faculty.patrons.filter((_, i) => i !== index) },
                              };
                            })
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className="ac-row g3">
                        <div className="ac-field">
                          <label className="ac-label">Full Name</label>
                          <input
                            className="ac-input"
                            placeholder="e.g. Dr. Mariazeena Johnson"
                            value={patron.name}
                            onChange={e => updatePatron(index, 'name', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Designation / Role</label>
                          <input
                            className="ac-input"
                            placeholder="e.g. Chancellor"
                            value={patron.role}
                            onChange={e => updatePatron(index, 'role', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Department</label>
                          <input
                            className="ac-input"
                            placeholder="Optional"
                            value={patron.dept || ''}
                            onChange={e => updatePatron(index, 'dept', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="ac-row g3">
                        <div className="ac-field">
                          <label className="ac-label">Photo URL / Upload</label>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <input
                              className="ac-input"
                              placeholder="https://..."
                              value={patron.photo || ''}
                              onChange={e => updatePatron(index, 'photo', e.target.value)}
                            />
                            <label className="btn-secondary" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                              Upload
                              <input
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={e => handleFacultyPhotoUpload('patron', index, e)}
                              />
                            </label>
                          </div>
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Email Address (Optional)</label>
                          <input
                            className="ac-input"
                            placeholder="email@sathyabama.ac.in"
                            value={patron.email || ''}
                            onChange={e => updatePatron(index, 'email', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">LinkedIn (Optional)</label>
                          <input
                            className="ac-input"
                            placeholder="https://linkedin.com/in/..."
                            value={patron.linkedin || ''}
                            onChange={e => updatePatron(index, 'linkedin', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </ArrayEditor>
              </div>
            </section>

            {/* Convenor Section */}
            <section className="ac-section">
              <div className="ac-section-head">
                <div>
                  <div className="ac-section-title">Faculty Convenor</div>
                  <div className="ac-section-sub">Configure institutional convenor / leadership on About page</div>
                </div>
              </div>
              <div className="ac-section-body">
                <div className="ac-row g3">
                  <div className="ac-field">
                    <label className="ac-label">Convenor Tag</label>
                    <input
                      className="ac-input"
                      value={content.faculty?.convenorTag || ''}
                      onChange={e => updateFacultyMeta('convenorTag', e.target.value)}
                      placeholder="e.g. ◈ Institutional Leadership"
                    />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Title Prefix</label>
                    <input
                      className="ac-input"
                      value={content.faculty?.convenorTitlePrefix || ''}
                      onChange={e => updateFacultyMeta('convenorTitlePrefix', e.target.value)}
                      placeholder="e.g. Faculty"
                    />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Title Accent</label>
                    <input
                      className="ac-input"
                      value={content.faculty?.convenorTitleAccent || ''}
                      onChange={e => updateFacultyMeta('convenorTitleAccent', e.target.value)}
                      placeholder="e.g. Convenor"
                    />
                  </div>
                </div>

                <ArrayEditor
                  title="Faculty Convenors"
                  onAdd={() =>
                    setContent(c => {
                      const faculty = c.faculty || DEFAULT_FACULTY_CONTENT;
                      return {
                        ...c,
                        faculty: { ...faculty, convenors: [...faculty.convenors, { ...emptyFacultyMember }] },
                      };
                    })
                  }
                >
                  {(content.faculty?.convenors || []).map((convenor, index) => (
                    <div className="ac-item" key={index}>
                      <div className="ac-item-top">
                        <div className="ac-item-title">Convenor {index + 1}</div>
                        <button
                          className="btn-danger"
                          type="button"
                          onClick={() =>
                            setContent(c => {
                              const faculty = c.faculty || DEFAULT_FACULTY_CONTENT;
                              return {
                                ...c,
                                faculty: { ...faculty, convenors: faculty.convenors.filter((_, i) => i !== index) },
                              };
                            })
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className="ac-row g3">
                        <div className="ac-field">
                          <label className="ac-label">Full Name</label>
                          <input
                            className="ac-input"
                            placeholder="e.g. Dr. G. Sundar"
                            value={convenor.name}
                            onChange={e => updateConvenor(index, 'name', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Designation / Role</label>
                          <input
                            className="ac-input"
                            placeholder="e.g. Professor & Head"
                            value={convenor.role}
                            onChange={e => updateConvenor(index, 'role', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Department</label>
                          <input
                            className="ac-input"
                            placeholder="e.g. Dept. of Mechatronics & Automation"
                            value={convenor.dept || ''}
                            onChange={e => updateConvenor(index, 'dept', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="ac-row g3">
                        <div className="ac-field">
                          <label className="ac-label">Photo URL / Upload</label>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <input
                              className="ac-input"
                              placeholder="https://..."
                              value={convenor.photo || ''}
                              onChange={e => updateConvenor(index, 'photo', e.target.value)}
                            />
                            <label className="btn-secondary" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                              Upload
                              <input
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={e => handleFacultyPhotoUpload('convenor', index, e)}
                              />
                            </label>
                          </div>
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Email Address (Optional)</label>
                          <input
                            className="ac-input"
                            placeholder="email@sathyabama.ac.in"
                            value={convenor.email || ''}
                            onChange={e => updateConvenor(index, 'email', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">LinkedIn (Optional)</label>
                          <input
                            className="ac-input"
                            placeholder="https://linkedin.com/in/..."
                            value={convenor.linkedin || ''}
                            onChange={e => updateConvenor(index, 'linkedin', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </ArrayEditor>
              </div>
            </section>

            {/* Coordinators Section */}
            <section className="ac-section">
              <div className="ac-section-head">
                <div>
                  <div className="ac-section-title">Faculty Coordinators</div>
                  <div className="ac-section-sub">Configure faculty coordinators guiding student divisions</div>
                </div>
              </div>
              <div className="ac-section-body">
                <div className="ac-row">
                  <div className="ac-field">
                    <label className="ac-label">Title Prefix</label>
                    <input
                      className="ac-input"
                      value={content.faculty?.coordinatorsTitlePrefix || ''}
                      onChange={e => updateFacultyMeta('coordinatorsTitlePrefix', e.target.value)}
                      placeholder="e.g. Faculty"
                    />
                  </div>
                  <div className="ac-field">
                    <label className="ac-label">Title Accent</label>
                    <input
                      className="ac-input"
                      value={content.faculty?.coordinatorsTitleAccent || ''}
                      onChange={e => updateFacultyMeta('coordinatorsTitleAccent', e.target.value)}
                      placeholder="e.g. Coordinators"
                    />
                  </div>
                </div>

                <ArrayEditor
                  title="Faculty Coordinators List"
                  onAdd={() =>
                    setContent(c => {
                      const faculty = c.faculty || DEFAULT_FACULTY_CONTENT;
                      return {
                        ...c,
                        faculty: { ...faculty, coordinators: [...faculty.coordinators, { ...emptyFacultyMember }] },
                      };
                    })
                  }
                >
                  {(content.faculty?.coordinators || []).map((coord, index) => (
                    <div className="ac-item" key={index}>
                      <div className="ac-item-top">
                        <div className="ac-item-title">Coordinator {index + 1}</div>
                        <button
                          className="btn-danger"
                          type="button"
                          onClick={() =>
                            setContent(c => {
                              const faculty = c.faculty || DEFAULT_FACULTY_CONTENT;
                              return {
                                ...c,
                                faculty: { ...faculty, coordinators: faculty.coordinators.filter((_, i) => i !== index) },
                              };
                            })
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className="ac-row g3">
                        <div className="ac-field">
                          <label className="ac-label">Full Name</label>
                          <input
                            className="ac-input"
                            placeholder="e.g. Dr. S. Ramesh"
                            value={coord.name}
                            onChange={e => updateCoordinator(index, 'name', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Designation / Role</label>
                          <input
                            className="ac-input"
                            placeholder="e.g. Associate Professor"
                            value={coord.role}
                            onChange={e => updateCoordinator(index, 'role', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Department</label>
                          <input
                            className="ac-input"
                            placeholder="e.g. Dept. of Electronics & Communication"
                            value={coord.dept || ''}
                            onChange={e => updateCoordinator(index, 'dept', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="ac-row g3">
                        <div className="ac-field">
                          <label className="ac-label">Photo URL / Upload</label>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <input
                              className="ac-input"
                              placeholder="https://..."
                              value={coord.photo || ''}
                              onChange={e => updateCoordinator(index, 'photo', e.target.value)}
                            />
                            <label className="btn-secondary" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                              Upload
                              <input
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={e => handleFacultyPhotoUpload('coordinator', index, e)}
                              />
                            </label>
                          </div>
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">Email Address (Optional)</label>
                          <input
                            className="ac-input"
                            placeholder="email@sathyabama.ac.in"
                            value={coord.email || ''}
                            onChange={e => updateCoordinator(index, 'email', e.target.value)}
                          />
                        </div>
                        <div className="ac-field">
                          <label className="ac-label">LinkedIn (Optional)</label>
                          <input
                            className="ac-input"
                            placeholder="https://linkedin.com/in/..."
                            value={coord.linkedin || ''}
                            onChange={e => updateCoordinator(index, 'linkedin', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </ArrayEditor>
              </div>
            </section>
          </div>
        )}

        {/* TAB 6: TICKER MANAGER (EMBEDDED IN ABOUT CMS AS REQUESTED) */}
        {activeTab === 'ticker' && (
          <div className="ac-panel">
            <section className="ac-section">
              <div className="ac-section-head">
                <div>
                  <div className="ac-section-title">Live Website Ticker Manager</div>
                  <div className="ac-section-sub">Manage scrolling announcements, event alerts, top performers, and news</div>
                </div>
                <button
                  className="btn-primary"
                  onClick={() =>
                    setEditingTicker({
                      type: 'announcement',
                      title: '',
                      priority: 5,
                      desc: '',
                      link: '',
                      enabled: true,
                    })
                  }
                >
                  + Add Ticker Item
                </button>
              </div>
              <div className="ac-section-body">
                {/* Ticker Editor Modal / Form */}
                {editingTicker && (
                  <div style={{ background: 'rgba(1,2,8,.7)', border: '1px solid var(--accent)', borderRadius: 10, padding: '1.2rem' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--accent)', marginBottom: '1rem' }}>
                      {editingTicker._id ? 'Edit Ticker Item' : 'New Ticker Item'}
                    </div>
                    <div className="ac-row g3">
                      <div className="ac-field">
                        <label className="ac-label">Category</label>
                        <select
                          className="ac-select"
                          value={editingTicker.type || 'announcement'}
                          onChange={e => setEditingTicker({ ...editingTicker, type: e.target.value as TickerType })}
                        >
                          <option value="event">Event</option>
                          <option value="achievement">Achievement</option>
                          <option value="recruitment">Recruitment</option>
                          <option value="performer">Top Performer</option>
                          <option value="announcement">Announcement</option>
                          <option value="blog">Blog Highlight</option>
                        </select>
                      </div>
                      <div className="ac-field">
                        <label className="ac-label">Title</label>
                        <input
                          className="ac-input"
                          placeholder="e.g. ROBO-STORM 2026"
                          value={editingTicker.title || ''}
                          onChange={e => setEditingTicker({ ...editingTicker, title: e.target.value })}
                        />
                      </div>
                      <div className="ac-field">
                        <label className="ac-label">Priority (1 = Highest)</label>
                        <input
                          className="ac-input"
                          type="number"
                          min={1}
                          max={10}
                          value={editingTicker.priority ?? 5}
                          onChange={e => {
                            const raw = e.target.value;
                            setEditingTicker({
                              ...editingTicker,
                              priority: raw === '' ? undefined : Math.min(10, Math.max(1, Number(raw))),
                            });
                          }}
                        />
                      </div>
                      <div className="ac-field full">
                        <label className="ac-label">Short Description</label>
                        <input
                          className="ac-input"
                          placeholder="Brief text displayed in scrolling banner"
                          value={editingTicker.desc || ''}
                          onChange={e => setEditingTicker({ ...editingTicker, desc: e.target.value })}
                        />
                      </div>
                      <div className="ac-field">
                        <label className="ac-label">Link (Optional)</label>
                        <input
                          className="ac-input"
                          placeholder="https://..."
                          value={editingTicker.link || ''}
                          onChange={e => setEditingTicker({ ...editingTicker, link: e.target.value })}
                        />
                      </div>
                      <div className="ac-field">
                        <label className="ac-label">Status</label>
                        <select
                          className="ac-select"
                          value={editingTicker.enabled ? '1' : '0'}
                          onChange={e => setEditingTicker({ ...editingTicker, enabled: e.target.value === '1' })}
                        >
                          <option value="1">Enabled</option>
                          <option value="0">Disabled</option>
                        </select>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '.75rem', marginTop: '1rem' }}>
                      <button type="button" className="btn-primary" disabled={tickerBusy} onClick={handleSaveTicker}>
                        {tickerBusy ? 'Saving...' : 'Save Item'}
                      </button>
                      <button type="button" className="btn-secondary" disabled={tickerBusy} onClick={() => setEditingTicker(null)}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Ticker Items List Table */}
                {tickerLoading ? (
                  <Loader fullScreen={false} />
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table className="ticker-table">
                      <thead>
                        <tr>
                          <th>Prio</th>
                          <th>Category</th>
                          <th>Title & Description</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tickers.length === 0 ? (
                          <tr>
                            <td colSpan={5} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-dim)' }}>
                              No ticker announcements yet. Click "+ Add Ticker Item" to create one.
                            </td>
                          </tr>
                        ) : tickers.map(item => (
                          <tr key={item._id}>
                            <td>
                              <strong>#{item.priority}</strong>
                            </td>
                            <td>
                              <span className={`type-chip ${item.type}`}>{item.type}</span>
                            </td>
                            <td>
                              <div style={{ fontWeight: 700, color: '#fff' }}>{item.title}</div>
                              <div style={{ fontSize: '.78rem', color: 'var(--text-dim)' }}>{item.desc || 'No description'}</div>
                            </td>
                            <td>
                              <span className="status-badge" onClick={() => handleToggleTicker(item._id)}>
                                <span className={`status-dot ${item.enabled ? 'on' : 'off'}`}></span>
                                {item.enabled ? 'Enabled' : 'Disabled'}
                              </span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: '.5rem' }}>
                                <button className="btn-success" onClick={() => setEditingTicker(item)}>
                                  Edit
                                </button>
                                <button className="btn-danger" onClick={() => handleDeleteTicker(item._id)}>
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {/* TAB 6: LIVE PREVIEW */}
        {activeTab === 'preview' && (
          <div className="ac-panel">
            <section className="ac-section">
              <div className="ac-section-head">
                <div className="ac-section-title">Live Preview Card</div>
                <div className="ac-section-sub">A real-time snapshot of the configured About content</div>
              </div>
              <div className="ac-section-body">
                {content.hero.media[0] && (
                  <div className="ac-media-thumb" style={{ aspectRatio: '16/7' }}>
                    {content.hero.media[0].type === 'video' ? (
                      <video src={resolveMediaUrl(content.hero.media[0].src)} muted playsInline controls style={getMediaStyle(content.hero.media[0])} />
                    ) : (
                      <img src={resolveMediaUrl(content.hero.media[0].src)} alt="Preview" style={getMediaStyle(content.hero.media[0])} />
                    )}
                  </div>
                )}
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.7rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                  {content.hero.eyebrow}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 900, color: '#fff', textTransform: 'uppercase' }}>
                  {content.hero.titlePrefix} <span style={{ color: 'var(--accent)' }}>{content.hero.titleAccent}</span>
                </div>
                <p style={{ color: 'var(--text-dim)', lineHeight: 1.6 }}>{content.hero.description}</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
                  {content.stats.map((s, idx) => (
                    <div key={idx} style={{ background: 'rgba(1,2,8,.7)', border: '1px solid var(--border)', padding: '1rem', borderRadius: 8 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--accent)', fontWeight: 800 }}>{s.value || '--'}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--text-dim)' }}>{s.label || 'Label'}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  );
}

function uppercase(str?: string) {
  return (str || '').toUpperCase();
}

function ArrayEditor({ title, onAdd, addLabel = '+ Add', children }: { title: string; onAdd: () => void; addLabel?: string; children: ReactNode }) {
  return (
    <div className="ac-list">
      <div className="ac-item-top">
        <div className="ac-label" style={{ fontSize: '.78rem', color: '#fff', fontWeight: 700 }}>
          {title}
        </div>
        <button className="btn-secondary" type="button" onClick={onAdd}>
          {addLabel}
        </button>
      </div>
      {children}
    </div>
  );
}
