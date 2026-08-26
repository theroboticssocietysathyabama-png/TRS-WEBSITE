import type { TeamBackgroundConfig } from '../types';

export const TEAM_BACKGROUND_KEY = 'trs_teamBackground';

export const DEFAULT_TEAM_BACKGROUND: TeamBackgroundConfig = {
  enabled: true,
  imageUrl: '/assets/backgrounds/team-bg.jpg',
  positionHorizontal: 'center',
  positionVertical: '25%',
  position: 'center 25%',
  size: 'cover',
  repeat: 'no-repeat',
  overlayOpacity: 0.15,
  updatedAt: new Date().toISOString(),
};

export function normalizeTeamBackground(raw: unknown): TeamBackgroundConfig {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_TEAM_BACKGROUND };
  }
  const r = raw as Partial<TeamBackgroundConfig> & Record<string, any>;
  const posH = r.positionHorizontal || 'center';
  const posV = r.positionVertical || '25%';
  const pos = r.position || `${posH} ${posV}`;

  const resolvedImageUrl =
    typeof r.imageUrl === 'string' && r.imageUrl.trim()
      ? r.imageUrl.trim()
      : typeof r.backgroundImage?.url === 'string' && r.backgroundImage.url.trim()
      ? r.backgroundImage.url.trim()
      : DEFAULT_TEAM_BACKGROUND.imageUrl;

  return {
    page: r.page || 'team',
    backgroundImage: r.backgroundImage || {
      url: resolvedImageUrl,
      filename: 'team-bg.jpg',
      publicId: '',
      gridFsFileId: null,
    },
    enabled: typeof r.enabled === 'boolean' ? r.enabled : DEFAULT_TEAM_BACKGROUND.enabled,
    imageUrl: resolvedImageUrl,
    positionHorizontal: posH as TeamBackgroundConfig['positionHorizontal'],
    positionVertical: posV as TeamBackgroundConfig['positionVertical'],
    position: pos,
    size: (r.size === 'contain' || r.size === 'auto' || r.size === 'cover') ? r.size : 'cover',
    repeat: (r.repeat === 'repeat' || r.repeat === 'repeat-x' || r.repeat === 'repeat-y' || r.repeat === 'no-repeat') ? r.repeat : 'no-repeat',
    overlayOpacity: typeof r.overlayOpacity === 'number' ? Math.max(0, Math.min(1, r.overlayOpacity)) : DEFAULT_TEAM_BACKGROUND.overlayOpacity,
    updatedAt: r.updatedAt || new Date().toISOString(),
  };
}
