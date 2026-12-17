import { API_BASE, clearSession, expiresSoon, getStoredSession, refreshToken } from './session';

/** Error answer of our server. */
export class RequestError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request(path: string, init: RequestInit = {}) {
  if (!getStoredSession()) throw new Error('Not authenticated');
  if (expiresSoon()) await refreshToken();
  return fetch(`${API_BASE}${path}`, { ...init, headers: { ...init.headers, 'x-session-id': getStoredSession() ?? '' } });
}

async function readAnswer(response: Response) {
  if (response.ok) return response.json();
  const { error } = await response.json().catch(() => ({}));
  throw new RequestError(error || 'Request failed', response.status);
}

/** Reads from our API. After a 401, it gets a new token and asks once more. */
export async function get<T>(path: string): Promise<T> {
  let response = await request(path);
  if (response.status === 401) {
    if (!await refreshToken()) throw new Error(getStoredSession() ? 'Could not refresh the session' : 'Session expired');
    response = await request(path);
    if (response.status === 401) {
      clearSession();
      throw new Error('Session expired');
    }
  }
  return readAnswer(response);
}

/** Sends something to the car. It is never repeated, because the car may already have received it. */
export async function post<T>(path: string, body?: object): Promise<T> {
  return readAnswer(await request(path, {
    method: 'POST', ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  }));
}
