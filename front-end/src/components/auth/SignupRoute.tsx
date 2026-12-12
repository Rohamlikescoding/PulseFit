'use client';

import React, { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SignupStepper } from './SignupStepper';
import { useAuthStore } from '../../store/authStore';
import { safeNext } from '../../lib/auth/session';

export function SignupRoute() {
  const params = useSearchParams();
  const router = useRouter();
  const status = useAuthStore((s) => s.status);
  const session = useAuthStore((s) => s.session);

  useEffect(() => {
    if (status === 'ready' && session?.role === 'user') router.replace('/');
  }, [status, session, router]);

  return <SignupStepper next={safeNext(params.get('next'), '/')} />;
}
