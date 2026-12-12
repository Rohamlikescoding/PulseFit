'use client';

import React, { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LoginView } from './LoginView';
import { useAuthStore } from '../../store/authStore';
import { safeNext } from '../../lib/auth/session';

/** Client-side replacement for the old server-rendered login page (reads ?role & ?next in the browser). */
export function LoginRoute() {
  const params = useSearchParams();
  const router = useRouter();
  const status = useAuthStore((s) => s.status);
  const session = useAuthStore((s) => s.session);

  const initialRole = params.get('role') === 'coach' ? 'coach' : 'user';
  const next = safeNext(params.get('next'), '/');

  // Already signed in as the requested role -> skip the form.
  useEffect(() => {
    if (status !== 'ready' || !session) return;
    if (session.role === 'coach' && initialRole === 'coach') router.replace(next.startsWith('/coach') ? next : '/coach');
    if (session.role === 'user' && initialRole === 'user') router.replace(next.startsWith('/coach') ? '/' : next);
  }, [status, session, initialRole, next, router]);

  return <LoginView initialRole={initialRole} next={next} />;
}
