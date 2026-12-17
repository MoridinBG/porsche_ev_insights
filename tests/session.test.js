import { beforeEach, expect, it, vi } from 'vitest';
import * as pc from '../src/services/porscheConnect';

let store;
const json = (status, body) => ({ ok: status < 400, status, json: async () => body });
const isRefresh = (url) => url.endsWith('/refresh');
const save = (id, ms) => {
  store.porsche_connect_session = id;
  store.porsche_connect_expiry = String(Date.now() + ms);
};

beforeEach(() => {
  store = {};
  vi.stubGlobal('localStorage', {
    getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; }
  });
});

it('refreshes an expired session once for parallel requests', async () => {
  save('old', -1000);
  const fetch = vi.fn(async (url, options) => isRefresh(url)
    ? json(200, { sessionId: 'new', expiresIn: 3600 })
    : json(options.headers['x-session-id'] === 'new' ? 200 : 401, [{ vin: 'X' }]));
  vi.stubGlobal('fetch', fetch);
  await Promise.all([pc.getVehicles(), pc.getVehicles(), pc.getVehicles()]);
  expect(fetch.mock.calls.filter(([url]) => isRefresh(url))).toHaveLength(1);
  expect(pc.getStoredSession()).toBe('new');
});

it('keeps the session ID when the server does not send a new one', async () => {
  save('same', -1000);
  vi.stubGlobal('fetch', async () => json(200, { expiresIn: 3600 }));
  expect(await pc.refreshToken()).toBe(true);
  expect(pc.getStoredSession()).toBe('same');
});

it('keeps the session when the network fails', async () => {
  save('old', -1000);
  vi.stubGlobal('fetch', async () => { throw new TypeError('offline'); });
  await expect(pc.getVehicles()).rejects.toThrow();
  expect(pc.getStoredSession()).toBe('old');
});

it('clears the session when Porsche rejects the refresh', async () => {
  save('old', -1000);
  vi.stubGlobal('fetch', async () => json(401, { error: 'Invalid session' }));
  await expect(pc.getVehicles()).rejects.toThrow('Session expired');
  expect(pc.getStoredSession()).toBeNull();
});
