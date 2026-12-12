/** Prefix for plain <a href> / asset URLs (next/link and next/router add it automatically). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const withBase = (path: string) => `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
