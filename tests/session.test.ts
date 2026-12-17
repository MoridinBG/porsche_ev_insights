// @vitest-environment jsdom
import { expect, it } from 'vitest';
import { getVehicles } from '../src/features/car/carApi';
import { getStoredSession } from '../src/features/connection/session';
import { createMacan, VIN } from './support/fixtures';
import { type PorscheRequest, saveSession, simulatePorsche } from './support/porsche';

const isRefresh = ({ url }: PorscheRequest) => url.pathname.endsWith('/oauth/token');
const EXPIRED = -1000;

it('refreshes an expired session once for parallel requests', async () => {
  saveSession(EXPIRED);
  const porsche = simulatePorsche([createMacan()]);
  const lists = await Promise.all([getVehicles(), getVehicles(), getVehicles()]);
  expect(lists.map(([vehicle]) => vehicle.vin)).toEqual([VIN, VIN, VIN]);
  expect(porsche.requests.filter(isRefresh)).toHaveLength(1);
});
it('repeats a reading request after Porsche refused the old token', async () => {
  saveSession();
  let isRefused = false;
  const porsche = simulatePorsche([createMacan()], request => {
    if (isRefresh(request) || isRefused) return undefined;
    isRefused = true;
    return [401, {}];
  });
  expect(await getVehicles()).toHaveLength(1);
  expect(porsche.requests.filter(isRefresh)).toHaveLength(1);
});
it('keeps the session when Porsche does not answer', async () => {
  saveSession(EXPIRED);
  const session = getStoredSession();
  simulatePorsche([], () => { throw new TypeError('offline'); });
  await expect(getVehicles()).rejects.toThrow();
  expect(getStoredSession()).toBe(session);
});
it('ends the session when Porsche rejects the refresh', async () => {
  saveSession(EXPIRED);
  simulatePorsche([], () => [400, {}]);
  await expect(getVehicles()).rejects.toThrow('Session expired');
  expect(getStoredSession()).toBeNull();
});
