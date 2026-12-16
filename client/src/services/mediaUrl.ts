import { getBaseUrl } from './axiosInstance';

function getApiOrigin(): string {
  const baseUrl = getBaseUrl().trim();
  if (!baseUrl || baseUrl.startsWith('/')) return '';
  return baseUrl.replace(/\/+$/, '').replace(/\/api\/?$/, '');
}

const apiOrigin = getApiOrigin();

export function parsePhotoSrc(val?: string): string {
  if (!val) return '';
  try {
    const parsed = JSON.parse(val) as { src?: unknown };
    if (parsed && typeof parsed.src === 'string') return parsed.src;
  } catch {
    // Plain URL, relative path, or data URL
  }
  return val;
}

export function resolveMediaUrl(src: string): string {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  if (src.startsWith('/api/')) return `${apiOrigin}${src}`;
  return src;
}
