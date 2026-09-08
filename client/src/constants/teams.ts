export const TEAMS = {
  ADMIN: 'Admin',
  TECHNICAL: 'Technical',
  MANAGEMENT: 'Management',
  DESIGN_MEDIA: 'Design & Media',
  LOGISTICS: 'Logistics',
} as const;

export const OFFICIAL_TEAMS = [
  TEAMS.ADMIN,
  TEAMS.TECHNICAL,
  TEAMS.MANAGEMENT,
  TEAMS.DESIGN_MEDIA,
  TEAMS.LOGISTICS,
] as const;

export type OfficialTeam = typeof OFFICIAL_TEAMS[number];

export function isValidTeam(val: unknown): val is OfficialTeam {
  if (typeof val !== 'string') return false;
  return OFFICIAL_TEAMS.includes(val as OfficialTeam);
}

export function normalizeTeam(val?: unknown): OfficialTeam {
  if (typeof val !== 'string' || !val.trim()) return TEAMS.TECHNICAL;
  const clean = val.trim().toLowerCase();
  if (clean === 'admin') return TEAMS.ADMIN;
  if (clean === 'technical' || clean === 'hardware' || clean === 'tech') return TEAMS.TECHNICAL;
  if (clean === 'management' || clean === 'events' || clean === 'mgmt') return TEAMS.MANAGEMENT;
  if (clean === 'design & media' || clean === 'design and media' || clean === 'design' || clean === 'media') return TEAMS.DESIGN_MEDIA;
  if (clean === 'logistics' || clean === 'logistic') return TEAMS.LOGISTICS;
  return TEAMS.TECHNICAL;
}

// Aliases for seamless compatibility
export const normalizeTeamDivision = normalizeTeam;
export const normalizeDivision = normalizeTeam;
