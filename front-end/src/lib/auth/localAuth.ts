/**
 * DEMO-ONLY browser auth for the static (GitHub Pages) build.
 * Users + session live in localStorage; passwords are PBKDF2-hashed with Web Crypto.
 * Anyone with devtools can read/alter this data, and the coach credentials below are
 * shipped in the JS bundle, so never treat this as real security.
 * Replace with the Django backend (see DJANGO_BACKEND_GUIDE.md) for real accounts.
 */
import type { ClientSession, PublicUser, SignupInput } from '../../types/auth';
import { SESSION_STORAGE_KEY, SESSION_TTL_SECONDS, type Session } from './session';

const USERS_KEY = 'pf_users';
const ITERATIONS = 100_000;

export const COACH_DISPLAY_NAME = 'Head Coach';
const COACH = {
  username: process.env.NEXT_PUBLIC_COACH_USERNAME || 'admin',
  password: process.env.NEXT_PUBLIC_COACH_PASSWORD || 'admin123',
};

interface StoredUser extends PublicUser {
  passwordHash: string; // "salt:hash" (hex)
}

export class EmailTakenError extends Error {}

const enc = new TextEncoder();
const toHex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
const fromHex = (h: string) => {
  const out = new Uint8Array(new ArrayBuffer(h.length / 2));
  for (let i = 0; i < out.length; i++) out[i] = parseInt(h.slice(i * 2, i * 2 + 2), 16);
  return out;
};

async function derive(password: string, salt: Uint8Array<ArrayBuffer>): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS }, key, 256);
  return new Uint8Array(bits);
}

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(new ArrayBuffer(16)));
  return `${toHex(salt)}:${toHex(await derive(password, salt))}`;
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [saltHex, keyHex] = stored.split(':');
  if (!saltHex || !keyHex) return false;
  return toHex(await derive(password, fromHex(saltHex))) === keyHex;
}

function readUsers(): StoredUser[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

const toPublic = ({ passwordHash: _ph, ...user }: StoredUser): PublicUser => user;

function saveSession(data: Omit<Session, 'exp'>) {
  const s: Session = { ...data, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS };
  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(s));
}

export function readSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    const valid = s && (s.role === 'user' || s.role === 'coach') && s.exp > Math.floor(Date.now() / 1000);
    if (!valid) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    return s;
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export async function createUser(input: SignupInput): Promise<ClientSession> {
  const users = readUsers();
  if (users.some((u) => u.email === input.email)) throw new EmailTakenError();
  const id = `usr_${toHex(crypto.getRandomValues(new Uint8Array(new ArrayBuffer(8))))}`;
  const user: StoredUser = {
    id,
    name: input.name,
    email: input.email,
    age: input.age,
    heightCm: input.heightCm,
    weightKg: input.weightKg,
    goal: input.goal,
    experience: input.experience,
    createdAt: new Date().toISOString(),
    passwordHash: await hashPassword(input.password),
  };
  writeUsers([...users, user]);
  saveSession({ sub: user.id, role: 'user', name: user.name });
  return { role: 'user', user: toPublic(user) };
}

export async function loginUser(email: string, password: string): Promise<ClientSession | null> {
  const found = readUsers().find((u) => u.email === email.trim().toLowerCase());
  if (!found || !(await verifyPassword(password, found.passwordHash))) return null;
  saveSession({ sub: found.id, role: 'user', name: found.name });
  return { role: 'user', user: toPublic(found) };
}

export function loginCoach(username: string, password: string): ClientSession | null {
  if (username.trim() !== COACH.username || password !== COACH.password) return null;
  saveSession({ sub: COACH.username, role: 'coach', name: COACH_DISPLAY_NAME });
  return { role: 'coach', name: COACH_DISPLAY_NAME };
}

export function currentSession(): ClientSession | null {
  const s = readSession();
  if (!s) return null;
  if (s.role === 'coach') return { role: 'coach', name: s.name };
  const user = readUsers().find((u) => u.id === s.sub);
  return user ? { role: 'user', user: toPublic(user) } : null; // account removed -> logged out
}
