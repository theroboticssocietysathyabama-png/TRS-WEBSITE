import type {
  AboutContent,
  AboutFacultyContent,
  AboutHeroMediaItem,
  AboutHistoryItem,
  AboutStat,
  AboutValueItem,
  FacultyMember,
} from '../types';

export const ABOUT_CONTENT_KEY = 'trs_aboutContent';

const DEFAULT_STATS: AboutStat[] = [
  { value: '20+', label: 'Active Members' },
  { value: '2+', label: 'Projects Built' },
  { value: '0', label: 'Awards Won' },
  { value: '2', label: 'Years Active' },
  { value: '2', label: 'Workshops/Yr' },
];

const DEFAULT_HISTORY: AboutHistoryItem[] = [
  { year: '2024', event: 'Club Founded', detail: 'Started with 12 members and a single Arduino kit.' },
  { year: '2024', event: 'First Competition', detail: 'Competed in regional robotics olympiad.' },
  { year: '2024', event: 'National Winner', detail: 'Won Smart India Hackathon robotics track.' },
  { year: '2024', event: 'Semi-Finalists', detail: 'Robocon national semi-finals - best club result ever.' },
];

const DEFAULT_VALUES: AboutValueItem[] = [
  {
    icon: '◎',
    title: 'Precision',
    desc: 'We value precision in every detail, from the way we design and engineer systems to how we approach complex technical challenges.',
  },
  {
    icon: '◈',
    title: 'Collaboration',
    desc: 'We believe meaningful innovation is built through teamwork, shared knowledge, and the ability to bring different perspectives together.',
  },
  {
    icon: '▣',
    title: 'Learning',
    desc: 'We continuously learn, experiment, and adapt, turning every project, failure, and challenge into an opportunity to improve.',
  },
  {
    icon: '▲',
    title: 'Ambition',
    desc: 'We aim beyond what is possible today, challenging ourselves to build impactful technologies and shape the future of robotics and intelligent systems.',
  },
];

export const DEFAULT_FACULTY_CONTENT: AboutFacultyContent = {
  patronTag: '◈ Institutional Leadership',
  patronTitlePrefix: 'Chief',
  patronTitleAccent: 'Patrons',
  convenorTag: '◈ Institutional Leadership',
  convenorTitlePrefix: 'Faculty',
  convenorTitleAccent: 'Convenor',
  coordinatorsTitlePrefix: 'Faculty',
  coordinatorsTitleAccent: 'Coordinators',
  patrons: [
    {
      name: 'Dr. Mariazeena Johnson',
      role: 'Chancellor',
      photo: '',
      email: '',
      linkedin: '',
    },
    {
      name: 'Dr. Marie Johnson',
      role: 'President',
      photo: '',
      email: '',
      linkedin: '',
    },
    {
      name: 'Ms. Maria Catherine Johnson',
      role: 'Vice President',
      photo: '',
      email: '',
      linkedin: '',
    },
  ],
  convenors: [
    {
      name: 'Dr. SENENDURU SRINIVASALU',
      role: 'Head of the Department',
      dept: 'Department of Computer Science and Engineering Specialization',
      photo: '',
      email: 'convenor.trs@sathyabama.ac.in',
      linkedin: '',
    },
  ],
  coordinators: [
    {
      name: 'Dr.B. Sathiyaprasad',
      role: 'Assistant Professor',
      dept: 'Department of Computer Science and Engineering',
      photo: '',
      email: 'coordinator1.trs@sathyabama.ac.in',
      linkedin: '',
    },
  ],
};

export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  hero: {
    eyebrow: 'Est. 2024 · Sathyabama University',
    titlePrefix: 'We Are',
    titleAccent: 'TRS',
    description: "Chennai's premier student robotics club - building hardware, competing nationally, and pushing the edge of what undergraduates can engineer.",
    primaryButtonLabel: 'Meet the Team',
    primaryButtonTo: '#faculty-section',
    stats: [
      { value: '2024', label: 'Founded' },
      { value: '2', label: 'Years Active' },
    ],
    media: [
      {
        type: 'image',
        src: '/assets/backgrounds/sist-dome.jpg',
        title: 'Sathyabama Institute of Science and Technology',
        focalX: 50,
        focalY: 50,
        zoom: 1,
      },
    ],
    mediaTransition: 'fade',
  },
  mission: {
    tag: '◉ Core Directive',
    titlePrefix: 'Our',
    titleAccent: 'Mission',
    paragraphs: [
      'Our mission is to empower students to transform ideas into impactful technological solutions through robotics, artificial intelligence, and hands-on innovation. We strive to cultivate technical excellence, collaborative thinking, and practical problem-solving while creating an environment where students can research, experiment, and build technologies that shape tomorrow.',
    ],
  },
  stats: DEFAULT_STATS,
  values: DEFAULT_VALUES,
  timeline: {
    tag: '▶ Boot Log',
    titlePrefix: 'Club',
    titleAccent: 'History',
    items: DEFAULT_HISTORY,
  },
  faculty: DEFAULT_FACULTY_CONTENT,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function cleanStats(value: unknown, fallback: AboutStat[]): AboutStat[] {
  if (!Array.isArray(value)) return fallback;
  return value
    .map(item => isRecord(item) ? {
      value: String(item.value ?? '').trim(),
      label: String(item.label ?? '').trim(),
    } : null)
    .filter((item): item is AboutStat => Boolean(item && item.value !== '' && item.label !== ''));
}

function cleanValues(value: unknown, fallback: AboutValueItem[]): AboutValueItem[] {
  if (!Array.isArray(value)) return fallback;
  return value
    .map(item => isRecord(item) ? {
      icon: String(item.icon ?? '').trim() || '◈',
      title: String(item.title ?? '').trim(),
      desc: String(item.desc ?? '').trim(),
    } : null)
    .filter((item): item is AboutValueItem => Boolean(item?.title && item.desc));
}

function cleanHistory(value: unknown, fallback: AboutHistoryItem[]): AboutHistoryItem[] {
  if (!Array.isArray(value)) return fallback;
  return value
    .map<AboutHistoryItem | null>(item => {
      if (!isRecord(item)) return null;
      const detail = String(item.detail ?? '').trim();
      return {
        year: String(item.year ?? '').trim(),
        event: String(item.event ?? '').trim(),
        ...(detail ? { detail } : {}),
      };
    })
    .filter((item): item is AboutHistoryItem => Boolean(item?.year && item.event));
}

function cleanMedia(value: unknown, fallback: AboutHeroMediaItem[]): AboutHeroMediaItem[] {
  if (!Array.isArray(value)) return fallback;
  const media = value
    .map<AboutHeroMediaItem | null>(item => {
      if (!isRecord(item)) return null;
      const type = item.type === 'video' ? 'video' : 'image';
      const src = String(item.src ?? '').trim();
      const title = String(item.title ?? '').trim();
      if (!src || /^javascript:/i.test(src) || /^vbscript:/i.test(src)) return null;
      return {
        type,
        src,
        ...(title ? { title } : {}),
        focalX: typeof item.focalX === 'number' && Number.isFinite(item.focalX) ? item.focalX : 50,
        focalY: typeof item.focalY === 'number' && Number.isFinite(item.focalY) ? item.focalY : 50,
        zoom: typeof item.zoom === 'number' && Number.isFinite(item.zoom) ? item.zoom : 1,
      };
    })
    .filter((item): item is AboutHeroMediaItem => Boolean(item));
  return media.length ? media : fallback;
}

function cleanFacultyMembers(value: unknown, fallback: FacultyMember[]): FacultyMember[] {
  if (!Array.isArray(value)) return fallback;
  return value
    .map<FacultyMember | null>(item => {
      if (!isRecord(item)) return null;
      const name = String(item.name ?? '').trim();
      if (!name) return null;
      return {
        name,
        role: String(item.role ?? '').trim(),
        dept: item.dept ? String(item.dept).trim() : undefined,
        photo: item.photo ? String(item.photo).trim() : undefined,
        email: item.email ? String(item.email).trim() : undefined,
        linkedin: item.linkedin ? String(item.linkedin).trim() : undefined,
      };
    })
    .filter((item): item is FacultyMember => Boolean(item));
}

function cleanFaculty(value: unknown, fallback: AboutFacultyContent): AboutFacultyContent {
  if (!isRecord(value)) return fallback;
  return {
    patronTag: String(value.patronTag ?? fallback.patronTag),
    patronTitlePrefix: String(value.patronTitlePrefix ?? fallback.patronTitlePrefix),
    patronTitleAccent: String(value.patronTitleAccent ?? fallback.patronTitleAccent),
    convenorTag: String(value.convenorTag ?? fallback.convenorTag),
    convenorTitlePrefix: String(value.convenorTitlePrefix ?? fallback.convenorTitlePrefix),
    convenorTitleAccent: String(value.convenorTitleAccent ?? fallback.convenorTitleAccent),
    coordinatorsTitlePrefix: String(value.coordinatorsTitlePrefix ?? fallback.coordinatorsTitlePrefix),
    coordinatorsTitleAccent: String(value.coordinatorsTitleAccent ?? fallback.coordinatorsTitleAccent),
    patrons: cleanFacultyMembers(value.patrons, fallback.patrons),
    convenors: cleanFacultyMembers(value.convenors, fallback.convenors),
    coordinators: cleanFacultyMembers(value.coordinators, fallback.coordinators),
  };
}

export function normalizeAboutContent(value: unknown): AboutContent {
  if (!isRecord(value)) return DEFAULT_ABOUT_CONTENT;

  const hero = isRecord(value.hero) ? value.hero : {};
  const mission = isRecord(value.mission) ? value.mission : {};
  const timeline = isRecord(value.timeline) ? value.timeline : {};

  return {
    hero: {
      eyebrow: String(hero.eyebrow ?? DEFAULT_ABOUT_CONTENT.hero.eyebrow),
      titlePrefix: String(hero.titlePrefix ?? DEFAULT_ABOUT_CONTENT.hero.titlePrefix),
      titleAccent: String(hero.titleAccent ?? DEFAULT_ABOUT_CONTENT.hero.titleAccent),
      description: String(hero.description ?? DEFAULT_ABOUT_CONTENT.hero.description),
      primaryButtonLabel: String(hero.primaryButtonLabel ?? DEFAULT_ABOUT_CONTENT.hero.primaryButtonLabel),
      primaryButtonTo: String(hero.primaryButtonTo ?? DEFAULT_ABOUT_CONTENT.hero.primaryButtonTo),
      stats: cleanStats(hero.stats, DEFAULT_ABOUT_CONTENT.hero.stats).slice(0, 2), // Keep exactly 2 stats for minimal hero
      media: cleanMedia(hero.media, DEFAULT_ABOUT_CONTENT.hero.media),
      mediaTransition: hero.mediaTransition === 'slide' ? 'slide' : 'fade',
    },
    mission: {
      tag: String(mission.tag ?? DEFAULT_ABOUT_CONTENT.mission.tag),
      titlePrefix: String(mission.titlePrefix ?? DEFAULT_ABOUT_CONTENT.mission.titlePrefix),
      titleAccent: String(mission.titleAccent ?? DEFAULT_ABOUT_CONTENT.mission.titleAccent),
      paragraphs: Array.isArray(mission.paragraphs)
        ? mission.paragraphs.map(p => String(p).trim()).filter(Boolean)
        : DEFAULT_ABOUT_CONTENT.mission.paragraphs,
    },
    stats: cleanStats(value.stats, DEFAULT_ABOUT_CONTENT.stats),
    values: cleanValues(value.values, DEFAULT_ABOUT_CONTENT.values),
    timeline: {
      tag: String(timeline.tag ?? DEFAULT_ABOUT_CONTENT.timeline.tag),
      titlePrefix: String(timeline.titlePrefix ?? DEFAULT_ABOUT_CONTENT.timeline.titlePrefix),
      titleAccent: String(timeline.titleAccent ?? DEFAULT_ABOUT_CONTENT.timeline.titleAccent),
      items: cleanHistory(timeline.items, DEFAULT_ABOUT_CONTENT.timeline.items),
    },
    faculty: cleanFaculty(value.faculty, DEFAULT_FACULTY_CONTENT),
  };
}
