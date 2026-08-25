import axiosInstance from '../axiosInstance';
import { fetchSiteData, putSiteData, deleteSiteData } from '../website/websiteService';
import { TEAM_BACKGROUND_KEY, DEFAULT_TEAM_BACKGROUND, normalizeTeamBackground } from '../../content/teamBackgroundContent';
import type { TeamBackgroundConfig } from '../../types';

export async function fetchTeamBackground(): Promise<TeamBackgroundConfig> {
  try {
    const res = await axiosInstance.get('/site-data/' + encodeURIComponent(TEAM_BACKGROUND_KEY));
    if (res.data && res.data.value) {
      return normalizeTeamBackground(res.data.value);
    }
  } catch {
    try {
      const all = await fetchSiteData();
      if (all && all[TEAM_BACKGROUND_KEY]) {
        return normalizeTeamBackground(all[TEAM_BACKGROUND_KEY]);
      }
    } catch {
      // Return default
    }
  }
  return { ...DEFAULT_TEAM_BACKGROUND };
}

export async function saveTeamBackground(config: TeamBackgroundConfig): Promise<TeamBackgroundConfig> {
  const normalized = normalizeTeamBackground({ ...config, updatedAt: new Date().toISOString() });
  await putSiteData(TEAM_BACKGROUND_KEY, normalized);
  return normalized;
}

export async function removeTeamBackground(): Promise<void> {
  try {
    await deleteSiteData(TEAM_BACKGROUND_KEY);
  } catch {
    await putSiteData(TEAM_BACKGROUND_KEY, { ...DEFAULT_TEAM_BACKGROUND, enabled: false });
  }
}

export async function restoreDefaultTeamBackground(): Promise<TeamBackgroundConfig> {
  const resetConfig = { ...DEFAULT_TEAM_BACKGROUND, updatedAt: new Date().toISOString() };
  await putSiteData(TEAM_BACKGROUND_KEY, resetConfig);
  return resetConfig;
}
