import { formatDateIso } from '../lib/schedule';
import { Routine, SessionLog, Settings } from '../types/workout';

export const DEFAULT_SETTINGS: Settings = {
  weightUnit: 'kg',
  defaultLoopDuration: 60,
  theme: 'dark',
};

export const INITIAL_ROUTINE: Routine = {
  id: 'routine-hypertrophy-split',
  name: 'قدرت و حجم‌دهی، ۴ روزه',
  daysPerWeek: 4,
  createdAt: '2026-08-01T08:00:00.000Z',
  days: [
    {
      weekday: 6, // Saturday
      name: 'قدرت بالاتنه (سینه و پشت)',
      exercises: [
        {
          exerciseId: 'db-bench-press',
          name: 'پرس سینه با دمبل',
          gifUrl: '/api/exercises/animation?id=db-bench-press',
          targetSets: 4,
        },
        {
          exerciseId: 'db-bent-over-row',
          name: 'پارو خم با دمبل',
          gifUrl: '/api/exercises/animation?id=db-bent-over-row',
          targetSets: 4,
        },
        {
          exerciseId: 'db-overhead-press',
          name: 'پرس سرشانه نشسته با دمبل',
          gifUrl: '/api/exercises/animation?id=db-overhead-press',
          targetSets: 3,
        },
        {
          exerciseId: 'db-bicep-curl',
          name: 'جلو بازو با دمبل',
          gifUrl: '/api/exercises/animation?id=db-bicep-curl',
          targetSets: 3,
        },
      ],
    },
    {
      weekday: 1, // Monday
      name: 'پایین‌تنه و میان‌تنه',
      exercises: [
        {
          exerciseId: 'db-goblet-squat',
          name: 'اسکوات گابلت',
          gifUrl: '/api/exercises/animation?id=db-goblet-squat',
          targetSets: 4,
        },
        {
          exerciseId: 'db-romanian-deadlift',
          name: 'ددلیفت رومانیایی با دمبل',
          gifUrl: '/api/exercises/animation?id=db-romanian-deadlift',
          targetSets: 4,
        },
        {
          exerciseId: 'db-walking-lunge',
          name: 'لانژ راه‌رفتنی با دمبل',
          gifUrl: '/api/exercises/animation?id=db-walking-lunge',
          targetSets: 3,
        },
        {
          exerciseId: 'db-russian-twist',
          name: 'چرخش روسی با وزنه',
          gifUrl: '/api/exercises/animation?id=db-russian-twist',
          targetSets: 3,
        },
      ],
    },
    {
      weekday: 3, // Wednesday
      name: 'حجم‌دهی فشاری و شانه',
      exercises: [
        {
          exerciseId: 'db-incline-bench-press',
          name: 'پرس بالاسینه با دمبل',
          gifUrl: '/api/exercises/animation?id=db-incline-bench-press',
          targetSets: 4,
        },
        {
          exerciseId: 'db-lateral-raise',
          name: 'نشر جانب با دمبل',
          gifUrl: '/api/exercises/animation?id=db-lateral-raise',
          targetSets: 4,
        },
        {
          exerciseId: 'db-tricep-overhead-extension',
          name: 'پشت بازو بالای سر با دمبل',
          gifUrl: '/api/exercises/animation?id=db-overhead-press',
          targetSets: 3,
        },
      ],
    },
    {
      weekday: 4, // Thursday
      name: 'حجم‌دهی کششی و زنجیرهٔ پشتی',
      exercises: [
        {
          exerciseId: 'db-single-arm-row',
          name: 'پارو تک‌دست با دمبل',
          gifUrl: '/api/exercises/animation?id=db-single-arm-row',
          targetSets: 4,
        },
        {
          exerciseId: 'db-bulgarian-split-squat',
          name: 'اسکوات بلغاری',
          gifUrl: '/api/exercises/animation?id=db-goblet-squat',
          targetSets: 3,
        },
        {
          exerciseId: 'db-hammer-curl',
          name: 'جلو بازو چکشی با دمبل',
          gifUrl: '/api/exercises/animation?id=db-hammer-curl',
          targetSets: 3,
        },
      ],
    },
  ],
};

/**
 * Generate initial realistic historical session logs for the past 60 days
 * so heatmaps, charts, and streaks look lively and authentic immediately.
 */
export function generateInitialSessionLogs(): SessionLog[] {
  const logs: SessionLog[] = [];
  const baseDate = new Date(); // relative to today
  const routine = INITIAL_ROUTINE;

  // Let's create logs for the past 8 weeks on scheduled days (Sat 6, Mon 1, Wed 3, Thu 4; Friday is the weekend)
  for (let daysAgo = 56; daysAgo >= 1; daysAgo--) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() - daysAgo);
    const weekday = d.getDay();

    const matchingDay = routine.days.find((day) => day.weekday === weekday);
    if (!matchingDay) continue;

    // Simulate progressive overload weight over weeks
    const weekFactor = Math.floor((56 - daysAgo) / 7);
    const dateStr = formatDateIso(d);

    logs.push({
      id: `seed-log-${dateStr}`,
      routineId: routine.id,
      routineName: routine.name,
      workoutDayName: matchingDay.name,
      date: dateStr,
      completedAt: `${dateStr}T17:45:00.000Z`,
      exercises: matchingDay.exercises.map((ex) => {
        let baseWeight = 16;
        if (ex.exerciseId.includes('squat') || ex.exerciseId.includes('deadlift')) baseWeight = 24;
        if (ex.exerciseId.includes('raise') || ex.exerciseId.includes('curl')) baseWeight = 10;
        const currentWeight = baseWeight + Math.min(weekFactor * 1.5, 8);

        return {
          exerciseId: ex.exerciseId,
          name: ex.name,
          sets: Array.from({ length: ex.targetSets }).map((_, sIdx) => ({
            reps: 10 + (sIdx % 2 === 0 ? 2 : 0),
            weight: currentWeight,
          })),
        };
      }),
    });
  }

  return logs;
}
