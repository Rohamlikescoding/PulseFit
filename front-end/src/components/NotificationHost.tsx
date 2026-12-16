'use client';

import React, { useMemo } from 'react';
import { formatDateIso, getTodaysWorkout } from '../lib/schedule';
import { useWorkoutStore } from '../store/workoutStore';
import { Notification } from './Notification';
import { useRouter } from 'next/navigation';
import { TabSection } from '../types/workout';

interface NotificationHostProps {
  onNavigateTab?: (tab: TabSection) => void;
}

export const NotificationHost: React.FC<NotificationHostProps> = ({ onNavigateTab }) => {
  const router = useRouter();
  const {
    routines,
    activeRoutineId,
    dismissedNotificationDates,
    dismissNotificationForDate,
    startSession,
    activeSession,
    sessionLogs,
    isHydrated,
  } = useWorkoutStore();

  const todayIso = useMemo(() => formatDateIso(new Date()), []);

  const activeRoutine = useMemo(() => {
    return routines.find((r) => r.id === activeRoutineId) || routines[0] || null;
  }, [routines, activeRoutineId]);

  const todaysWorkout = useMemo(() => {
    return getTodaysWorkout(activeRoutine, new Date());
  }, [activeRoutine]);

  // Check if today was already dismissed
  const isDismissedToday = dismissedNotificationDates.includes(todayIso);

  // Check if today's workout is already completed
  const isCompletedToday = useMemo(() => {
    return sessionLogs.some((log) => log.date === todayIso);
  }, [sessionLogs, todayIso]);

  // Don't show if no workout today, already dismissed, already completed, or user is already in session
  const shouldShow =
    isHydrated &&
    Boolean(todaysWorkout) &&
    !isDismissedToday &&
    !isCompletedToday &&
    !activeSession;

  if (!shouldShow || !todaysWorkout || !activeRoutine) {
    return null;
  }

  const handleOpen = () => {
    startSession(activeRoutine.id, todaysWorkout.weekday);
    if (onNavigateTab) {
      onNavigateTab('workouts');
    } else {
      router.push('/workouts');
    }
  };

  const handleDismiss = () => {
    dismissNotificationForDate(todayIso);
  };

  return (
    <aside
      aria-label="اعلان‌های تمرین"
      className="fixed bottom-24 end-4 start-4 z-50 pointer-events-auto sm:static sm:mx-auto sm:mb-0 sm:w-full sm:max-w-3xl sm:px-8 sm:pt-4"
    >
      <Notification
        title="امروز روز تمرینه!"
        message={`«${todaysWorkout.name}» در برنامهٔ فعالتون (${activeRoutine.name}) برای امروز تعیین شده. تمرین امروز را باز کنم؟`}
        actions={[
          {
            label: 'باز کردن تمرین',
            onClick: handleOpen,
            variant: 'primary',
          },
          {
            label: 'بعداً',
            onClick: handleDismiss,
            variant: 'outline',
          },
        ]}
        onClose={handleDismiss}
      />
    </aside>
  );
};
