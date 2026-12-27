import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import '@fontsource-variable/estedad';
import './globals.css';
import { Providers } from './providers';
import { AppShell } from '../src/components/AppShell';
import { ScrollToTop } from '../src/components/ScrollToTop';

// Estedad (imported above, self-hosted) is the app font. Vazirmatn stays as its
// fallback, so it is not preloaded.
const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  preload: false,
  variable: '--font-vazirmatn',
  fallback: ['Vazir', 'Tahoma', 'Segoe UI', 'sans-serif'],
});

export const metadata: Metadata = {
  title: 'پالس‌فیت | تمرین هوشمند، حرکت آگاهانه',
  description:
    'برنامه تمرینی شخصی، ثبت ست‌ها هنگام تمرین، تایمر تناوبی و آمار پیشرفت، همه در یک اپ ساده و آرام.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`dark ${vazirmatn.variable}`}
      data-theme="dark"
    >
      <body className="min-h-screen bg-app text-token-primary transition-colors duration-200">
        <Providers>
          <ScrollToTop />
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
