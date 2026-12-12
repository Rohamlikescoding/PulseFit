/**
 * Client-side session model. There is no server on GitHub Pages, so the session
 * is a plain object kept in localStorage (see localAuth.ts). It is NOT a security
 * boundary: it only drives the UI. Swap for the Django session/JWT when it exists.
 */
export const SESSION_STORAGE_KEY = 'pf_session';
export const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8h

export type Role = 'user' | 'coach';

export interface Session {
  sub: string; // user id, or coach username
  role: Role;
  name: string;
  exp: number; // unix seconds
}

/** Only allow same-site relative redirects (prevents open-redirect via ?next=). */
export function safeNext(next: string | null | undefined, fallback = '/'): string {
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.includes('\\')) return fallback;
  return next;
}
