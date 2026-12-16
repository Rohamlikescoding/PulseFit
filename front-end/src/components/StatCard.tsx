import type { ReactNode, SVGProps } from "react";
import { faNumber } from "../lib/fa";

/* ---------- SVGs (all use currentColor, so the tone class colors them) ---------- */

export const FlameIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12.6 2.2c.5 3.3-1.2 5-2.7 6.8C8.4 10.8 7 12.6 7 15.2a5 5 0 0 0 10 0c0-2.2-1-3.9-2.3-5.1-.1 1.6-.7 2.7-1.8 3.3.5-3.4-.2-7.6-.3-11.2Z" />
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
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12.6 2.2c.5 3.3-1.2 5-2.7 6.8C8.4 10.8 7 12.6 7 15.2a5 5 0 0 0 10 0c0-2.2-1-3.9-2.3-5.1-.1 1.6-.7 2.7-1.8 3.3.5-3.4-.2-7.6-.3-11.2Z" />
  </svg>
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
type Backdrop = "bars" | "flame" | "check";

const tones: Record<Tone, string> = {
  success: "text-tone-success",
  warning: "text-tone-warning",
};

const backdrops: Record<Backdrop, ReactNode> = {
  bars: <BackgroundBars className="h-24 w-auto" />,
  flame: <BackgroundFlame className="h-28 w-auto" />,
  check: <BackgroundCheck className="h-32 w-auto" />,
};

interface StatCardProps {
  title: string;
  value: number;
  caption?: string;
  icon: ReactNode;
  tone?: Tone;
  backdrop?: Backdrop;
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
  className = "",
}: StatCardProps) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-xl border border-token bg-linear-to-b from-[color:var(--color-surface)] to-[color:var(--color-bg-app)] px-5 py-5 text-center ${className}`}
    >
      {/* SVG background: bottom-left corner of the card, fading upward */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 -z-10 opacity-20 [mask-image:linear-gradient(to_top,black,transparent_90%)] ${tones[tone]}`}
      >
        {backdrops[backdrop]}
      </div>

      {/* Icon sits on the start side, i.e. right in RTL */}
      <dt className="flex items-center justify-center gap-2 text-sm text-token-primary">
        <span className={`size-8 shrink-0 [&>svg]:size-full ${tones[tone]}`}>
          {icon}
        </span>
        <span>{title}</span>
      </dt>

      <dd className="mt-4 text-4xl font-bold tabular-nums text-token-primary">
        {faNumber(value)}
      </dd>

      {caption && (
        <dd className="mt-3 text-sm text-token-muted">{caption}</dd>
      )}
    </div>
  );
}
