import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { AppShell } from '../src/components/AppShell';
import { ScrollToTop } from '../src/components/ScrollToTop';

// Self-hosted at build time: no render-blocking request to fonts.googleapis.com,
// no font swap shift. The variable feeds --font-sans in globals.css.
const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  display: 'swap',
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
