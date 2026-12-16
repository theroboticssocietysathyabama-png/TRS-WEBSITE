export const TEAMS = {
  ADMIN: 'Admin',
  TECHNICAL: 'Technical',
  RESEARCH_DEVELOPMENT: 'Research and Development',
  MANAGEMENT: 'Management',
  DESIGN_MEDIA: 'Design & Media',
  LOGISTICS: 'Logistics',
} as const;

export const OFFICIAL_TEAMS = [
  TEAMS.ADMIN,
  TEAMS.TECHNICAL,
  TEAMS.RESEARCH_DEVELOPMENT,
  TEAMS.MANAGEMENT,
  TEAMS.DESIGN_MEDIA,
  TEAMS.LOGISTICS,
] as const;

export type OfficialTeam = typeof OFFICIAL_TEAMS[number];

export function isValidTeam(val: unknown): val is OfficialTeam {
  if (typeof val !== 'string') return false;
  return OFFICIAL_TEAMS.includes(val as OfficialTeam);
}

export function tryNormalizeTeam(val?: unknown): OfficialTeam | null {
  if (typeof val !== 'string' || !val.trim()) return null;
  const clean = val.trim().toLowerCase().replace(/\s+/g, ' ');
  if (clean === 'admin') return TEAMS.ADMIN;
  if (
    clean === 'research and development' ||
    clean === 'research & development' ||
    clean === 'r&d' ||
    clean === 'r & d' ||
    clean === 'rnd' ||
    /^technical\s*[-–—]?\s*(research\s*(and|&)\s*development|r\s*&\s*d)$/.test(clean)
  ) {
    return TEAMS.RESEARCH_DEVELOPMENT;
  }
  if (clean === 'technical' || clean === 'hardware' || clean === 'tech') return TEAMS.TECHNICAL;
  if (clean === 'management' || clean === 'events' || clean === 'mgmt') return TEAMS.MANAGEMENT;
  if (clean === 'design & media' || clean === 'design and media' || clean === 'design' || clean === 'media') return TEAMS.DESIGN_MEDIA;
  if (clean === 'logistics' || clean === 'logistic') return TEAMS.LOGISTICS;
  return null;
}

export function normalizeTeam(val?: unknown): OfficialTeam {
  return tryNormalizeTeam(val) ?? TEAMS.TECHNICAL;
}

// Aliases for seamless compatibility
export const normalizeTeamDivision = normalizeTeam;
export const normalizeDivision = normalizeTeam;
