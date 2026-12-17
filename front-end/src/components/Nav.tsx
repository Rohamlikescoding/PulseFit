"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TabSection } from "../types/workout";
import { useWorkoutStore } from "../store/workoutStore";
import { useTimerStore } from "../store/timerStore";
import { Dumbbell, Leaf, LogIn, LogOut, Moon, ShieldCheck, Sun, Timer as TimerIcon } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import {
  prefetchRouteChunk,
  prefetchExercisesData,
  prefetchExerciseDetail,
} from "../lib/queryClient";

interface NavProps {
  currentTab?: TabSection;
  onSelectTab?: (tab: TabSection) => void;
}

export const Nav: React.FC<NavProps> = ({ currentTab, onSelectTab }) => {
  const pathname = usePathname();
  const { activeSession, settings, updateSettings, routines, activeRoutineId } =
    useWorkoutStore();
  const isRunning = useTimerStore((s) => s.isRunning);
  const authStatus = useAuthStore((s) => s.status);
  const session = useAuthStore((s) => s.session);
  const logout = useAuthStore((s) => s.logout);

  const handlePrefetch = (path: string) => {
    prefetchRouteChunk(path);
    if (path === "/workouts") {
      prefetchExercisesData().catch(() => {});
      const activeRoutine =
        routines.find((r) => r.id === activeRoutineId) || routines[0];
      if (activeRoutine) {
        activeRoutine.days.forEach((day) => {
          day.exercises.forEach((ex) => {
            prefetchExerciseDetail(ex.exerciseId).catch(() => {});
          });
        });
      }
    }
  };

  const isLight =
    settings.theme === "light" ||
    (settings.theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches);

  const toggleTheme = () => {
    updateSettings({ theme: isLight ? "dark" : "light" });
  };

  const getNavLinkClass = (isActive: boolean) =>
    `transition-colors whitespace-nowrap pb-1 border-b-2 ${
      isActive
        ? "text-token-primary border-[color:var(--color-primary)] font-bold"
        : "text-token-muted border-transparent hover:text-token-primary"
    }`;

  const isRouteActive = (routePath: string, tabId: TabSection): boolean => {
    if (currentTab) return currentTab === tabId;
    if (routePath === "/") return pathname === "/";
    return Boolean(pathname?.startsWith(routePath));
  };

  return (
    <header className="sticky top-0 z-40 bg-[color:var(--color-bg-app)]/90 backdrop-blur-xl border-b border-token px-4 sm:px-8 py-3.5 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Zone 1: Single text element wordmark */}
        <Link
          href="/"
          onClick={() => onSelectTab?.("main")}
          className="text-lg font-bold text-token-primary hover:text-accent-brand transition-colors flex items-center gap-2.5 text-start cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[color:var(--color-primary-container)] font-semibold text-sm text-[color:var(--color-on-primary)] transition-colors">
            <Leaf className="h-4 w-4 fill-current" />
          </span>
          <span className="text-xl font-bold sm:text-2xl">پالس‌فیت</span>
        </Link>

        {/* Zone 2: 4 nav links, single-line, clean text links */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium"
          aria-label="ناوبری اصلی"
        >
          <Link
            href="/"
            onClick={() => onSelectTab?.("main")}
            onMouseEnter={() => handlePrefetch("/")}
            onFocus={() => handlePrefetch("/")}
            className={getNavLinkClass(isRouteActive("/", "main"))}
          >
            خانه
          </Link>
          <Link
            href="/workouts"
            onClick={() => onSelectTab?.("workouts")}
            onMouseEnter={() => handlePrefetch("/workouts")}
            onFocus={() => handlePrefetch("/workouts")}
            className={getNavLinkClass(isRouteActive("/workouts", "workouts"))}
          >
            برنامه‌ها
          </Link>
          <Link
            href="/timer"
            onClick={() => onSelectTab?.("timer")}
            onMouseEnter={() => handlePrefetch("/timer")}
            onFocus={() => handlePrefetch("/timer")}
            className={`${getNavLinkClass(isRouteActive("/timer", "timer"))} flex items-center gap-1.5`}
          >
            <span>تایمر</span>
            {isRunning && (
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-accent-brand"
              />
            )}
          </Link>
          <Link
            href="/dashboard"
            onClick={() => onSelectTab?.("dashboard")}
            onMouseEnter={() => handlePrefetch("/dashboard")}
            onFocus={() => handlePrefetch("/dashboard")}
            className={getNavLinkClass(
              isRouteActive("/dashboard", "dashboard"),
            )}
          >
            آمار
          </Link>
        </nav>

        {/* Zone 3: Primary actions + Quick Theme Toggle */}
        <div className="flex items-center gap-2.5">
          {/* Theme Quick Toggle — desktop header only; phones switch theme in آمار */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isLight ? "تغییر به حالت تیره" : "تغییر به حالت روشن"
            }
            className="relative hidden md:inline-flex items-center justify-center p-2.5 rounded-xl text-token-secondary hover:text-token-primary hover:bg-surface-tertiary border border-token transition-colors cursor-pointer after:absolute after:-inset-1 after:content-['']"
          >
            {isLight ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-accent-bamboo" />
            )}
          </button>

          {/* Account: Log in, or who you are + log out */}
          {authStatus === "ready" &&
            (session ? (
              <div className="flex items-center gap-1.5">
                {session.role === "coach" ? (
                  <Link
                    href="/coach"
                    className="relative px-3 py-2.5 text-xs font-semibold rounded-xl btn-secondary-token flex items-center gap-1.5 whitespace-nowrap after:absolute after:-inset-1 after:content-['']"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">پنل مربی</span>
                  </Link>
                ) : (
                  <span
                    className="hidden sm:flex h-9 px-3 items-center text-xs font-semibold text-token-secondary rounded-xl border border-token max-w-[9rem] truncate"
                    title={session.user.email}
                  >
                    {session.user.name.split(" ")[0]}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => logout()}
                  aria-label="خروج از حساب"
                  title="خروج از حساب"
                  className="relative p-2.5 rounded-xl text-token-secondary hover:text-token-primary hover:bg-surface-tertiary border border-token transition-colors cursor-pointer after:absolute after:-inset-1 after:content-['']"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="relative px-3.5 py-2.5 text-xs font-semibold rounded-xl btn-secondary-token flex items-center gap-1.5 whitespace-nowrap after:absolute after:-inset-1 after:content-['']"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>ورود</span>
              </Link>
            ))}

          {activeSession ? (
            <Link
              href="/workouts"
              onClick={() => onSelectTab?.("workouts")}
              onMouseEnter={() => handlePrefetch("/workouts")}
              onFocus={() => handlePrefetch("/workouts")}
              className="relative px-4 py-2.5 text-xs font-bold rounded-xl btn-primary-token flex items-center gap-2 whitespace-nowrap cursor-pointer after:absolute after:-inset-1 after:content-['']"
            >
              <Dumbbell className="h-3.5 w-3.5" />
              <span>در حال تمرین</span>
            </Link>
          ) : (
            <Link
              href="/workouts"
              onClick={() => onSelectTab?.("workouts")}
              onMouseEnter={() => handlePrefetch("/workouts")}
              onFocus={() => handlePrefetch("/workouts")}
              className="relative px-4 py-2.5 text-xs font-semibold rounded-xl btn-secondary-token whitespace-nowrap cursor-pointer after:absolute after:-inset-1 after:content-['']"
            >
              شروع تمرین
            </Link>
          )}

          {isRunning && (
            <Link
              href="/timer"
              onClick={() => onSelectTab?.("timer")}
              aria-label="باز کردن تایمر فعال"
              className="relative flex min-h-[36px] items-center gap-1.5 rounded-lg border border-accent-token bg-accent-subtle px-3 py-2 text-xs font-medium text-accent-brand transition-colors hover:bg-surface-tertiary cursor-pointer after:absolute after:-inset-1 after:content-['']"
            >
              <TimerIcon
                className="h-3.5 w-3.5 motion-safe:animate-spin"
                style={{ animationDuration: "6s" }}
              />
              <span>تایمر فعاله</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
