/**
 * Persian (fa-IR) display helpers.
 * Rule: data, form values, URLs and API payloads stay Latin (ASCII digits, ISO dates).
 * Only the display layer goes through these helpers.
 */

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** Latin digits -> Persian digits (for anything a person reads). */
export function fa(input: string | number | null | undefined): string {
  if (input === null || input === undefined) return '';
  return String(input).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** Persian / Arabic-Indic digits (and Persian separators) -> Latin. Run before validating or parsing input. */
export function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
    .replace(/٫/g, '.')
    .replace(/[٬،]/g, '');
}

/** Parse a number typed by the user, accepting Persian digits and «٫». Returns NaN when empty or invalid. */
export function parseLocalizedNumber(input: string): number {
  const s = normalizeDigits(input).trim();
  if (s === '') return NaN;
  return Number(s);
}

/** Unify Arabic letter variants typed on some keyboards (ي ك) into Persian ی ک. */
export function normalizePersianLetters(input: string): string {
  return input.replace(/ي/g, 'ی').replace(/ك/g, 'ک');
}

export interface FaNumberOptions {
  /** Max fraction digits (default 0). Trailing zeros are dropped. */
  maxFraction?: number;
}

/** 12450000 -> ۱۲٬۴۵۰٬۰۰۰ ; 82.5 -> ۸۲٫۵ */
export function faNumber(value: number, opts: FaNumberOptions = {}): string {
  if (!Number.isFinite(value)) return fa(0);
  const maxFraction = opts.maxFraction ?? 0;
  const factor = 10 ** maxFraction;
  const rounded = Math.round(value * factor) / factor;
  const negative = rounded < 0;
  const [intPart, fracPart] = Math.abs(rounded).toString().split('.');
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
  const out = fracPart ? `${grouped}٫${fracPart}` : grouped;
  return fa(`${negative ? '‎-' : ''}${out}`);
}

/** 72 -> ۷۲٪ (percent sign goes after the number) */
export function faPercent(value: number, maxFraction = 0): string {
  return `${faNumber(value, { maxFraction })}٪`;
}

/** Weight with unit after the number: ۸۲٫۵ کیلوگرم */
export function weightUnitLabel(unit: 'kg' | 'lb'): string {
  return unit === 'kg' ? 'کیلوگرم' : 'پوند';
}
export function weightUnitShort(unit: 'kg' | 'lb'): string {
  return unit === 'kg' ? 'کیلو' : 'پوند';
}
export function faWeight(value: number, unit: 'kg' | 'lb', short = false): string {
  return `${faNumber(value, { maxFraction: 1 })} ${short ? weightUnitShort(unit) : weightUnitLabel(unit)}`;
}

/** Seconds -> ۰۱:۳۰ (mm:ss) or ۱:۰۵:۰۰ (h:mm:ss) in Persian digits. */
export function faClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  return fa(h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`);
}

/** ۹۰ ثانیه · ۲ دقیقه · ۱ ساعت و ۱۰ دقیقه */
export function faDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return m > 0 ? `${fa(h)} ساعت و ${fa(m)} دقیقه` : `${fa(h)} ساعت`;
  if (m > 0) return sec > 0 && m < 10 ? `${fa(m)} دقیقه و ${fa(sec)} ثانیه` : `${fa(m)} دقیقه`;
  return `${fa(sec)} ثانیه`;
}

/* ------------------------------------------------------------------ */
/* Jalali (Solar Hijri) calendar                                       */
/* ------------------------------------------------------------------ */

export const JALALI_MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
] as const;

/** Index = JS Date#getDay() (0 = Sunday). */
export const WEEKDAY_NAMES_FA = [
  'یکشنبه',
  'دوشنبه',
  'سه‌شنبه',
  'چهارشنبه',
  'پنجشنبه',
  'جمعه',
  'شنبه',
] as const;

/** One-letter / short labels used in tight grids. Index = getDay(). */
export const WEEKDAY_SHORT_FA = ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'] as const;

/** Persian week starts on Saturday and ends on Friday. Values are JS getDay() numbers. */
export const WEEK_ORDER = [6, 0, 1, 2, 3, 4, 5] as const;

/** Friday is the weekend. */
export const WEEKEND_DAY = 5;

const div = (a: number, b: number) => Math.trunc(a / b);

export function gregorianToJalali(gy: number, gm: number, gd: number): [number, number, number] {
  const gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let jy = gy <= 1600 ? 0 : 979;
  const y = gy <= 1600 ? gy - 621 : gy - 1600;
  const y2 = gm > 2 ? y + 1 : y;
  let days =
    365 * y + div(y2 + 3, 4) - div(y2 + 99, 100) + div(y2 + 399, 400) - 80 + gd + gdm[gm - 1];
  jy += 33 * div(days, 12053);
  days %= 12053;
  jy += 4 * div(days, 1461);
  days %= 1461;
  if (days > 365) {
    jy += div(days - 1, 365);
    days = (days - 1) % 365;
  }
  const jm = days < 186 ? 1 + div(days, 31) : 7 + div(days - 186, 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return [jy, jm, jd];
}

export function toJalali(date: Date): { year: number; month: number; day: number } {
  const [year, month, day] = gregorianToJalali(date.getFullYear(), date.getMonth() + 1, date.getDate());
  return { year, month, day };
}

/** Accepts a Date or an ISO date string (YYYY-MM-DD / full ISO). */
function toDate(input: Date | string): Date {
  if (input instanceof Date) return input;
  return /^\d{4}-\d{2}-\d{2}$/.test(input) ? new Date(`${input}T00:00:00`) : new Date(input);
}

export interface JalaliFormatOptions {
  weekday?: boolean;
  year?: boolean;
  /** 'long' -> «آذر», 'numeric' -> «۹» */
  month?: 'long' | 'numeric' | false;
  day?: boolean;
}

/** formatJalaliDate(d, {weekday, day, month:'long'}) -> «شنبه ۲۲ آذر» */
export function formatJalaliDate(
  input: Date | string,
  opts: JalaliFormatOptions = { weekday: true, day: true, month: 'long' },
): string {
  const d = toDate(input);
  const j = toJalali(d);
  const parts: string[] = [];
  if (opts.weekday) parts.push(WEEKDAY_NAMES_FA[d.getDay()]);
  if (opts.month === 'numeric') {
    const numeric = [opts.year ? j.year : null, j.month, opts.day === false ? null : j.day]
      .filter((x) => x !== null)
      .map((x) => String(x).padStart(2, '0'))
      .join('/');
    parts.push(fa(numeric));
    return parts.join(' ');
  }
  if (opts.day !== false) parts.push(fa(j.day));
  if (opts.month) parts.push(JALALI_MONTHS[j.month - 1]);
  if (opts.year) parts.push(fa(j.year));
  return parts.join(' ');
}

/** ۲۲ آذر ۱۴۰۵ */
export function formatJalaliFull(input: Date | string): string {
  return formatJalaliDate(input, { day: true, month: 'long', year: true });
}

/** Persian clock time «۱۴:۰۵:۳۰» */
export function formatFaTime(date: Date, withSeconds = true): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return fa(withSeconds ? `${hh}:${mm}:${ss}` : `${hh}:${mm}`);
}

/** Relative day wording: امروز، دیروز، فردا، ۳ روز پیش، ۲ روز دیگه */
export function relativeDayLabel(daysAway: number): string {
  if (daysAway === 0) return 'امروز';
  if (daysAway === 1) return 'فردا';
  if (daysAway === -1) return 'دیروز';
  if (daysAway === 2) return 'پس‌فردا';
  return daysAway > 0 ? `${fa(daysAway)} روز دیگه` : `${fa(-daysAway)} روز پیش`;
}

/** Count in Persian digits with a noun: «۳ ست» */
export function faCount(n: number, noun: string): string {
  return `${faNumber(n)} ${noun}`;
}
