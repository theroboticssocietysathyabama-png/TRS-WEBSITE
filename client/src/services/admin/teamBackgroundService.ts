import axiosInstance, { UPLOAD_TIMEOUT_MS } from '../axiosInstance';
import { DEFAULT_TEAM_BACKGROUND, normalizeTeamBackground } from '../../content/teamBackgroundContent';
import type { TeamBackgroundConfig } from '../../types';

// GET /api/team-background - Public endpoint to retrieve active configuration from MongoDB
export async function fetchTeamBackground(): Promise<TeamBackgroundConfig> {
  try {
    let res;
    try {
      res = await axiosInstance.get('/team-background');
    } catch {
      res = await axiosInstance.get('/team/background');
    }
    if (res.data) {
      return normalizeTeamBackground(res.data);
    }
  } catch (err) {
    console.warn('fetchTeamBackground fallback:', (err as Error).message);
  }
  return { ...DEFAULT_TEAM_BACKGROUND };
}

// PUT /api/team-background - Save updated configuration to MongoDB (Admin protected)
export async function saveTeamBackground(config: TeamBackgroundConfig): Promise<TeamBackgroundConfig> {
  const normalized = normalizeTeamBackground({ ...config, updatedAt: new Date().toISOString() });
  let res;
  try {
    res = await axiosInstance.put('/team-background', normalized);
  } catch {
    res = await axiosInstance.put('/team/background', normalized);
  }
  return normalizeTeamBackground(res.data || normalized);
}

// POST /api/team-background/upload - Upload new image into MongoDB GridFS (Admin protected)
export async function uploadTeamBackgroundImage(file: File): Promise<TeamBackgroundConfig> {
  const formData = new FormData();
  formData.append('image', file);

  const res = await axiosInstance.post('/team-background/upload', formData, {
    timeout: UPLOAD_TIMEOUT_MS,
  });

  const returnedConfig = res.data?.config || res.data;
  return normalizeTeamBackground(returnedConfig);
}

// DELETE /api/team-background - Remove/disable custom background in MongoDB (Admin protected)
export async function removeTeamBackground(): Promise<TeamBackgroundConfig> {
  let res;
  try {
    res = await axiosInstance.delete('/team-background');
  } catch {
    res = await axiosInstance.delete('/team/background');
  }
  const returnedConfig = res.data?.config || { ...DEFAULT_TEAM_BACKGROUND, enabled: false };
  return normalizeTeamBackground(returnedConfig);
}

// POST /api/team-background/restore-default - Restore default configuration in MongoDB (Admin protected)
export async function restoreDefaultTeamBackground(): Promise<TeamBackgroundConfig> {
  let res;
  try {
    res = await axiosInstance.post('/team-background/restore-default');
  } catch {
    res = await axiosInstance.post('/team/background/restore-default');
  }
  const returnedConfig = res.data?.config || { ...DEFAULT_TEAM_BACKGROUND };
  return normalizeTeamBackground(returnedConfig);
}
