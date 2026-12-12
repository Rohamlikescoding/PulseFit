import type { ClientSession, SignupInput } from '../../types/auth';
import { validateSignup } from './validation';
import {
  EmailTakenError,
  clearSession,
  createUser,
  currentSession,
  loginCoach,
  loginUser,
} from './localAuth';

export type ApiResult =
  | { ok: true; session: ClientSession }
  | { ok: false; error: string; fields?: Record<string, string> };

const INVALID: ApiResult = { ok: false, error: 'Invalid credentials' };

/** Same surface as the old fetch-based client, but fully browser-side (no server). */
export const authApi = {
  async login(role: 'user' | 'coach', identifier: string, password: string): Promise<ApiResult> {
    if (!identifier || !password) return { ok: false, error: 'Missing credentials' };
    try {
      const session =
        role === 'coach' ? loginCoach(identifier, password) : await loginUser(identifier, password);
      return session ? { ok: true, session } : INVALID;
    } catch {
      return { ok: false, error: 'Something went wrong' };
    }
  },
  async signup(input: SignupInput): Promise<ApiResult> {
    const result = validateSignup(input);
    if (!result.ok) return { ok: false, error: 'Invalid input', fields: result.errors as Record<string, string> };
    try {
      return { ok: true, session: await createUser(result.value) };
    } catch (err) {
      if (err instanceof EmailTakenError) {
        return { ok: false, error: 'Invalid input', fields: { email: 'An account with this email already exists' } };
      }
      return { ok: false, error: 'Could not create account' };
    }
  },
  async me(): Promise<ClientSession | null> {
    try {
      return currentSession();
    } catch {
      return null;
    }
  },
  async logout(): Promise<void> {
    clearSession();
  },
};
