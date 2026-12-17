import React from 'react';
import Link from 'next/link';
import { Compass, Home, Dumbbell, Timer } from 'lucide-react';

export const metadata = {
  title: 'پالس‌فیت | صفحه پیدا نشد',
};

export default function NotFound() {
  return (
    <div className="py-20 px-4 max-w-lg mx-auto text-center space-y-6">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-surface-secondary border border-token flex items-center justify-center text-[#74a87c] shadow-sm">
        <Compass className="w-8 h-8 animate-pulse" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-mono text-token-muted block">
          خطای ۴۰۴
        </span>
        <h1 className="text-3xl font-extrabold font-serif-editorial text-token-primary ">
          صفحه پیدا نشد
        </h1>
        <p className="text-xs sm:text-sm text-token-muted leading-relaxed">
          این صفحه وجود نداره یا جابه‌جا شده. یکی از گزینه‌های زیر را انتخاب کنید و تمرین را ادامه بدید.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
        <Link
          href="/"
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl btn-primary-token flex items-center justify-center gap-2 text-xs font-bold"
        >
          <Home className="w-4 h-4" />
          <span>بازگشت به خانه</span>
        </Link>
        <Link
          href="/workouts"
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl btn-secondary-token flex items-center justify-center gap-2 text-xs font-semibold"
        >
          <Dumbbell className="w-4 h-4 text-[#d9c3a5]" />
          <span>رفتن به برنامه‌ها</span>
        </Link>
        <Link
          href="/timer"
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl btn-secondary-token flex items-center justify-center gap-2 text-xs font-semibold"
        >
          <Timer className="w-4 h-4 text-[#74a87c]" />
          <span>تایمر</span>
        </Link>
      </div>
    </div>
  );
}
