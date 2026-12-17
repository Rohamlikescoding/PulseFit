import type { ReactNode, SVGProps } from "react";
import { faNumber } from "../lib/fa";

/* ---------- SVGs (all use currentColor, so the tone class colors them) ---------- */

export const FlameIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 640 640"
    fill="currentColor"
    aria-hidden="true"
    {...p}
  >
    {/* <!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--> */}
    <path d="M256.5 37.6C265.8 29.8 279.5 30.1 288.4 38.5C300.7 50.1 311.7 62.9 322.3 75.9C335.8 92.4 352 114.2 367.6 140.1C372.8 133.3 377.6 127.3 381.8 122.2C382.9 120.9 384 119.5 385.1 118.1C393 108.3 402.8 96 415.9 96C429.3 96 438.7 107.9 446.7 118.1C448 119.8 449.3 121.4 450.6 122.9C460.9 135.3 474.6 153.2 488.3 175.3C515.5 219.2 543.9 281.7 543.9 351.9C543.9 475.6 443.6 575.9 319.9 575.9C196.2 575.9 96 475.7 96 352C96 260.9 137.1 182 176.5 127C196.4 99.3 216.2 77.1 231.1 61.9C239.3 53.5 247.6 45.2 256.6 37.7zM321.7 480C347 480 369.4 473 390.5 459C432.6 429.6 443.9 370.8 418.6 324.6C414.1 315.6 402.6 315 396.1 322.6L370.9 351.9C364.3 359.5 352.4 359.3 346.2 351.4C328.9 329.3 297.1 289 280.9 268.4C275.5 261.5 265.7 260.4 259.4 266.5C241.1 284.3 207.9 323.3 207.9 370.8C207.9 439.4 258.5 480 321.6 480z" />
  </svg>
);

export const BarsIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <rect x="3" y="12" width="4" height="9" rx="1" />
    <rect x="10" y="3" width="4" height="18" rx="1" />
    <rect x="17" y="8" width="4" height="13" rx="1" />
  </svg>
);

export const CheckCircleIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <circle cx="12" cy="12" r="11" fill="currentColor" />
    <path
      d="m7 12.5 3.2 3.2L17 9"
      fill="none"
      stroke="var(--color-surface)"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const TrophyIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M6 3h12v5a6 6 0 0 1-5 5.92V17h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h3v-3.08A6 6 0 0 1 6 8V3Z" />
    <path d="M4 5h2v4.5A3 3 0 0 1 3 7V6a1 1 0 0 1 1-1Zm16 0a1 1 0 0 1 1 1v1a3 3 0 0 1-3 2.5V5h2Z" />
  </svg>
);

export const StackIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <rect x="3" y="3" width="18" height="5" rx="1.5" />
    <rect x="3" y="9.5" width="18" height="5" rx="1.5" />
    <rect x="3" y="16" width="18" height="5" rx="1.5" />
  </svg>
);

/* Big faded shapes that sit behind the content */
const BackgroundBars = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 140 90" fill="currentColor" aria-hidden="true" {...p}>
    <rect x="0" y="62" width="18" height="28" rx="2" />
    <rect x="26" y="42" width="18" height="48" rx="2" />
    <rect x="52" y="52" width="18" height="38" rx="2" />
    <rect x="78" y="22" width="18" height="68" rx="2" />
    <rect x="104" y="6" width="18" height="84" rx="2" />
  </svg>
);

const BackgroundFlame = (p: SVGProps<SVGSVGElement>) => (
  // <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 640 640"
    fill="currentColor"
    aria-hidden="true"
    {...p}
  >
    {/* <!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--> */}
    <path d="M256.5 37.6C265.8 29.8 279.5 30.1 288.4 38.5C300.7 50.1 311.7 62.9 322.3 75.9C335.8 92.4 352 114.2 367.6 140.1C372.8 133.3 377.6 127.3 381.8 122.2C382.9 120.9 384 119.5 385.1 118.1C393 108.3 402.8 96 415.9 96C429.3 96 438.7 107.9 446.7 118.1C448 119.8 449.3 121.4 450.6 122.9C460.9 135.3 474.6 153.2 488.3 175.3C515.5 219.2 543.9 281.7 543.9 351.9C543.9 475.6 443.6 575.9 319.9 575.9C196.2 575.9 96 475.7 96 352C96 260.9 137.1 182 176.5 127C196.4 99.3 216.2 77.1 231.1 61.9C239.3 53.5 247.6 45.2 256.6 37.7zM321.7 480C347 480 369.4 473 390.5 459C432.6 429.6 443.9 370.8 418.6 324.6C414.1 315.6 402.6 315 396.1 322.6L370.9 351.9C364.3 359.5 352.4 359.3 346.2 351.4C328.9 329.3 297.1 289 280.9 268.4C275.5 261.5 265.7 260.4 259.4 266.5C241.1 284.3 207.9 323.3 207.9 370.8C207.9 439.4 258.5 480 321.6 480z" />
  </svg>
  // </svg>
);

/* Same circle-and-tick as CheckCircleIcon, with the tick cut out by a mask
   so it shows the card surface through at any tone or opacity. */
const BackgroundCheck = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <defs>
      <mask id="pf-stat-check">
        <circle cx="12" cy="12" r="11" fill="#ffffff" />
        <path
          d="m7 12.5 3.2 3.2L17 9"
          fill="none"
          stroke="#000000"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </mask>
    </defs>
    <circle cx="12" cy="12" r="11" mask="url(#pf-stat-check)" />
  </svg>
);

/* ---------- Card ---------- */

type Tone = "success" | "warning";
type Backdrop = "bars" | "flame" | "check" | "trophy" | "stack";
type Size = "md" | "sm";

const tones: Record<Tone, string> = {
  success: "text-tone-success",
  warning: "text-tone-warning",
};

const backdrops: Record<Backdrop, ReactNode> = {
  bars: <BackgroundBars className="h-24 w-auto" />,
  flame: <BackgroundFlame className="h-28 w-auto" />,
  check: <BackgroundCheck className="h-32 w-auto" />,
  trophy: <TrophyIcon className="h-32 w-auto" />,
  stack: <StackIcon className="h-24 w-auto" />,
};

/* "sm" is for cards inside a panel or modal, where three full-size cards would crowd. */
const sizes: Record<Size, { card: string; icon: string; value: string; gap: string }> = {
  md: { card: "px-5 py-5", icon: "size-8", value: "text-4xl", gap: "mt-4" },
  sm: { card: "px-4 py-4", icon: "size-6", value: "text-2xl", gap: "mt-3" },
};

interface StatCardProps {
  title: string;
  /** Numbers are formatted with Persian digits; pass a string when you need custom formatting (e.g. decimals). */
  value: number | string;
  caption?: string;
  icon: ReactNode;
  tone?: Tone;
  backdrop?: Backdrop;
  size?: Size;
  className?: string;
}

/**
 * Stat card adapted from the hallmarked idea (.hallmark/idea/stat-card.tsx)
 * onto the project's Botanical Sanctuaria / Soma Kanso tokens.
 * Renders the dt/dd pair, so the caller wraps it in a <dl>.
 */
export function StatCard({
  title,
  value,
  caption,
  icon,
  tone = "success",
  backdrop = "bars",
  size = "md",
  className = "",
}: StatCardProps) {
  const sz = sizes[size];
  return (
    <div
      className={`relative isolate overflow-hidden rounded-xl border border-token bg-linear-to-b from-[color:var(--color-surface)] to-[color:var(--color-bg-app)] ${sz.card} text-center ${className}`}
    >
      {/* SVG background: bottom-left corner of the card, fading upward */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-4 left-0 -z-10 opacity-20 [mask-image:linear-gradient(to_top,black,transparent_90%)] ${tones[tone]}`}
      >
        {backdrops[backdrop]}
      </div>

      {/* Icon sits on the start side, i.e. right in RTL */}
      <dt className="flex items-center justify-center gap-2 text-sm text-token-primary">
        <span className={`${sz.icon} shrink-0 [&>svg]:size-full ${tones[tone]}`}>
          {icon}
        </span>
        <span>{title}</span>
      </dt>

      <dd className={`${sz.gap} ${sz.value} font-bold tabular-nums text-token-primary`}>
        {typeof value === "number" ? faNumber(value) : value}
      </dd>

      {caption && <dd className="mt-2 text-sm text-token-muted">{caption}</dd>}
    </div>
  );
}
