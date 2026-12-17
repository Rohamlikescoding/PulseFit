"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TabSection } from "../types/workout";
import { useTimerStore } from "../store/timerStore";
import { useWorkoutStore } from "../store/workoutStore";
import { BarChart3, Dumbbell, Leaf, Timer } from "lucide-react";
import { prefetchRouteChunk, prefetchExercisesData } from "../lib/queryClient";

interface FloatingBarProps {
  currentTab?: TabSection;
  onSelectTab?: (tab: TabSection) => void;
}

export const FloatingBar: React.FC<FloatingBarProps> = ({
  currentTab,
  onSelectTab,
}) => {
  const pathname = usePathname();
  const isRunning = useTimerStore((s) => s.isRunning);
  const { activeSession } = useWorkoutStore();

  const tabs: {
    id: TabSection;
    to: string;
    label: string;
    end?: boolean;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: "main", to: "/", end: true, label: "خانه", icon: Leaf },
    { id: "workouts", to: "/workouts", label: "برنامه‌ها", icon: Dumbbell },
    { id: "timer", to: "/timer", label: "تایمر", icon: Timer },
    { id: "dashboard", to: "/dashboard", label: "آمار", icon: BarChart3 },
  ];

  return (
    <nav
      role="navigation"
      aria-label="ناوبری پایین"
      className="fixed bottom-4 inset-x-0 mx-auto z-40 w-[calc(100%-2rem)] max-w-md px-2 py-1.5 bg-surface border border-token rounded-2xl transition-colors md:hidden"
    >
      <div className="grid grid-cols-4 gap-1 items-center" role="tablist">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const showDot =
            (tab.id === "timer" && isRunning) ||
            (tab.id === "workouts" && Boolean(activeSession));

          const isActive = currentTab
            ? currentTab === tab.id
            : tab.to === "/"
              ? pathname === "/"
              : pathname?.startsWith(tab.to);

          return (
            <Link
              key={tab.id}
              href={tab.to}
              role="tab"
              aria-label={tab.label}
              onClick={() => onSelectTab?.(tab.id)}
              onMouseEnter={() => {
                prefetchRouteChunk(tab.to);
                if (tab.to === "/workouts")
                  prefetchExercisesData().catch(() => {});
              }}
              onFocus={() => {
                prefetchRouteChunk(tab.to);
                if (tab.to === "/workouts")
                  prefetchExercisesData().catch(() => {});
              }}
              className={`relative flex min-h-[44px] flex-col items-center justify-center rounded-lg px-1 py-2 transition-colors duration-150 cursor-pointer ${
                isActive
                  ? "bg-accent-subtle text-accent-brand font-bold"
                  : "text-token-muted hover:text-token-primary hover:bg-surface-tertiary/40"
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {showDot && (
                  <span
                    aria-hidden="true"
                    className={`absolute -top-1 -end-1 h-2 w-2 rounded-full ring-2 ring-surface ${
                      tab.id === "timer"
                        ? "bg-accent-brand"
                        : "bg-accent-bamboo"
                    }`}
                  />
                )}
              </div>
              <span className="text-xs mt-1 leading-none select-none font-medium">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
