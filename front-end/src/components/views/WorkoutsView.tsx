'use client';

import React, { useState } from 'react';
import { WEEKDAY_NAMES } from '../../lib/schedule';
import { faNumber, WEEK_ORDER } from '../../lib/fa';
import { useWorkoutStore } from '../../store/workoutStore';
import { Routine, TabSection, Weekday } from '../../types/workout';
import { RoutineBuilder } from '../RoutineBuilder';
import { SessionLogger } from '../SessionLogger';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Dumbbell,
  Edit2,
  Info,
  Play,
  Plus,
  Trash2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ExerciseDetailModal } from '../ExerciseDetailModal';
import { WorkoutsViewSkeleton } from '../skeleton/PageSkeleton';
import { prefetchExerciseDetail } from '../../lib/queryClient';
import { CoachSuggestions } from '../CoachSuggestions';

interface WorkoutsViewProps {
  onNavigateTab?: (tab: TabSection) => void;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

/** Persian week order: Saturday first, Friday last. */
const sortByWeek = <T extends { weekday: Weekday }>(days: T[]): T[] =>
  [...days].sort(
    (a, b) => WEEK_ORDER.indexOf(a.weekday as never) - WEEK_ORDER.indexOf(b.weekday as never),
  );

export const WorkoutsView: React.FC<WorkoutsViewProps> = ({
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
        main: '/',
        workouts: '/workouts',
        timer: '/timer',
        dashboard: '/dashboard',
      };
      router.push(map[tab] || '/');
    }
  };
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);
  const [expandedRoutineId, setExpandedRoutineId] = useState<string | null>(null);
  const {
    routines,
    activeRoutineId,
    activeSession,
    addRoutine,
    updateRoutine,
    deleteRoutine,
    setActiveRoutineId,
    startSession,
    isHydrated,
  } = useWorkoutStore();

  const [isBuildingRoutine, setIsBuildingRoutine] = useState(false);
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null);

  if (isLoading || !isHydrated) {
    return <WorkoutsViewSkeleton />;
  }

  // If in an active session, render the SessionLogger
  if (activeSession) {
    return (
      <SessionLogger
        onFinish={() => {
          // Handled in store
        }}
        onNavigateTimer={() => navigateTo('timer')}
      />
    );
  }

  // If building or editing routine, render RoutineBuilder
  if (isBuildingRoutine || editingRoutine) {
    return (
      <RoutineBuilder
        initialRoutine={editingRoutine}
        onSave={(data) => {
          if (editingRoutine) {
            updateRoutine(editingRoutine.id, data);
          } else {
            addRoutine(data);
          }
          setIsBuildingRoutine(false);
          setEditingRoutine(null);
        }}
        onCancel={() => {
          setIsBuildingRoutine(false);
          setEditingRoutine(null);
        }}
      />
    );
  }

  const activeRoutine =
    routines.find((r) => r.id === activeRoutineId) || routines[0] || null;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-28">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-token-primary font-serif-editorial">
            تمرین‌ها و برنامه‌ها
          </h1>
          <p className="text-xs text-token-muted mt-0.5">
            برنامهٔ چندروزهٔ تمرین بسازید، حرکت‌ها را اضافه کنید و ست‌ها را ثبت کنید.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingRoutine(null);
            setIsBuildingRoutine(true);
          }}
          className="px-5 py-2.5 rounded-xl btn-primary-token text-xs flex items-center justify-center gap-2"
        >
          <Plus className="h-4 w-4" />
          <span>ساخت برنامهٔ جدید</span>
        </button>
      </div>

      {error && (
        <div className="card-token p-4 sm:p-5 border border-red-500/30 bg-red-500/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-red-300">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
            <span className="text-xs sm:text-sm font-medium">{error}</span>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="px-3.5 py-1.5 rounded-xl btn-primary-token text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>تلاش دوباره</span>
            </button>
          )}
        </div>
      )}

      {/* Empty State when zero routines exist */}
      {routines.length === 0 && (
        <div className="card-token p-10 text-center space-y-4 border-token bg-surface-secondary/40">
          <div className="h-12 w-12 rounded-2xl bg-surface-tertiary mx-auto flex items-center justify-center border border-token">
            <Dumbbell className="h-6 w-6 text-token-muted" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-token-primary">هنوز برنامه‌ای نساخته‌اید</h2>
            <p className="text-xs text-token-muted max-w-sm mx-auto">
              یک برنامهٔ هفتگی بسازید تا حرکت‌ها را زمان‌بندی کنید و پیشرفتتان را دنبال کنید.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingRoutine(null);
              setIsBuildingRoutine(true);
            }}
            className="px-5 py-2.5 rounded-xl btn-primary-token text-xs font-bold shadow-sm cursor-pointer"
          >
            ساخت اولین برنامه
          </button>
        </div>
      )}

      {/* Active Routine Spotlight */}
      {activeRoutine && (
        <div className="card-token p-6 space-y-5 border-accent-token">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-mono font-bold text-accent-brand">
                برنامهٔ فعال
              </span>
              <h2 className="text-xl font-extrabold text-token-primary mt-0.5">
                {activeRoutine.name}
              </h2>
              <div className="flex items-center gap-2 text-xs text-token-muted mt-1">
                <span>{faNumber(activeRoutine.daysPerWeek)} روز در هفته</span>
                <span aria-hidden="true">·</span>
                <span>{faNumber(activeRoutine.days.length)} جلسهٔ برنامه‌ریزی شده</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingRoutine(activeRoutine)}
                className="px-3.5 py-1.5 rounded-xl text-xs btn-secondary-token flex items-center gap-1.5"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>ویرایش برنامه</span>
              </button>
            </div>
          </div>

          {/* Days Grid in Active Routine */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {sortByWeek(activeRoutine.days).map((day) => {
              const isToday = day.weekday === new Date().getDay();

              return (
                <div
                  key={day.weekday}
                  className={`p-4 rounded-2xl border transition-all ${
                    isToday
                      ? 'bg-accent-subtle/50 border-[#74a87c]/60 shadow-sm'
                      : 'bg-surface-secondary border-token hover:border-token-strong'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-[#9dd3a4]">
                          {WEEKDAY_NAMES[day.weekday]}
                        </span>
                        {isToday && (
                          <span className="text-xs font-mono bg-[#74a87c]/15 text-[#9dd3a4] border border-[#74a87c]/30 px-1.5 py-0.5 rounded font-bold">
                            امروز
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-token-primary mt-1">
                        {day.name}
                      </h3>
                      <p className="text-xs text-token-muted mt-0.5">
                        {faNumber(day.exercises.length)} حرکت ·{' '}
                        {faNumber(day.exercises.reduce((s, e) => s + e.targetSets, 0))} ست هدف
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => startSession(activeRoutine.id, day.weekday)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all ${
                        isToday
                          ? 'btn-primary-token shadow-sm'
                          : 'btn-secondary-token'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{isToday ? 'شروع امروز' : 'شروع این روز'}</span>
                    </button>
                  </div>

                  {/* Exercises interactive chip list */}
                  <div className="mt-3 pt-3 border-t border-token space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-token-muted">
                      <span>حرکت‌ها ({faNumber(day.exercises.length)}):</span>
                      <span className="text-xs text-accent-brand flex items-center gap-1 font-medium">
                        <Info className="h-3 w-3" />
                        <span>برای دیدن انیمیشن و جزئیات بزنید</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {day.exercises.map((ex, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedExerciseId(ex.exerciseId)}
                          onMouseEnter={() => prefetchExerciseDetail(ex.exerciseId)}
                          onFocus={() => prefetchExerciseDetail(ex.exerciseId)}
                          className="text-xs text-token-secondary hover:text-token-primary bg-surface hover:bg-surface-tertiary border border-token hover:border-token-strong px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer group text-start shadow-2xs"
                          title="جزئیات، انیمیشن و راهنمای اجرای حرکت را ببینید"
                        >
                          <Dumbbell className="h-3 w-3 text-accent-brand group-hover:scale-110 transition-transform" />
                          <span className="font-medium">{ex.name}</span>
                          <span className="text-xs font-mono text-token-muted">({faNumber(ex.targetSets)} ست)</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Suggested coaches */}
      <CoachSuggestions />

      {/* All Saved Routines List */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-token-primary ">
          همهٔ برنامه‌ها ({faNumber(routines.length)})
        </h2>

        <div className="space-y-3">
          {routines.map((routine) => {
            const isActive = routine.id === activeRoutineId;
            const isExpanded = expandedRoutineId === routine.id;

            return (
              <div
                key={routine.id}
                className="card-token p-4 sm:p-5 space-y-4 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-token-primary ">
                        {routine.name}
                      </h3>
                      {isActive && (
                        <span className="text-xs font-mono bg-accent-subtle text-accent-brand border border-accent-token px-2 py-0.5 rounded-md font-bold">
                          فعال
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-token-muted mt-1">
                      <span>{faNumber(routine.daysPerWeek)} روز در هفته</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        روزهای تمرین:{' '}
                        {sortByWeek(routine.days).map((d) => WEEKDAY_NAMES[d.weekday]).join('، ')}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedRoutineId(isExpanded ? null : routine.id)
                      }
                      className="px-3 py-1.5 rounded-xl text-xs btn-secondary-token flex items-center gap-1.5"
                    >
                      <span>{isExpanded ? 'بستن جزئیات' : 'دیدن جلسه‌ها و حرکت‌ها'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {!isActive && (
                      <button
                        type="button"
                        onClick={() => setActiveRoutineId(routine.id)}
                        className="px-3 py-1.5 rounded-xl text-xs btn-secondary-token"
                      >
                        فعال کردن
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setEditingRoutine(routine)}
                      aria-label={`ویرایش ${routine.name}`}
                      className="p-2 rounded-xl text-token-muted hover:text-token-primary hover:bg-surface-secondary transition-colors"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>

                    {routines.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteRoutine(routine.id)}
                        aria-label={`حذف ${routine.name}`}
                        className="p-2.5 rounded-xl text-token-muted hover:text-[#ffb4ab] hover:bg-[#ffb4ab]/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Expanded Workout Days & Exercise Details Preview */}
                {isExpanded && (
                  <div className="pt-3 border-t border-token space-y-3 animate-in fade-in">
                    <div className="flex items-center justify-between text-xs text-token-muted">
                      <span className="font-semibold text-token-primary">
                        برنامهٔ جلسه‌ها ({faNumber(routine.days.length)} روز):
                      </span>
                      <span className="text-xs text-accent-brand flex items-center gap-1">
                        <Info className="h-3 w-3" />
                        <span>روی هر حرکت بزنید تا انیمیشن و جزئیاتش را ببینید</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {sortByWeek(routine.days).map((day) => (
                        <div
                          key={day.weekday}
                          className="p-3 rounded-xl bg-surface-secondary border border-token space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-bold text-accent-brand">
                              {WEEKDAY_NAMES[day.weekday]}
                            </span>
                            <span className="text-xs text-token-muted">
                              {faNumber(day.exercises.length)} حرکت
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-token-primary truncate">
                            {day.name}
                          </h4>

                          <div className="flex items-center gap-1.5 flex-wrap pt-1">
                            {day.exercises.map((ex, exIdx) => (
                              <button
                                key={exIdx}
                                type="button"
                                onClick={() => setSelectedExerciseId(ex.exerciseId)}
                                className="text-xs text-token-secondary hover:text-token-primary bg-surface hover:bg-surface-tertiary border border-token px-2 py-0.5 rounded-md flex items-center gap-1 transition-colors cursor-pointer group"
                                title="راهنمای کامل و انیمیشن حرکت را ببینید"
                              >
                                <Dumbbell className="h-2.5 w-2.5 text-accent-brand group-hover:scale-110 transition-transform" />
                                <span>{ex.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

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
