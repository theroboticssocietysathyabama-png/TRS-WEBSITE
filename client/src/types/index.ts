export interface TeamMember {
  _id: string;
  name: string;
  role?: string;
  division?: string;
  team?: string;
  dept?: string;
  year?: string;
  skills: string[];
  linkedin?: string;
  instagram?: string;
  github?: string;
  cardColor?: string;
  featured?: boolean;
  photo?: string;
}

export interface BlogPost {
  _id: string;
  id?: string;
  title: string;
  excerpt?: string;
  author?: string;
  date?: string;
  tag?: string;
  category?: string;
  content?: string;
  body?: string;
  photo?: string;
}

export interface EventCoordinator {
  _id?: string;
  memberId?: string;
  name?: string;
  role?: string;
  phone?: string;
  email?: string;
  photo?: string;
  division?: string;
  team?: string;
}

export interface ClubEvent {
  _id: string;
  title: string;
  type?: string;
  category?: string;
  desc?: string;
  description?: string;
  date?: string;
  time?: string;
  venue?: string;
  location?: string;
  seats?: string;
  status?: 'upcoming' | 'live' | 'completed';
  regLink?: string;
  regClosed?: boolean;
  photo?: string;
  coordinators?: EventCoordinator[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  type?: string;
  caption?: string;
}

export interface GalleryEvent {
  _id: string;
  name: string;
  date?: string;
  desc?: string;
  photos: GalleryPhoto[];
}

export interface Badge {
  name: string;
  type: string;
  date?: string;
}

export interface TickerItem {
  id: string;
  type: string;
  title: string;
  desc?: string;
  link?: string;
  priority?: number;
  expiry?: string;
  enabled?: boolean;
}

export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutHistoryItem {
  year: string;
  event: string;
  detail?: string;
}

export interface AboutValueItem {
  icon: string;
  title: string;
  desc: string;
}

export interface AboutHeroContent {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  primaryButtonLabel: string;
  primaryButtonTo: string;
  stats: AboutStat[];
  media: AboutHeroMediaItem[];
  mediaTransition: 'fade' | 'slide';
}

export interface AboutMissionContent {
  tag: string;
  titlePrefix: string;
  titleAccent: string;
  paragraphs: string[];
}

export interface AboutTimelineContent {
  tag: string;
  titlePrefix: string;
  titleAccent: string;
  items: AboutHistoryItem[];
}

export interface FacultyMember {
  name: string;
  role: string;
  dept?: string;
  photo?: string;
  email?: string;
  linkedin?: string;
}

export interface AboutFacultyContent {
  patronTag?: string;
  patronTitlePrefix?: string;
  patronTitleAccent?: string;
  convenorTag?: string;
  convenorTitlePrefix?: string;
  convenorTitleAccent?: string;
  coordinatorsTitlePrefix?: string;
  coordinatorsTitleAccent?: string;
  patrons: FacultyMember[];
  convenors: FacultyMember[];
  coordinators: FacultyMember[];
}

export interface AboutContent {
  hero: AboutHeroContent;
  mission: AboutMissionContent;
  stats: AboutStat[];
  values: AboutValueItem[];
  timeline: AboutTimelineContent;
  faculty?: AboutFacultyContent;
}

export interface AboutHeroMediaItem {
  type: 'image' | 'video';
  src: string;
  title?: string;
  focalX?: number;
  focalY?: number;
  zoom?: number;
}

export interface TeamBackgroundImage {
  url?: string;
  filename?: string;
  publicId?: string;
  gridFsFileId?: string | null;
  contentType?: string;
  size?: number;
}

export interface TeamBackgroundConfig {
  page?: string;
  backgroundImage?: TeamBackgroundImage;
  enabled: boolean;
  imageUrl: string;
  positionHorizontal: 'center' | 'left' | 'right' | '25%' | '50%' | '75%' | string;
  positionVertical: 'center' | 'top' | 'bottom' | '15%' | '25%' | '35%' | '50%' | string;
  position?: string;
  size: 'cover' | 'contain' | 'auto' | string;
  repeat: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y' | string;
  overlayOpacity: number;
  desktopFocalX?: number;
  mobileFocalX?: number;
  desktopHeight?: 'compact' | 'normal' | 'large';
  mobileHeight?: 'compact' | 'normal' | 'large';
  updatedAt?: string;
}

export interface AdminUser {
  email: string;
  name: string;
  role?: 'superadmin' | 'admin' | 'editor' | 'viewer' | 'user';
}

export interface LoginPayload {
  email: string;
  password: string;
}
