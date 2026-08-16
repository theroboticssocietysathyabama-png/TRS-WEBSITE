const apiBase = import.meta.env.VITE_API_BASE
  ? `${import.meta.env.VITE_API_BASE}/api`
  : '/api';

const apiOrigin = apiBase.endsWith('/api')
  ? apiBase.slice(0, -4)
  : apiBase;

export function resolveMediaUrl(src: string): string {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  if (src.startsWith('/api/')) return `${apiOrigin}${src}`;
  return src;
}
