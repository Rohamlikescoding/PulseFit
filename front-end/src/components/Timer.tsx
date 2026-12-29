"use client";

import React, { memo, useEffect, useRef, useState } from "react";
import { playLoopChime, useTimerStore, type ExerciseLap } from "../store/timerStore";
import { trackArcPath, waveArcPath } from "../lib/waveRing";
import { useWorkoutStore } from "../store/workoutStore";
import { fa, faNumber } from "../lib/fa";
import {
  Clock,
  Dumbbell,
  ListOrdered,
  Pause,
  Play,
  RotateCcw,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  Wind,
} from "lucide-react";

const pad2 = (n: number) => String(n).padStart(2, "0");

/** Display-only: Latin clock text -> Persian digits with «٫» as the decimal mark. */
const faClockText = (s: string) => fa(s).replace(".", "٫");

const BREATH_PHASE_FA = {
  Inhale: "دم",
  Hold: "نگه‌داشتن",
  Exhale: "بازدم",
  Pause: "مکث",
} as const;

// Proportions measured from the reference animation: the wave sits just inside the track.
const INNER_RADIUS = 95;
const WAVE_RADIUS = 90.2;
const RING_STROKE = 9;
const OUTER_RADIUS = 110;
const OUTER_CIRC = 2 * Math.PI * OUTER_RADIUS;
const WAVE_AMPLITUDE = 4.6;
const WAVE_FREQUENCY = 18;
const RELAX_MS = 600;
/** How long the finished ring takes to fade after each minute. */
const LAP_FADE_MS = 1800;

const RING_COLORS = {
  light: { active: "#466645", track: "#e4ded2" },
  dark: { active: "#8fc797", track: "#2f4235" },
};

/** HH:MM:SS in Persian digits, rounded up so it reaches zero exactly at the deadline. */
const faCountdown = (ms: number) => {
  const t = Math.ceil(ms / 1000);
  return fa(`${pad2(Math.floor(t / 3600))}:${pad2(Math.floor(t / 60) % 60)}:${pad2(t % 60)}`);
};

/** Accepts Persian, Arabic and Latin digits. */
const parseDigits = (s: string) =>
  Number(
    s
      .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
      .replace(/\D/g, ""),
  );

interface ClockSnapshot {
  loopMs: number;
  mainMs: number;
  goalMs: number;
  minutes: string;
  loopMain: string; // MM:SS
  loopTenth: string; // .t
  total: string; // [HH:]MM:SS.t
  outerOffset: number;
}

/** Pure read of the timer store at a point in time. No React state involved. */
function readClock(now: number): ClockSnapshot {
  const s = useTimerStore.getState();
  const mainMs =
    s.mainAccumulatedMs +
    (s.isRunning && s.mainStartTimestamp ? now - s.mainStartTimestamp : 0);
  const loopMs =
    s.loopAccumulatedMs +
    (s.isRunning && s.loopStartTimestamp ? now - s.loopStartTimestamp : 0);

  const h = Math.floor(mainMs / 3600000);
  const m = Math.floor((mainMs % 3600000) / 60000);
  const sec = Math.floor((mainMs % 60000) / 1000);
  const t = Math.floor((mainMs % 1000) / 100);
  const goalShare = s.goalMs > 0 ? Math.min(1, mainMs / s.goalMs) : 0;

  return {
    loopMs,
    mainMs,
    goalMs: s.goalMs,
    minutes: fa(Math.floor(loopMs / 60000)),
    loopMain: fa(`${pad2(Math.floor(loopMs / 60000))}:${pad2(Math.floor((loopMs % 60000) / 1000))}`),
    loopTenth: `٫${fa(Math.floor((loopMs % 1000) / 100))}`,
    total: faClockText(`${h > 0 ? `${pad2(h)}:` : ""}${pad2(m)}:${pad2(sec)}.${t}`),
    outerOffset: OUTER_CIRC * (1 - goalShare),
  };
}

/**
 * Box-breathing hint. Owns its own phase state so the 4s phase flips never
 * re-render the rest of the timer.
 */
const StatusLine = memo(function StatusLine({
  breathingMode,
  isLight,
}: {
  breathingMode: boolean;
  isLight: boolean;
}) {
  const isRunning = useTimerStore((s) => s.isRunning);
  const hasProgress = useTimerStore((s) => s.mainAccumulatedMs > 0);
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale" | "Pause">(
    "Inhale",
  );

  useEffect(() => {
    if (!breathingMode) return;
    const id = setInterval(() => {
      setPhase((prev) =>
        prev === "Inhale"
          ? "Hold"
          : prev === "Hold"
            ? "Exhale"
            : prev === "Exhale"
              ? "Pause"
              : "Inhale",
      );
    }, 4000);
    return () => clearInterval(id);
  }, [breathingMode]);

  return breathingMode ? (
    <div
      className={`flex items-center gap-1.5 text-xs font-semibold zen-breath-pulse ${
        isLight ? "text-[#c56d36]" : "text-[#d9c3a5]"
      }`}
    >
      <Wind className="h-3.5 w-3.5" />
      <span>ریتم تنفس: {BREATH_PHASE_FA[phase]} ({fa(4)} ثانیه)</span>
    </div>
  ) : (
    <span className="text-xs text-token-muted font-medium">
      {isRunning ? "حرکت پیوسته" : hasProgress ? "متوقف شده" : "آمادهٔ شروع"}
    </span>
  );
});

/**
 * The ticking part of the timer. React renders this ONCE (and again only when
 * the theme flips). While running, a rAF loop writes straight to the DOM nodes
 * via refs and only touches them when the visible value actually changes
 * (10x/sec because of the tenths digit), so there are zero React re-renders per tick.
 */
const TimerDial = memo(function TimerDial({
  isLight,
  currentExerciseNumber,
  breathingMode,
}: {
  isLight: boolean;
  currentExerciseNumber: number;
  breathingMode: boolean;
}) {
  const minutesRef = useRef<HTMLSpanElement>(null);
  const loopMainRef = useRef<HTMLSpanElement>(null);
  const loopTenthRef = useRef<HTMLSpanElement>(null);
  const totalRef = useRef<HTMLSpanElement>(null);
  const remainingRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const waveRef = useRef<SVGPathElement>(null);
  const fadeRef = useRef<SVGPathElement>(null);
  const outerArcRef = useRef<SVGCircleElement>(null);
  const colors = isLight ? RING_COLORS.light : RING_COLORS.dark;

  // Snapshot used for the first paint only; later values are written via refs.
  const [initial] = useState(() => readClock(Date.now()));

  useEffect(() => {
    let raf = 0;
    let previous = readClock(Date.now());
    // After a lap or reset, the old waves relax into a smooth circle.
    let relax: { progress: number; at: number } | null = null;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    const write = (el: Element | null, text: string) => {
      if (el && el.textContent !== text) el.textContent = text;
    };

    const paint = () => {
      const now = Date.now();
      const c = readClock(now);

      if (c.loopMs < previous.loopMs && !calm?.matches) {
        relax = { progress: (previous.loopMs % 60000) / 60000, at: now };
      }
      // Chime once, only when the running clock itself crosses the deadline.
      if (c.goalMs === previous.goalMs && previous.mainMs < c.goalMs && c.mainMs >= c.goalMs) {
        if (useTimerStore.getState().soundEnabled) playLoopChime();
      }

      let progress = (c.loopMs % 60000) / 60000;
      let depth = 1;
      if (relax) {
        const x = (now - relax.at) / RELAX_MS;
        if (x < 1) {
          progress = relax.progress;
          depth = 1 - x * x * (3 - 2 * x);
        } else relax = null;
      }

      waveRef.current?.setAttribute(
        "d",
        waveArcPath({
          progress,
          waveAmplitude: WAVE_AMPLITUDE * depth,
          waveFrequency: WAVE_FREQUENCY,
          radius: WAVE_RADIUS,
          center: 130,
          wiggle: !calm?.matches,
        }),
      );
      // At each new minute the full ring dissolves over the new arc instead of vanishing.
      const into = c.loopMs % 60000;
      const x = c.loopMs >= 60000 && !relax ? Math.min(1, into / LAP_FADE_MS) : 1;
      const fade = fadeRef.current;
      if (fade) {
        fade.setAttribute(
          "d",
          x < 1
            ? waveArcPath({
                progress: 1,
                flow: into / 60000,
                waveAmplitude: WAVE_AMPLITUDE,
                waveFrequency: WAVE_FREQUENCY,
                radius: WAVE_RADIUS,
                center: 130,
                wiggle: !calm?.matches,
              })
            : "",
        );
        fade.style.opacity = String(1 - x * x * (3 - 2 * x));
      }
      const track = trackRef.current;
      if (track) {
        track.setAttribute("d", trackArcPath(progress, INNER_RADIUS, 130));
      }

      if (c.minutes !== minutesRef.current?.textContent && !calm?.matches) {
        minutesRef.current?.animate?.(
          [{ opacity: 0.3, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
          { duration: 500, easing: "ease-out" },
        );
      }
      write(minutesRef.current, c.minutes);
      write(loopMainRef.current, c.loopMain);
      write(loopTenthRef.current, c.loopTenth);
      write(totalRef.current, c.total);
      write(
        remainingRef.current,
        c.goalMs <= 0
          ? "برای حلقهٔ بیرونی یک مهلت وارد کن"
          : c.mainMs >= c.goalMs
            ? "به مهلت رسیدی"
            : `مانده تا مهلت: ${faCountdown(c.goalMs - c.mainMs)}`,
      );
      outerArcRef.current?.setAttribute("stroke-dashoffset", String(c.outerOffset));
      previous = c;
    };

    const loop = () => {
      paint();
      if (useTimerStore.getState().isRunning || relax) raf = requestAnimationFrame(loop);
    };
    // Re-sync whenever the store changes (start/pause/lap/reset/deadline).
    const sync = () => {
      cancelAnimationFrame(raf);
      loop();
    };

    sync();
    const unsubscribe = useTimerStore.subscribe(sync);
    return () => {
      unsubscribe();
      cancelAnimationFrame(raf);
    };
  }, [colors]);

  return (
    <div className="w-full flex flex-col items-center gap-2">
    <div className="relative flex items-center justify-center py-4 select-none">
      <svg
        className="w-72 h-72 sm:w-80 sm:h-80 -rotate-90"
        viewBox="0 0 260 260"
      >
        {/* Outer ring background (total workout) */}
        <circle
          cx="130"
          cy="130"
          r={OUTER_RADIUS}
          stroke={isLight ? "#ece8df" : "#161d19"}
          strokeWidth="6"
          fill="transparent"
        />
        {/* Outer ring active arc */}
        <circle
          ref={outerArcRef}
          cx="130"
          cy="130"
          r={OUTER_RADIUS}
          stroke={isLight ? "#1d1b18" : "#564730"}
          strokeWidth="6"
          strokeDasharray={OUTER_CIRC}
          strokeDashoffset={initial.outerOffset}
          strokeLinecap="round"
          fill="transparent"
          className="transition-[stroke-dashoffset] duration-300"
        />

        {/* Set ring: smooth track plus the wavy filled arc */}
        <path
          ref={trackRef}
          d={trackArcPath((initial.loopMs % 60000) / 60000, INNER_RADIUS, 130)}
          stroke={colors.track}
          strokeWidth={RING_STROKE}
          strokeLinecap="round"
          fill="none"
        />
        <path
          ref={fadeRef}
          stroke={colors.active}
          strokeWidth={RING_STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          ref={waveRef}
          d={waveArcPath({
            progress: (initial.loopMs % 60000) / 60000,
            waveAmplitude: WAVE_AMPLITUDE,
            waveFrequency: WAVE_FREQUENCY,
            radius: WAVE_RADIUS,
            center: 130,
          })}
          stroke={colors.active}
          strokeWidth={RING_STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          shapeRendering="geometricPrecision"
          fill="none"
        />
      </svg>

      {/* Central timer information display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
        <div
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold mb-2 border ${
            isLight
              ? "bg-[#f1ede5] border-[#cdc5bc] text-[#1c1c16]"
              : "bg-[#161d19] border-[#74a87c]/30 text-[#9dd3a4]"
          }`}
        >
          <Dumbbell
            className={`h-3 w-3 ${isLight ? "text-[#c56d36]" : "text-[#d9c3a5]"}`}
          />
          <span>دور {faNumber(currentExerciseNumber)}</span>
        </div>

        {/* Whole minutes, with the exact set time underneath */}
        <span
          ref={minutesRef}
          className="text-5xl sm:text-6xl font-black font-mono leading-none text-token-primary tabular-nums"
        >
          {initial.minutes}
        </span>
        <span className={`text-xs font-bold ${isLight ? "text-[#466645]" : "text-[#9dd3a4]"}`}>
          دقیقه
        </span>
        <div className="flex items-center gap-2 mt-1">
          <span dir="ltr" className="font-mono text-xs font-bold text-token-primary tabular-nums">
            <span ref={loopMainRef}>{initial.loopMain}</span>
            <span ref={loopTenthRef}>{initial.loopTenth}</span>
          </span>
          <StatusLine breathingMode={breathingMode} isLight={isLight} />
        </div>

        {/* Total elapsed workout footer inside the ring */}
        <div
          className={`mt-3 flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg border ${
            isLight
              ? "bg-[#ffffff] text-[#4b463f] border-[#cdc5bc]"
              : "bg-[#161d19]/80 text-token-secondary/80 border-token"
          }`}
        >
          <Clock
            className={`h-3 w-3 ${isLight ? "text-[#466645]" : "text-[#d9c3a5]"}`}
          />
          <span>
            مجموع: <span ref={totalRef} dir="ltr" className="inline-block">{initial.total}</span>
          </span>
        </div>
      </div>
    </div>
      <div ref={remainingRef} className="text-xs font-bold text-token-muted" />
    </div>
  );
});

/** Hours and minutes for the outer ring's deadline. */
const GoalInput = memo(function GoalInput() {
  const goalMs = useTimerStore((s) => s.goalMs);
  const setGoal = useTimerStore((s) => s.setGoal);
  const loadGoal = useTimerStore((s) => s.loadGoal);

  useEffect(() => loadGoal(), [loadGoal]);

  const hours = Math.floor(goalMs / 3600000);
  const minutes = Math.floor(goalMs / 60000) % 60;
  const update = (h: number, m: number) => setGoal((h * 60 + m) * 60000);
  const inputClass =
    "w-16 text-center rounded-xl border border-token bg-surface py-2 text-sm text-token-primary";

  return (
    <div className="flex items-center justify-center gap-2 text-xs text-token-muted">
      <span>مهلت:</span>
      <input
        aria-label="ساعت مهلت"
        inputMode="numeric"
        maxLength={2}
        className={inputClass}
        value={fa(hours)}
        onFocus={(e) => e.target.select()}
        onChange={(e) => update(parseDigits(e.target.value), minutes)}
      />
      <span>ساعت</span>
      <input
        aria-label="دقیقهٔ مهلت"
        inputMode="numeric"
        maxLength={2}
        className={inputClass}
        value={fa(minutes)}
        onFocus={(e) => e.target.select()}
        onChange={(e) => update(hours, parseDigits(e.target.value))}
      />
      <span>دقیقه</span>
    </div>
  );
});

const LapHistory = memo(function LapHistory({
  laps,
  isLight,
  onClear,
}: {
  laps: ExerciseLap[];
  isLight: boolean;
  onClear: () => void;
}) {
  if (laps.length === 0) return null;
  return (
    <div className="w-full pt-6 border-t border-token space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-token-primary flex items-center gap-2">
          <ListOrdered
            className={`h-4 w-4 ${isLight ? "text-[#466645]" : "text-[#9dd3a4]"}`}
          />
          <span>دورهای ثبت‌شده ({faNumber(laps.length)})</span>
        </span>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-mono text-token-muted hover:text-[#ffb4ab] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <Trash2 className="h-3 w-3" />
          <span>پاک کردن تاریخچه</span>
        </button>
      </div>

      <div className="divide-y divide-token/40 max-h-48 overflow-y-auto timer-scroll rounded-2xl bg-surface-secondary/70 border border-token">
        {laps.map((lap) => (
          <div
            key={lap.id}
            className="flex items-center justify-between px-4 py-3 text-xs hover:bg-surface-tertiary/40 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`h-6 w-6 rounded-lg font-mono font-bold text-xs flex items-center justify-center border ${
                  isLight
                    ? "bg-[#c5eabf]/50 text-[#466645] border-[#466645]/30"
                    : "bg-[#74a87c]/15 text-[#9dd3a4] border-[#74a87c]/25"
                }`}
              >
                {faNumber(lap.lapNumber)}
              </span>
              <div>
                <span className="font-semibold text-token-primary block">
                  دور {faNumber(lap.lapNumber)}
                </span>
                <span className="text-xs text-token-muted font-mono">
                  ثبت در ساعت {fa(lap.timestamp)}
                </span>
              </div>
            </div>
            <span
              className={`font-mono font-bold text-sm tabular-nums ${
                isLight ? "text-[#c56d36]" : "text-[#d9c3a5]"
              }`}
            >
              <span dir="ltr">{faClockText(lap.formattedDuration)}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});

export const Timer: React.FC = () => {
  // Narrow selectors: this component only re-renders when one of these
  // actually changes (start/pause/lap/reset), never on a clock tick.
  const isRunning = useTimerStore((s) => s.isRunning);
  const hasProgress = useTimerStore((s) => s.mainAccumulatedMs > 0);
  const currentExerciseNumber = useTimerStore((s) => s.currentExerciseNumber);
  const exerciseLaps = useTimerStore((s) => s.exerciseLaps);
  const soundEnabled = useTimerStore((s) => s.soundEnabled);
  const startTimer = useTimerStore((s) => s.startTimer);
  const stopTimer = useTimerStore((s) => s.stopTimer);
  const loopExercise = useTimerStore((s) => s.loopExercise);
  const resetTimer = useTimerStore((s) => s.resetTimer);
  const toggleSound = useTimerStore((s) => s.toggleSound);
  const clearLaps = useTimerStore((s) => s.clearLaps);

  const theme = useWorkoutStore((s) => s.settings.theme);
  const isLight =
    theme === "light" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches);

  // Breathing mode has no UI toggle yet; kept so it can be wired up later.
  const [breathingMode] = useState<boolean>(false);

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-28">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${isLight ? "bg-[#466645]" : "bg-[#74a87c]"}`}
            />
            <span
              className={`text-xs font-mono ${
                isLight ? "text-[#466645]" : "text-[#9dd3a4]"
              }`}
            >
              تایمر تناوبی
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-token-primary mt-0.5 font-serif-editorial">
            تایمر دو حلقه‌ای
          </h1>
          <p className="text-xs text-token-muted mt-1">
            یک کورنومتر پیوسته. حلقهٔ دوم زمان هر ست را بدون محدودیت ثبت می‌کنه.
          </p>
        </div>

        {/* Audio feedback toggle */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? "قطع صدای زنگ" : "وصل صدای زنگ"}
          className={`p-3 rounded-2xl border transition-all cursor-pointer ${
            soundEnabled
              ? isLight
                ? "bg-[#c5eabf]/40 border-[#466645]/40 text-[#466645]"
                : "bg-[#74a87c]/15 border-[#74a87c]/30 text-[#9dd3a4]"
              : "bg-surface border-token text-token-muted hover:text-token-primary"
          }`}
          title={soundEnabled ? "صدای زنگ روشنه" : "صدای زنگ خاموشه"}
        >
          {soundEnabled ? (
            <Volume2 className="h-5 w-5" />
          ) : (
            <VolumeX className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Main Dual-Loop Circular Dial Canvas */}
      <div className="card-token p-6 sm:p-10 space-y-8 border-token relative overflow-hidden flex flex-col items-center justify-center glow-sanctuary">
        {/* Soft background ambient glow */}
        <div
          className={`absolute inset-0 bg-radial pointer-events-none ${
            isLight
              ? "from-[#466645]/5 via-transparent to-transparent"
              : "from-[#74a87c]/8 via-transparent to-transparent"
          }`}
        />

        <GoalInput />

        <TimerDial
          isLight={isLight}
          currentExerciseNumber={currentExerciseNumber}
          breathingMode={breathingMode}
        />

        {/* Tactile Control Buttons (Floored for gym accessibility, min 52px height) */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          {/* Loop / Next Exercise Trigger */}
          <button
            type="button"
            onClick={loopExercise}
            className={`order-2 w-full sm:w-auto min-h-[52px] px-6 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] cursor-pointer ${
              isLight
                ? "bg-[#ffffff] hover:bg-[#f7f3ea] border border-[#1d1b18] text-[#1c1c16]"
                : "bg-[#d9c3a5]/15 hover:bg-[#d9c3a5]/25 border border-[#d9c3a5]/40 text-[#d9c3a5] backdrop-blur-md"
            }`}
            title="این حرکت را تمام کنید و دور بعدی را از ۰۰:۰۰ شروع کنید"
          >
            <RotateCcw className="h-4 w-4" />
            <span>حرکت بعدی / دور جدید</span>
          </button>

          {/* Primary Play / Pause Button */}
          {isRunning ? (
            <button
              type="button"
              onClick={stopTimer}
              className={`order-1 w-full sm:w-auto min-h-[52px] px-8 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg transition-all active:scale-[0.98] cursor-pointer ${
                isLight
                  ? "bg-[#ba1a1a] hover:bg-[#93000a] text-white shadow-[#ba1a1a]/20"
                  : "bg-[#c47b62] hover:bg-[#b06a53] text-[#0e1511] shadow-[#c47b62]/20"
              }`}
            >
              <Pause className="h-4 w-4 fill-current" />
              <span>توقف تایمر</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={startTimer}
              className="order-1 w-full sm:w-auto min-h-[52px] px-8 rounded-2xl btn-primary-token text-sm flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>
                {hasProgress ? "ادامه" : "شروع"}
              </span>
            </button>
          )}

          {/* Reset All */}
          <button
            type="button"
            onClick={resetTimer}
            className="order-3 w-full sm:w-auto min-h-[52px] px-4 rounded-2xl btn-secondary-token text-xs flex items-center justify-center gap-1.5 cursor-pointer text-token-muted hover:text-token-primary"
            title="هر دو تایمر را به صفر برگردانید"
          >
            <Square className="h-3.5 w-3.5" />
            <span>بازنشانی</span>
          </button>
        </div>

        <LapHistory laps={exerciseLaps} isLight={isLight} onClear={clearLaps} />
      </div>
    </div>
  );
};
