import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { AppShell } from '../src/components/AppShell';
import { ScrollToTop } from '../src/components/ScrollToTop';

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
    <html lang="fa" dir="rtl" className="dark" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-app text-token-primary selection:bg-[#74a87c]/30 selection:text-[#9dd3a4] transition-colors duration-200">
        <Providers>
          <ScrollToTop />
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
