function getApiOrigin(): string {
  const envUrl = (import.meta.env.VITE_API_BASE || import.meta.env.VITE_API_URL || '').trim();
  if (!envUrl) return '';
  return envUrl.replace(/\/+$/, '').replace(/\/api\/?$/, '');
}

const apiOrigin = getApiOrigin();

export function resolveMediaUrl(src: string): string {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  if (src.startsWith('/api/')) return `${apiOrigin}${src}`;
  return src;
}
