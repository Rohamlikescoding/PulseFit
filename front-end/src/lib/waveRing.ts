/** Geometry for the wavy set ring. Pure functions: one progress value in, one SVG path out. */

export interface WaveRingShape {
  /** 0–1 within the current minute. Drives the sweep, the wave depth and the wiggle. */
  progress: number;
  waveAmplitude: number;
  /** Waves per full circle. */
  waveFrequency: number;
  radius: number;
  center: number;
  /** Set to false for reduced motion. */
  wiggle?: boolean;
}

const TAU = Math.PI * 2;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smoothstep = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};

const point = (c: number, r: number, a: number) =>
  `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;

/** The filled arc. Angle 0 is 3 o’clock; the SVG is rotated so it starts at 12 and runs clockwise. */
export function waveArcPath({ progress, waveAmplitude, waveFrequency, radius, center, wiggle = true }: WaveRingShape): string {
  const p = clamp(progress);
  if (p < 0.001) return "";
  // Flat at 0% and 100%, full depth in between.
  const amp = waveAmplitude * smoothstep(p / 0.15) * smoothstep((1 - p) / 0.1);
  // Crests sink and rise every 2 s of timer time (30 times a minute), so pausing freezes them.
  const bob = wiggle ? Math.cos(TAU * p * 30) : 1;
  const n = Math.round(waveFrequency);
  const steps = Math.ceil(p * 720);
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const f = (p * i) / steps;
    const r = radius + amp * smoothstep(f / 0.05) * bob * Math.sin(n * TAU * f);
    d += `${i ? "L" : "M"}${point(center, r, f * TAU)}`;
  }
  return d;
}

/** The smooth, not-yet-filled part, with a small gap around the caps. */
export function trackArcPath(progress: number, radius: number, center: number): string {
  const p = clamp(progress);
  const from = p < 0.001 ? 0 : p + 0.028;
  const to = p < 0.001 ? 1 : 0.972;
  if (to <= from) return "";
  let d = "";
  for (let i = 0; i <= 180; i++) {
    d += `${i ? "L" : "M"}${point(center, radius, (from + ((to - from) * i) / 180) * TAU)}`;
  }
  return d;
}
