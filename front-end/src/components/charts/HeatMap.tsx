'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { formatDateIso } from '../../lib/schedule';
import { SessionLog } from '../../types/workout';
import {
  JALALI_MONTHS,
  WEEKDAY_NAMES_FA,
  WEEKDAY_SHORT_FA,
  WEEK_ORDER,
  faNumber,
  formatJalaliFull,
  toJalali,
} from '../../lib/fa';

interface HeatMapProps {
  sessionLogs: SessionLog[];
  referenceDate?: Date;
}

interface DayCell {
  date: Date;
  dateIso: string;
  count: number;
  totalSets: number;
  totalVolume: number;
  dayName: string;
}

export const HeatMap: React.FC<HeatMapProps> = ({
  sessionLogs,
  referenceDate = new Date(),
}) => {
  // Aggregate session logs by date string
  const logsByDate = useMemo(() => {
    const map = new Map<string, { count: number; totalSets: number; totalVolume: number }>();
    sessionLogs.forEach((log) => {
      const existing = map.get(log.date) || { count: 0, totalSets: 0, totalVolume: 0 };
      const setsCount = (log.exercises || []).reduce(
        (acc, ex) => acc + (ex.sets ? ex.sets.length : 0),
        0
      );
      const volume = (log.exercises || []).reduce(
        (acc, ex) =>
          acc +
          (ex.sets || []).reduce(
            (sAcc, s) => sAcc + (s.reps || 0) * (s.weight || 0),
            0
          ),
        0
      );

      map.set(log.date, {
        count: existing.count + 1,
        totalSets: existing.totalSets + setsCount,
        totalVolume: existing.totalVolume + volume,
      });
    });
    return map;
  }, [sessionLogs]);

  // Compute 52 weeks ending at referenceDate
  const { weeks, monthLabels } = useMemo(() => {
    const ref = new Date(referenceDate);
    const dayOfWeek = ref.getDay();

    // Persian week: Saturday first, Friday last. Each column is one week.
    const daysUntilFriday = (5 - dayOfWeek + 7) % 7;
    const endDate = new Date(ref);
    endDate.setDate(ref.getDate() + daysUntilFriday);

    const totalDays = 52 * 7;
    const startDate = new Date(endDate);
    startDate.setDate(endDate.getDate() - totalDays + 1);

    const weeksArray: DayCell[][] = [];
    const months: { label: string; weekIndex: number }[] = [];
    let currentWeek: DayCell[] = [];
    let lastMonth = -1;

    for (let i = 0; i < totalDays; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);
      const iso = formatDateIso(d);
      const data = logsByDate.get(iso);

      const cell: DayCell = {
        date: d,
        dateIso: iso,
        count: data?.count || 0,
        totalSets: data?.totalSets || 0,
        totalVolume: data?.totalVolume || 0,
        dayName: WEEKDAY_NAMES_FA[d.getDay()],
      };

      currentWeek.push(cell);

      if (currentWeek.length === 7) {
        const weekIndex = weeksArray.length;
        // Month labels follow the Jalali calendar.
        const firstDayOfMonth = toJalali(currentWeek[0].date).month;
        if (firstDayOfMonth !== lastMonth) {
          months.push({
            label: JALALI_MONTHS[firstDayOfMonth - 1],
            weekIndex,
          });
          lastMonth = firstDayOfMonth;
        }

        weeksArray.push(currentWeek);
        currentWeek = [];
      }
    }

    return { weeks: weeksArray, monthLabels: months };
  }, [referenceDate, logsByDate]);

  const activeDaysCount = useMemo(() => {
    let count = 0;
    weeks.forEach((w) =>
      w.forEach((day) => {
        if (day.totalSets > 0) count++;
      })
    );
    return count;
  }, [weeks]);

  // In RTL the newest weeks sit at the far end (left). Start the scroller there so
  // today is visible on narrow screens.
  const scrollerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollLeft = -el.scrollWidth;
  }, [weeks]);

  const getCellColor = (sets: number) => {
    if (sets === 0) return 'bg-surface-secondary border border-token';
    if (sets <= 4) return 'bg-[#74a87c]/30 border border-[#74a87c]/40';
    if (sets <= 8) return 'bg-[#74a87c]/60 border border-[#74a87c]/70';
    if (sets <= 12) return 'bg-[#74a87c] border border-[#5d8b64]';
    return 'bg-[#9dd3a4] border border-[#b9f0bf]';
  };

  return (
    <div className="card-token p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-token-primary ">
            نقشهٔ فعالیت تمرین
          </h2>
          <p className="text-xs text-token-muted mt-0.5">
            پیوستگی تمرین‌های ۵۲ هفتهٔ گذشته
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono text-accent-brand font-bold">
            {faNumber(activeDaysCount)} روز فعال
          </span>
          <div className="flex items-center gap-1">
            <span className="text-token-subtle text-xs">کمتر</span>
            <span className="h-2.5 w-2.5 rounded-sm bg-surface-secondary border border-token" />
            <span className="h-2.5 w-2.5 rounded-sm bg-[#74a87c]/30" />
            <span className="h-2.5 w-2.5 rounded-sm bg-[#74a87c]/60" />
            <span className="h-2.5 w-2.5 rounded-sm bg-[#74a87c]" />
            <span className="text-token-subtle text-xs">بیشتر</span>
          </div>
        </div>
      </div>

      {/* Grid container with horizontal scroll */}
      <div ref={scrollerRef} className="overflow-x-auto pb-2">
        <div className="inline-block min-w-[880px] select-none">
          {/* Months header */}
          <div className="relative h-5 mb-1 ms-8 text-xs text-token-muted">
            {monthLabels.map((m, idx) => (
              <span
                key={idx}
                className="absolute whitespace-nowrap"
                style={{ insetInlineStart: `${m.weekIndex * 16}px` }}
              >
                {m.label}
              </span>
            ))}
          </div>

          {/* Grid rows */}
          <div className="flex gap-2">
            {/* Weekday indicators */}
            <div
              className="flex flex-col gap-[3px] text-[11px] leading-[13px] text-token-muted w-6 shrink-0 text-center"
              aria-hidden="true"
            >
              {WEEK_ORDER.map((wd, i) => (
                <span key={wd} className="h-[13px]">
                  {i % 2 === 0 ? WEEKDAY_SHORT_FA[wd] : ''}
                </span>
              ))}
            </div>

            {/* Weeks columns */}
            <div className="flex gap-[3px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.map((day) => {
                    const titleText = `${formatJalaliFull(day.date)}: ${
                      day.totalSets > 0
                        ? `${faNumber(day.totalSets)} ست، حجم ${faNumber(Math.round(day.totalVolume))}`
                        : 'تمرینی نبوده'
                    }`;

                    return (
                      <div
                        key={day.dateIso}
                        title={titleText}
                        className={`h-[13px] w-[13px] rounded-[3px] transition-all hover:scale-125 hover:z-20 cursor-pointer ${getCellColor(
                          day.totalSets
                        )}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
