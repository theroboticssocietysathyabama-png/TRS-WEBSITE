export interface BlogCoverConfig {
  src: string;
  fit: 'cover' | 'contain';
  position: 'center' | 'top' | 'bottom' | 'left' | 'right';
  alt: string;
}

export const DEFAULT_BLOG_COVER: BlogCoverConfig = {
  src: '',
  fit: 'cover',
  position: 'center',
  alt: '',
};

export function parseBlogCover(val?: string, fallbackAlt: string = ''): BlogCoverConfig {
  if (!val || typeof val !== 'string' || !val.trim()) {
    return { ...DEFAULT_BLOG_COVER, alt: fallbackAlt };
  }

  const trimmed = val.trim();
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === 'object') {
        return {
          src: parsed.src || '',
          fit: parsed.fit === 'contain' ? 'contain' : 'cover',
          position: ['center', 'top', 'bottom', 'left', 'right'].includes(parsed.position)
            ? parsed.position
            : 'center',
          alt: typeof parsed.alt === 'string' ? parsed.alt : fallbackAlt,
        };
      }
    } catch {
      // Not JSON, continue to raw string return
    }
  }

  return {
    src: trimmed,
    fit: 'cover',
    position: 'center',
    alt: fallbackAlt,
  };
}

export function serializeBlogCover(config: Partial<BlogCoverConfig>): string {
  if (!config.src) return '';
  return JSON.stringify({
    src: config.src,
    fit: config.fit === 'contain' ? 'contain' : 'cover',
    position: config.position || 'center',
    alt: config.alt || '',
  });
}
