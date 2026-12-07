import { getBaseUrl } from './axiosInstance';

function getApiOrigin(): string {
  const baseUrl = getBaseUrl().trim();
  if (!baseUrl || baseUrl.startsWith('/')) return '';
  return baseUrl.replace(/\/+$/, '').replace(/\/api\/?$/, '');
}

const apiOrigin = getApiOrigin();

export function resolveMediaUrl(src: string): string {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  if (src.startsWith('/api/')) return `${apiOrigin}${src}`;
  return src;
}
