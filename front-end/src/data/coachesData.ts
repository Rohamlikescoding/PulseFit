import type { FitnessGoal } from '../types/auth';

export interface CoachProfile {
  id: string;
  name: string;
  title: string;
  photo: string;
  rating: number;
  reviews: number;
  clients: number;
  pricePerMonth: number;
  specialties: string[];
  goals: FitnessGoal[];
  bio: string;
}

// Placeholder data + portrait photos (randomuser.me). Swap for the real coaches API later.
export const COACHES: CoachProfile[] = [
  {
    id: 'coach-maya',
    name: 'مایا احمدی',
    title: 'مربی قدرتی و پاورلیفتینگ',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 4.9,
    reviews: 212,
    clients: 38,
    pricePerMonth: 1800000,
    specialties: ['قدرت', 'هالتر', 'تکنیک'],
    goals: ['strength', 'muscle'],
    bio: 'ده سال همراهی با ورزشکارها، از اولین اسکوات تا اولین مسابقه.',
  },
  {
    id: 'coach-daniel',
    name: 'دانیال کاظمی',
    title: 'متخصص ترکیب بدنی',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 4.8,
    reviews: 167,
    clients: 44,
    pricePerMonth: 1600000,
    specialties: ['چربی‌سوزی', 'حجم‌دهی', 'تغذیه'],
    goals: ['fat-loss', 'muscle'],
    bio: 'چربی‌سوزی پایدار، بدون از دست دادن عضله‌ای که برایش زحمت کشیدید.',
  },
  {
    id: 'coach-sofia',
    name: 'سوفیا رضایی',
    title: 'مربی انعطاف و حرکات اصلاحی',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 4.9,
    reviews: 98,
    clients: 27,
    pricePerMonth: 1400000,
    specialties: ['انعطاف', 'ریکاوری', 'یوگا'],
    goals: ['mobility', 'general'],
    bio: 'اول بدون درد حرکت کنید، بعد قوی بشید. پیشرفت آرام و اصولی.',
  },
  {
    id: 'coach-kenji',
    name: 'کیان واحدی',
    title: 'مربی استقامت و آمادگی جسمانی',
    photo: 'https://randomuser.me/api/portraits/men/75.jpg',
    rating: 4.7,
    reviews: 131,
    clients: 31,
    pricePerMonth: 1500000,
    specialties: ['دویدن', 'تمرین تناوبی', 'استقامت'],
    goals: ['endurance', 'fat-loss', 'general'],
    bio: 'ماراتن‌دونده‌ای که مربی شد. موتوری بسازید که دوام بیاره.',
  },
];

export interface CoachClient {
  id: string;
  name: string;
  photo: string;
  program: string;
  adherence: number; // 0-100
  lastSession: string;
  status: 'on-track' | 'needs-attention' | 'new';
}

export const COACH_CLIENTS: CoachClient[] = [
  { id: 'c1', name: 'الهام حیدری', photo: 'https://randomuser.me/api/portraits/women/12.jpg', program: 'بالا/پایین‌تنه، ۴ روزه', adherence: 94, lastSession: 'امروز', status: 'on-track' },
  { id: 'c2', name: 'لیام نوروزی', photo: 'https://randomuser.me/api/portraits/men/20.jpg', program: 'پوش / پول / لگ', adherence: 61, lastSession: '۴ روز پیش', status: 'needs-attention' },
  { id: 'c3', name: 'آیدا رحمانی', photo: 'https://randomuser.me/api/portraits/women/26.jpg', program: 'تمام بدن، ۳ روزه', adherence: 88, lastSession: 'دیروز', status: 'on-track' },
  { id: 'c4', name: 'توماج رضوی', photo: 'https://randomuser.me/api/portraits/men/54.jpg', program: 'پایهٔ قدرتی', adherence: 100, lastSession: 'امروز', status: 'new' },
  { id: 'c5', name: 'هانیه برزگر', photo: 'https://randomuser.me/api/portraits/women/79.jpg', program: 'بازسازی انعطاف', adherence: 47, lastSession: '۹ روز پیش', status: 'needs-attention' },
];
