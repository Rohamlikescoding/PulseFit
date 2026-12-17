'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { LogIn, ShieldCheck, Sparkles, UserPlus, Users, X } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

// sessionStorage is scoped to a single browser tab, so the popup shows once per new tab.
const SEEN_KEY = 'pulsefit-new-features-seen';

const FEATURES = [
  { icon: Users, title: 'پیدا کردن مربی', desc: 'از صفحهٔ برنامه‌ها، مربی‌های متناسب با هدفتون را ببینید.' },
  { icon: ShieldCheck, title: 'فضای کاری مربی', desc: 'مربی‌ها پنل مخصوص خودشان را دارند تا پیشرفت شاگردها را دنبال کنند.' },
  { icon: UserPlus, title: 'حساب کاربری اختیاری', desc: 'با ساخت پروفایل، پیشنهادها شخصی‌تر می‌شن. بدون حساب هم می‌تونید تمرین کنید.' },
];

export const NewFeaturesBanner: React.FC = () => {
  const status = useAuthStore((s) => s.status);
  const loggedIn = useAuthStore((s) => s.session !== null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Wait for the session check so logged-in people never see a flash of the popup.
    if (status !== 'ready' || loggedIn) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
      setOpen(true);
    } catch {
      /* storage blocked: skip the popup rather than nagging on every page */
    }
  }, [status, loggedIn]);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && dismiss();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-[color:var(--color-bg-app)]/85" onClick={dismiss}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-features-title"
        onClick={(e) => e.stopPropagation()}
        className="card-token w-full max-w-md p-6 space-y-5 glow-sanctuary relative"
      >
        <button type="button" onClick={dismiss} aria-label="بستن" className="absolute top-3 end-3 p-2 rounded-xl text-token-muted hover:text-token-primary cursor-pointer">
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-1 pe-8">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-accent-brand">
            <Sparkles className="h-3.5 w-3.5" /> تازه‌ها
          </span>
          <h2 id="new-features-title" className="mt-1 text-xl font-extrabold">
            مربی و حساب کاربری اضافه شد
          </h2>
        </div>

        <ul className="space-y-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-token bg-accent-subtle text-accent-brand">
                <Icon className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-sm font-bold text-token-primary">{title}</span>
                <span className="block text-xs text-token-muted">{desc}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <Link href="/login" onClick={dismiss} className="flex-1 min-h-[48px] rounded-2xl btn-primary-token text-sm flex items-center justify-center gap-2">
            <LogIn className="h-4 w-4" /> ورود
          </Link>
          <button type="button" onClick={dismiss} className="min-h-[48px] px-5 rounded-2xl btn-secondary-token text-xs cursor-pointer">
            بعداً
          </button>
        </div>
      </div>
    </div>
  );
};
