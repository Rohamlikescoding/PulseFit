/**
 * Client-side replacement for the old /api/exercises/animation route:
 * builds the animated fallback SVG in the browser and returns it as a data URI.
 */
const LEGACY_PREFIX = '/api/exercises/animation';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function createFallbackAnimatedSvg(exerciseName: string): string {
  const safeName = escapeXml((exerciseName || '').slice(0, 80));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0F172B" />
        <stop offset="100%" stop-color="#141D32" />
      </linearGradient>
      <linearGradient id="amber" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFAA00" />
        <stop offset="100%" stop-color="#F59E00" />
      </linearGradient>
    </defs>
    <rect width="600" height="400" fill="url(#bg)" rx="16" />
    <circle cx="300" cy="200" r="110" fill="none" stroke="#24324A" stroke-width="2" stroke-dasharray="6 6" />
    <g transform="translate(300, 200)">
      <animateTransform attributeName="transform" type="translate" values="300, 230; 300, 160; 300, 230" dur="2.4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" />
      <rect x="-70" y="-8" width="140" height="16" rx="4" fill="#94A3B8" />
      <rect x="-86" y="-45" width="18" height="90" rx="8" fill="url(#amber)" />
      <rect x="-104" y="-35" width="16" height="70" rx="6" fill="#D98200" />
      <rect x="68" y="-45" width="18" height="90" rx="8" fill="url(#amber)" />
      <rect x="88" y="-35" width="16" height="70" rx="6" fill="#D98200" />
      <line x1="-30" y1="-8" x2="-30" y2="8" stroke="#334155" stroke-width="3" />
      <line x1="-15" y1="-8" x2="-15" y2="8" stroke="#334155" stroke-width="3" />
      <line x1="0" y1="-8" x2="0" y2="8" stroke="#334155" stroke-width="3" />
      <line x1="15" y1="-8" x2="15" y2="8" stroke="#334155" stroke-width="3" />
      <line x1="30" y1="-8" x2="30" y2="8" stroke="#334155" stroke-width="3" />
    </g>
    <circle cx="300" cy="120" r="6" fill="#22C55E">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="1.2s" repeatCount="indefinite" />
      <animate attributeName="r" values="4;8;4" dur="1.2s" repeatCount="indefinite" />
    </circle>
    <text x="300" y="340" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" text-anchor="middle">${safeName || 'Form Demonstration'}</text>
    <text x="300" y="365" font-family="monospace" font-size="11" fill="#94A3B8" text-anchor="middle">Controlled Tempo · Full Range of Motion</text>
  </svg>`;
}

/** data: URI for an exercise's animated demonstration. */
export function animationUrl(id: string): string {
  const svg = createFallbackAnimatedSvg((id || '').replace(/[-_]/g, ' '));
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Old data (seed routines, persisted localStorage) stores `/api/exercises/animation?id=…`.
 * Resolve those to a data URI at render time; any other URL passes through untouched.
 */
export function resolveGifUrl(url?: string | null): string {
  if (!url) return '';
  if (!url.startsWith(LEGACY_PREFIX)) return url;
  const id = new URLSearchParams(url.split('?')[1] ?? '').get('id') ?? '';
  return animationUrl(id);
}
