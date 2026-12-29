/** Geometry for the wavy set ring. Pure functions: one progress value in, one SVG path out. */

export interface WaveRingShape {
  /** 0–1 within the current minute. Drives the sweep and the wave flow. */
  progress: number;
  waveAmplitude: number;
  /** Waves per full circle. */
  waveFrequency: number;
  radius: number;
  center: number;
  /** Drives the wave flow when it differs from the sweep (the finished ring as it fades). */
  flow?: number;
  /** Set to false to hold the waves still (reduced motion). */
  wiggle?: boolean;
}

const TAU = Math.PI * 2;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** One wave passes a point every 2 s of timer time, so 30 per minute. */
const CYCLES_PER_MINUTE = 30;
/** Space between the arc and the track, as a share of the circle (9°). */
const GAP = 0.025;

const point = (c: number, r: number, a: number) =>
  `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;

/**
 * The filled arc. Angle 0 is 3 o’clock; the SVG is rotated so it starts at 12 and runs clockwise.
 * The waves keep one depth from end to end and flow counter-clockwise, against the sweep.
 */
export function waveArcPath({ progress, waveAmplitude, waveFrequency, radius, center, wiggle = true, flow = progress }: WaveRingShape): string {
  const p = clamp(progress);
  if (p < 0.001) return "";
  const n = Math.round(waveFrequency);
  // Tied to progress (timer time), so the waves stop when the timer stops.
  const phase = wiggle ? TAU * CYCLES_PER_MINUTE * flow : 0;
  const steps = Math.ceil(p * 720);
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const a = ((p * i) / steps) * TAU;
    d += `${i ? "L" : "M"}${point(center, radius + waveAmplitude * Math.sin(n * a + phase), a)}`;
  }
  return d;
}

/** The smooth, not-yet-filled part, with a small gap around the caps. */
export function trackArcPath(progress: number, radius: number, center: number): string {
  const p = clamp(progress);
  const from = p < 0.001 ? 0 : p + GAP;
  const to = p < 0.001 ? 1 : 1 - GAP;
  if (to <= from) return "";
  let d = "";
  for (let i = 0; i <= 180; i++) {
    d += `${i ? "L" : "M"}${point(center, radius, (from + ((to - from) * i) / 180) * TAU)}`;
  }
  return d;
}
