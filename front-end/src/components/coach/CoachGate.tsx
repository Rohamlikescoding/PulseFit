'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CoachDashboard } from './CoachDashboard';
import { useAuthStore } from '../../store/authStore';

/**
 * Client-side guard for /coach (replaces middleware + server layout).
 * UI-only gating: on a static host the data is public anyway, and the dashboard is demo data.
 */
export function CoachGate() {
  const router = useRouter();
  const status = useAuthStore((s) => s.status);
  const session = useAuthStore((s) => s.session);
  const isCoach = session?.role === 'coach';

  useEffect(() => {
    if (status === 'ready' && !isCoach) router.replace('/login?role=coach&next=/coach');
  }, [status, isCoach, router]);

  if (status !== 'ready' || !session || session.role !== 'coach') {
    return (
      <div role="status" aria-live="polite" className="min-h-[40vh] flex items-center justify-center text-xs text-token-muted">
        در حال بررسی دسترسی…
      </div>
    );
  }
  return <CoachDashboard coachName={session.name} />;
}
