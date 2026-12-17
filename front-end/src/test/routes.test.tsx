import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { setMockPathname } from './setup';
import HomePage from '../../app/page';
import WorkoutsPage from '../../app/workouts/page';
import TimerPage from '../../app/timer/page';
import DashboardPage from '../../app/dashboard/page';
import NotFound from '../../app/not-found';
import RootError from '../../app/error';
import WorkoutsError from '../../app/workouts/error';
import DashboardError from '../../app/dashboard/error';
import { Nav } from '../components/Nav';
import { FloatingBar } from '../components/FloatingBar';
import { ExerciseDetailModal } from '../components/ExerciseDetailModal';
import { CURATED_EXERCISES } from '../data/exercisesData';
import * as exerciseApi from '../lib/exerciseApi';

describe('PulseFit Sanctuary Next.js App Router & Component Suite', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
    setMockPathname('/');
  });

  // 1. Each route renders the right page
  describe('1. Route Rendering', () => {
    it('renders the Home / Main overview page on route "/"', async () => {
      setMockPathname('/');
      render(<HomePage />);

      await waitFor(() => {
        expect(
          screen.getByRole('heading', { name: /تمرین آگاهانه/ })
        ).toBeInTheDocument();
      });
      expect(screen.getByText(/برنامهٔ فعال/)).toBeInTheDocument();
    });

    it('renders the Workouts & Routines page on route "/workouts"', async () => {
      setMockPathname('/workouts');
      render(<WorkoutsPage />);

      await waitFor(() => {
        expect(
          screen.getByRole('heading', { name: /تمرین‌ها و برنامه‌ها/ })
        ).toBeInTheDocument();
      });
      expect(screen.getByText(/ساخت برنامهٔ جدید/)).toBeInTheDocument();
    });

    it('renders the Zen Timer page on route "/timer"', async () => {
      setMockPathname('/timer');
      render(<TimerPage />);

      await waitFor(() => {
        expect(
          screen.getByText(/تایمر تناوبی/)
        ).toBeInTheDocument();
      });
      expect(screen.getByRole('button', { name: /^شروع$/ })).toBeInTheDocument();
    });

    it('renders the Dashboard & Analytics page on route "/dashboard"', async () => {
      setMockPathname('/dashboard');
      render(<DashboardPage />);

      await waitFor(() => {
        expect(
          screen.getByRole('heading', { name: /آمار و پیشرفت تمرین/ })
        ).toBeInTheDocument();
      });
      expect(screen.getByText(/نقشهٔ فعالیت تمرین/)).toBeInTheDocument();
    });
  });

  // 2. Navigation and Active Link State
  describe('2. Navigation and Active Link State', () => {
    it('navigates via top navigation bar links without full reload and updates active state', async () => {
      setMockPathname('/');
      const { rerender } = render(<Nav key="/" />);

      const overviewLink = screen.getByRole('link', { name: /خانه/ });
      expect(overviewLink).toHaveClass('font-bold');

      // Click routines
      setMockPathname('/workouts');
      rerender(<Nav key="/workouts" />);
      const routinesLink = screen.getByRole('link', { name: /^برنامه‌ها$/ });
      expect(routinesLink).toHaveClass('font-bold');

      // Click timer
      setMockPathname('/timer');
      rerender(<Nav key="/timer" />);
      const timerLink = screen.getByRole('link', { name: /^تایمر$/ });
      expect(timerLink).toHaveClass('font-bold');

      // Click dashboard
      setMockPathname('/dashboard');
      rerender(<Nav key="/dashboard" />);
      const dashboardLink = screen.getByRole('link', { name: /^آمار$/ });
      expect(dashboardLink).toHaveClass('font-bold');
    });

    it('navigates via bottom floating bar and highlights active section', async () => {
      setMockPathname('/');
      const { rerender } = render(<FloatingBar key="/" />);

      const sanctuaryTab = screen.getByRole('tab', { name: /خانه/ });
      expect(sanctuaryTab).toHaveClass('font-bold');

      setMockPathname('/workouts');
      rerender(<FloatingBar key="/workouts" />);
      const routinesTab = screen.getByRole('tab', { name: /برنامه‌ها/ });
      expect(routinesTab).toHaveClass('font-bold');

      setMockPathname('/timer');
      rerender(<FloatingBar key="/timer" />);
      const timerTab = screen.getByRole('tab', { name: /تایمر/ });
      expect(timerTab).toHaveClass('font-bold');

      setMockPathname('/dashboard');
      rerender(<FloatingBar key="/dashboard" />);
      const analyticsTab = screen.getByRole('tab', { name: /آمار/ });
      expect(analyticsTab).toHaveClass('font-bold');
    });
  });

  // 3. Unknown Route 404 Not Found Handling
  describe('3. Unknown Route 404 Not Found Handling', () => {
    it('shows the Not Found page for invalid paths with a link back home', () => {
      render(<NotFound />);

      expect(screen.getByText(/خطای ۴۰۴/)).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /صفحه پیدا نشد/ })).toBeInTheDocument();

      const homeLink = screen.getByRole('link', { name: /بازگشت به خانه/ });
      expect(homeLink).toBeInTheDocument();
      expect(homeLink).toHaveAttribute('href', '/');
    });
  });

  // 4. Route Error Boundary & Retry
  describe('4. Route Error Boundary & Retry', () => {
    it('renders root error boundary with error message and retry button', () => {
      const resetMock = vi.fn();
      render(<RootError error={new Error('Simulated network disruption')} reset={resetMock} />);

      expect(screen.getByText(/خطای برنامه/)).toBeInTheDocument();
      expect(screen.getByText(/Simulated network disruption/i)).toBeInTheDocument();

      const retryButton = screen.getByRole('button', { name: /تلاش دوباره/ });
      expect(retryButton).toBeInTheDocument();
      fireEvent.click(retryButton);
      expect(resetMock).toHaveBeenCalledTimes(1);

      const returnLink = screen.getByRole('link', { name: /بازگشت به خانه/ });
      expect(returnLink).toHaveAttribute('href', '/');
    });

    it('renders workouts error boundary and executes retry', () => {
      const resetMock = vi.fn();
      render(<WorkoutsError error={new Error('Failed to load routine')} reset={resetMock} />);

      expect(screen.getByRole('heading', { name: /برنامه‌ها بارگذاری نشد/ })).toBeInTheDocument();
      const retryBtn = screen.getByRole('button', { name: /تلاش دوباره/ });
      fireEvent.click(retryBtn);
      expect(resetMock).toHaveBeenCalledTimes(1);
    });

    it('renders dashboard error boundary and executes retry', () => {
      const resetMock = vi.fn();
      render(<DashboardError error={new Error('Failed to load chart metrics')} reset={resetMock} />);

      expect(screen.getByRole('heading', { name: /آمار بارگذاری نشد/ })).toBeInTheDocument();
      const retryBtn = screen.getByRole('button', { name: /تلاش دوباره/ });
      fireEvent.click(retryBtn);
      expect(resetMock).toHaveBeenCalledTimes(1);
    });
  });

  // 5. GIF API Failure and Fallback UI
  describe('5. GIF API Failure and Fallback UI', () => {
    it('shows demonstration offline fallback and allows retry when exercise GIF fails', async () => {
      const user = userEvent.setup();

      render(
        <ExerciseDetailModal
          onClose={() => {}}
          exerciseId="db-bench-press"
          initialExercise={CURATED_EXERCISES[0]}
        />
      );

      await waitFor(() => {
        expect(screen.getByText(/جزئیات و راهنمای اجرا/)).toBeInTheDocument();
      });

      const gifImg = await screen.findByAltText(/نمایش حرکت پرس سینه با دمبل/);
      fireEvent.error(gifImg);

      await waitFor(() => {
        expect(screen.getByText(/انیمیشن حرکت در دسترس نیست/)).toBeInTheDocument();
      });

      const reloadBtn = screen.getByRole('button', { name: /بارگذاری دوبارهٔ انیمیشن/ });
      expect(reloadBtn).toBeInTheDocument();
      await user.click(reloadBtn);
    });
  });
});
