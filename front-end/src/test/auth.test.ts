import { describe, it, expect, beforeEach } from 'vitest';
import { safeNext, SESSION_STORAGE_KEY } from '../lib/auth/session';
import { validateSignup } from '../lib/auth/validation';
import { authApi } from '../lib/auth/client';

describe('local session', () => {
  beforeEach(() => window.localStorage.clear());

  const signup = {
    name: 'Roham', email: 'Roham@Test.com', password: 'password123',
    age: 28, heightCm: 180, weightKg: 78, goal: 'muscle', experience: 'beginner',
  } as const;

  it('signs up, persists the session and restores it via me()', async () => {
    const res = await authApi.signup(signup);
    expect(res.ok).toBe(true);
    expect(window.localStorage.getItem(SESSION_STORAGE_KEY)).toBeTruthy();
    const me = await authApi.me();
    expect(me).toMatchObject({ role: 'user', user: { email: 'roham@test.com', name: 'Roham' } });
    expect(JSON.stringify(me)).not.toContain('passwordHash');
  });

  it('rejects duplicate emails and invalid payloads', async () => {
    await authApi.signup(signup);
    const dup = await authApi.signup(signup);
    expect(dup.ok).toBe(false);
    if (!dup.ok) expect(dup.fields?.email).toMatch(/قبلاً حساب ساخته شده/);
    const bad = await authApi.signup({ ...signup, email: 'nope' });
    expect(bad.ok).toBe(false);
  });

  it('logs in with the right password only, and logs out', async () => {
    await authApi.signup(signup);
    await authApi.logout();
    expect(await authApi.me()).toBeNull();
    expect((await authApi.login('user', 'roham@test.com', 'wrong-pass')).ok).toBe(false);
    expect((await authApi.login('user', ' ROHAM@test.com ', 'password123')).ok).toBe(true);
    expect(await authApi.me()).toMatchObject({ role: 'user' });
    await authApi.logout();
    expect(await authApi.me()).toBeNull();
  });

  it('logs in the demo coach and rejects bad coach credentials', async () => {
    expect((await authApi.login('coach', 'admin', 'nope')).ok).toBe(false);
    const ok = await authApi.login('coach', 'admin', 'admin123');
    expect(ok.ok).toBe(true);
    expect(await authApi.me()).toMatchObject({ role: 'coach' });
  });

  it('drops expired or corrupted sessions', async () => {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ sub: 'x', role: 'coach', name: 'C', exp: 1 }));
    expect(await authApi.me()).toBeNull();
    window.localStorage.setItem(SESSION_STORAGE_KEY, '{not json');
    expect(await authApi.me()).toBeNull();
  });
});

describe('safeNext', () => {
  it('allows only same-site relative paths', () => {
    expect(safeNext('/workouts')).toBe('/workouts');
    expect(safeNext('//evil.com')).toBe('/');
    expect(safeNext('https://evil.com')).toBe('/');
    expect(safeNext('/\\evil.com')).toBe('/');
    expect(safeNext(null)).toBe('/');
  });
});

describe('validateSignup', () => {
  const good = {
    name: 'Roham', email: 'Roham@Test.com', password: 'password123',
    age: 28, heightCm: 180, weightKg: 78, goal: 'muscle', experience: 'beginner',
  };
  it('accepts a valid payload and normalises email', () => {
    const r = validateSignup(good);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.email).toBe('roham@test.com');
  });
  it('reports every invalid field', () => {
    const r = validateSignup({ ...good, email: 'nope', password: 'short', age: 5, goal: 'x' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['age', 'email', 'goal', 'password']);
  });
});
