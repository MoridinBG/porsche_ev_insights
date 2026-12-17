import { readSaved, removeSaved, saveText } from '../../shared/storage';
import { STORAGE_KEYS } from '../../shared/storageKeys';

// In development, the API runs as a separate process (server/index.ts) with the same paths
export const API_BASE = `${import.meta.env.DEV ? 'http://localhost:3001' : ''}/api/porsche`;

const REFRESH_BEFORE_MS = 5 * 60 * 1000;

/** An expired session is returned too, because it can still be refreshed. */
export const getStoredSession = () => readSaved(STORAGE_KEYS.SESSION);
export const expiresSoon = () => Date.now() > Number(readSaved(STORAGE_KEYS.SESSION_EXPIRY)) - REFRESH_BEFORE_MS;

const listeners = new Set<() => void>();
const notifyListeners = () => listeners.forEach(listener => listener());

/** Calls the listener after each sign-in, sign-out and session renewal, also in other browser tabs. Returns a function that stops this. */
export function subscribeToSession(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

interface SessionAnswer {
  sessionId: string;
  /** Seconds */
  expiresIn: number;
}

function storeSession({ sessionId, expiresIn }: SessionAnswer) {
  saveText(STORAGE_KEYS.SESSION, sessionId);
  saveText(STORAGE_KEYS.SESSION_EXPIRY, String(Date.now() + expiresIn * 1000));
  notifyListeners();
}

export function clearSession() {
  removeSaved(STORAGE_KEYS.SESSION);
  removeSaved(STORAGE_KEYS.SESSION_EXPIRY);
  notifyListeners();
}

const post = (path: string, body: object) =>
  fetch(`${API_BASE}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

export async function checkServerAvailable() {
  try {
    return (await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(5000) })).ok;
  } catch {
    return false;
  }
}

export interface Captcha {
  image: string;
  session: string;
}

/** Signs in and saves the session. Returns a captcha when Porsche asks for one, otherwise null. */
export async function login(email: string, password: string, captcha?: { code: string; session: string }): Promise<Captcha | null> {
  const response = await post('/login', { email, password, ...(captcha && { captchaCode: captcha.code, captchaSession: captcha.session }) });
  if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Server returned an invalid response');
  const data = await response.json();
  if (response.status === 400 && data.captchaRequired) return { image: data.captchaImage, session: data.captchaSession };
  if (!response.ok) throw new Error(data.error || 'Login failed');
  storeSession(data);
  return null;
}

async function requestNewToken() {
  const sessionId = getStoredSession();
  if (!sessionId) return false;
  try {
    const response = await post('/refresh', { sessionId });
    if (response.status === 401) clearSession();
    if (!response.ok) return false;
    const data = await response.json();
    storeSession({ sessionId: data.sessionId || sessionId, expiresIn: data.expiresIn });
    return true;
  } catch {
    return false; // A network problem does not make the session invalid
  }
}

let pendingRefresh: Promise<boolean> | null = null;

/** Returns whether there is a new token. Parallel requests share one refresh, because Porsche may replace the refresh token on each use. */
export function refreshToken() {
  pendingRefresh ??= requestNewToken().finally(() => { pendingRefresh = null; });
  return pendingRefresh;
}

export async function logout() {
  const sessionId = getStoredSession();
  if (sessionId) await post('/logout', { sessionId }).catch(() => undefined); // Signing out works without the server too
  clearSession();
}
