"use client";

import React, { useMemo, useState } from "react";
import {
  computeStreak,
  formatDisplayDate,
  getNextWorkout,
  getTodaysWorkout,
  WEEKDAY_NAMES,
} from "../../lib/schedule";
import { useWorkoutStore } from "../../store/workoutStore";
import { TabSection } from "../../types/workout";
import {
  fa,
  faNumber,
  relativeDayLabel,
  weightUnitLabel,
} from "../../lib/fa";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Clock,
  Dumbbell,
  Play,
  RotateCcw,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { MainViewSkeleton } from "../skeleton/PageSkeleton";
import { ExerciseDetailModal } from "../ExerciseDetailModal";
import HeroBanner from "../HeroBanner";
import { prefetchExerciseDetail } from "../../lib/queryClient";
import {
  BarsIcon,
  CheckCircleIcon,
  FlameIcon,
  StatCard,
} from "../StatCard";

interface MainViewProps {
  onNavigateTab?: (tab: TabSection) => void;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export const MainView: React.FC<MainViewProps> = ({
  onNavigateTab,
  isLoading = false,
  error = null,
  onRetry,
}) => {
  const router = useRouter();
  const navigateTo = (tab: TabSection) => {
    if (onNavigateTab) {
      onNavigateTab(tab);
    } else {
      const map: Record<TabSection, string> = {
        main: "/",
        workouts: "/workouts",
        timer: "/timer",
        dashboard: "/dashboard",
      };
      router.push(map[tab] || "/");
    }
  };
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(
    null,
  );
  const {
    routines,
    activeRoutineId,
    sessionLogs,
    settings,
    startSession,
    activeSession,
    isHydrated,
  } = useWorkoutStore();

  const activeRoutine = useMemo(() => {
    return (
      routines.find((r) => r.id === activeRoutineId) || routines[0] || null
    );
  }, [routines, activeRoutineId]);

  const streak = useMemo(() => {
    return computeStreak(sessionLogs, activeRoutine, new Date());
  }, [sessionLogs, activeRoutine]);

  const todaysWorkout = useMemo(() => {
    return getTodaysWorkout(activeRoutine, new Date());
  }, [activeRoutine]);

  const nextWorkout = useMemo(() => {
    return getNextWorkout(activeRoutine, new Date());
  }, [activeRoutine]);

  const lastUsedRoutine = useMemo(() => {
    if (sessionLogs.length > 0) {
      const latestLog = sessionLogs[0];
      const match = routines.find((r) => r.id === latestLog.routineId);
      if (match) return match;
    }
    return activeRoutine;
  }, [sessionLogs, routines, activeRoutine]);

  const lastSessionLog = sessionLogs[0] || null;

  const totalLifetimeVolume = useMemo(() => {
    return sessionLogs.reduce((acc, log) => {
      return (
        acc +
        (log.exercises || []).reduce(
          (exAcc, ex) =>
            exAcc +
            (ex.sets || []).reduce(
              (sAcc, s) => sAcc + (s.reps || 0) * (s.weight || 0),
              0,
            ),
          0,
        )
      );
    }, 0);
  }, [sessionLogs]);

  const handleStartToday = () => {
    if (!activeRoutine || !todaysWorkout) return;
    startSession(activeRoutine.id, todaysWorkout.weekday);
    navigateTo("workouts");
  };

  // Early return must stay below every hook (Rules of Hooks).
  if (isLoading || !isHydrated) {
    return <MainViewSkeleton />;
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      {error && (
        <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-[color:var(--color-error)] bg-[color:var(--color-error-container)]/10 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 text-[color:var(--color-error)]" />
            <span className="text-sm font-medium text-[color:var(--color-error)]">
              {error}
            </span>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[color:var(--color-error)] px-3.5 text-xs font-semibold text-[color:var(--color-error)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>تلاش دوباره</span>
            </button>
          )}
        </div>
      )}

      {/* Screen head: the day, once. */}
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h1 className="text-base font-semibold text-token-secondary">
          تمرین آگاهانه
        </h1>
        <p className="text-sm text-token-muted tabular-nums">
          {formatDisplayDate(new Date())}
        </p>
      </header>

      {/* Welcome hero: greeting, athlete artwork and pulse mark. */}
      <HeroBanner className="mt-4" />

      {/* The screen's one raised surface: today's session. */}
      <section
        aria-labelledby="today-heading"
        className="card-token mt-4 p-5 sm:p-7"
      >
        {todaysWorkout ? (
          <div>
            <h2
              id="today-heading"
              className="text-2xl font-bold text-token-primary sm:text-3xl"
            >
              {todaysWorkout.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-token-secondary">
              <span>
                برنامه:{" "}
                <strong className="font-semibold text-token-primary">
                  {activeRoutine?.name}
                </strong>
              </span>
              <span className="tabular-nums">
                {faNumber(todaysWorkout.exercises.length)} حرکت
              </span>
            </div>

            <ul className="mt-5 border-t border-token">
              {todaysWorkout.exercises.map((ex, i) => (
                <li key={i} className="border-b border-token">
                  <button
                    type="button"
                    onClick={() => setSelectedExerciseId(ex.exerciseId)}
                    onMouseEnter={() => prefetchExerciseDetail(ex.exerciseId)}
                    onFocus={() => prefetchExerciseDetail(ex.exerciseId)}
                    title="راهنمای اجرا، عضلات درگیر و انیمیشن حرکت را ببینید"
                    className="group flex min-h-[48px] w-full items-center justify-between gap-3 py-3 text-start text-sm text-token-secondary transition-colors hover:text-token-primary cursor-pointer"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Dumbbell className="h-4 w-4 shrink-0 text-accent-bamboo" />
                      <span className="truncate">{ex.name}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2 text-xs text-token-muted tabular-nums">
                      {faNumber(ex.targetSets)} ست
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {activeSession ? (
                <button
                  type="button"
                  onClick={() => navigateTo("workouts")}
                  className="btn-primary-token flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-xl px-6 text-sm cursor-pointer"
                >
                  <Dumbbell className="h-4 w-4" />
                  <span className="whitespace-nowrap">ادامهٔ تمرین</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStartToday}
                  className="btn-primary-token flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-xl px-6 text-sm cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>شروع تمرین امروز</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => navigateTo("timer")}
                className="btn-secondary-token flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 text-sm cursor-pointer"
              >
                <Clock className="h-4 w-4" />
                <span>باز کردن تایمر</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-xs font-semibold text-token-muted">
                <Calendar className="h-4 w-4 text-accent-brand" />
                <span>امروز روز استراحت است</span>
              </p>
              {nextWorkout && (
                <span className="rounded-lg border border-accent-token bg-accent-subtle px-2.5 py-1 text-xs font-semibold text-token-primary tabular-nums">
                  {relativeDayLabel(nextWorkout.daysAway)}
                </span>
              )}
            </div>

            {nextWorkout ? (
              <div className="mt-4">
                <p className="text-xs text-token-muted">تمرین بعدی</p>
                <h2
                  id="today-heading"
                  className="mt-1.5 text-2xl font-bold text-token-primary sm:text-3xl"
                >
                  {nextWorkout.day.name}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-token-secondary">
                  <span className="tabular-nums">
                    {formatDisplayDate(nextWorkout.date)}
                  </span>
                  <span>{WEEKDAY_NAMES[nextWorkout.day.weekday]}</span>
                  <span className="tabular-nums">
                    {faNumber(nextWorkout.day.exercises.length)} حرکت
                  </span>
                </div>

                <ul className="mt-5 border-t border-token">
                  {nextWorkout.day.exercises.map((ex, i) => (
                    <li key={i} className="border-b border-token">
                      <button
                        type="button"
                        onClick={() => setSelectedExerciseId(ex.exerciseId)}
                        title="راهنمای اجرا و نمایش حرکت را ببینید"
                        className="group flex min-h-[48px] w-full items-center justify-between gap-3 py-3 text-start text-sm text-token-secondary transition-colors hover:text-token-primary cursor-pointer"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Dumbbell className="h-4 w-4 shrink-0 text-accent-bamboo" />
                          <span className="truncate">{ex.name}</span>
                        </span>
                        <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-token-muted" />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      startSession(
                        activeRoutine?.id || "",
                        nextWorkout.day.weekday,
                      );
                      navigateTo("workouts");
                    }}
                    className="btn-secondary-token flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 text-sm cursor-pointer"
                  >
                    <span>شروع زودتر از موعد</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <h2
                  id="today-heading"
                  className="text-xl font-bold text-token-primary"
                >
                  هنوز تمرینی برنامه‌ریزی نشده
                </h2>
                <p className="mt-2 text-sm text-token-secondary">
                  از بخش برنامه‌ها یک برنامهٔ تمرینی بسازید یا فعال کنید تا
                  روزهای تمرین مشخص شوند.
                </p>
                <button
                  type="button"
                  onClick={() => navigateTo("workouts")}
                  className="btn-primary-token mt-4 flex min-h-[48px] items-center justify-center rounded-xl px-5 text-sm cursor-pointer"
                >
                  تنظیم برنامه‌ها
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Stats: three cards from the stat-card idea — each card repeats its own icon as the faded backdrop. */}
      <section aria-label="آمار تمرین" className="mt-8">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            title="ریتم تمرین"
            value={streak}
            caption="جلسهٔ پیاپی"
            icon={<FlameIcon />}
            tone="warning"
            backdrop="flame"
          />
          <StatCard
            title="جلسه‌های ثبت‌شده"
            value={sessionLogs.length}
            icon={<CheckCircleIcon />}
            tone="success"
            backdrop="check"
          />
          <StatCard
            title="مجموع حجم تمرین"
            value={Math.round(totalLifetimeVolume)}
            caption={weightUnitLabel(settings.weightUnit)}
            icon={<BarsIcon />}
            tone="success"
            backdrop="bars"
          />
        </dl>

        <p className="mt-4 text-center text-xs text-token-muted">
          {streak > 0
            ? `${fa(streak)} جلسهٔ برنامه‌ای را پشت سر هم انجام دادید.`
            : "با تمرین امروز، رشتهٔ تمرین‌هایتان را شروع کنید."}
        </p>
      </section>

      {/* Program and last session: two rows, not two more cards. */}
      <section
        aria-label="برنامه و آخرین جلسه"
        className="mt-8 border-t border-token"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-token-muted">
              برنامهٔ فعال
            </p>
            <h3 className="mt-1 truncate text-base font-semibold text-token-primary">
              {lastUsedRoutine?.name || "برنامهٔ فعالی نیست"}
            </h3>
            <p className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-token-secondary tabular-nums">
              {lastUsedRoutine ? (
                <>
                  <span>{fa(lastUsedRoutine.daysPerWeek)} روز تمرین در هفته</span>
                  <span>{fa(lastUsedRoutine.days.length)} جلسه تعریف شده</span>
                </>
              ) : (
                <span>از بخش برنامه‌ها یک برنامه تنظیم کنید</span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo("workouts")}
            className="flex min-h-[40px] shrink-0 items-center gap-1.5 text-xs font-semibold text-accent-brand hover:underline cursor-pointer"
          >
            <span>مدیریت برنامه‌ها</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-token py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-token-muted">
              آخرین جلسهٔ ثبت‌شده
            </p>
            {lastSessionLog ? (
              <>
                <h3 className="mt-1 truncate text-base font-semibold text-token-primary">
                  {lastSessionLog.workoutDayName ||
                    lastSessionLog.routineName ||
                    "تمرین انجام‌شده"}
                </h3>
                <p className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-token-secondary tabular-nums">
                  <span>{formatDisplayDate(lastSessionLog.date)}</span>
                  <span>
                    {faNumber(lastSessionLog.exercises.length)} حرکت ثبت شده
                  </span>
                </p>
              </>
            ) : (
              <p className="mt-1 text-sm text-token-muted">
                هنوز جلسه‌ای ثبت نشده.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => navigateTo("dashboard")}
            className="flex min-h-[40px] shrink-0 items-center gap-1.5 text-xs font-semibold text-token-secondary transition-colors hover:text-accent-brand cursor-pointer"
          >
            <span>دیدن آمار تمرین‌ها</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Exercise Detail Modal */}
      {selectedExerciseId && (
        <ExerciseDetailModal
          exerciseId={selectedExerciseId}
          onClose={() => setSelectedExerciseId(null)}
        />
      )}
    </div>
  );
};
