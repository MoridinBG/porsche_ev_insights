import { beforeEach, expect, it, vi } from 'vitest';
import { getVehicleStatus, wakeVehicle } from '../src/services/porscheConnect';
import { fetchCurrentStatus } from '../src/hooks/useCarWake';

vi.mock('../src/services/porscheConnect', () => ({ getVehicleStatus: vi.fn(), wakeVehicle: vi.fn() }));
const report = minute => ({ measurements: [{ key: 'GLOBAL_TIMESTAMP', value: { timestamp: `2026-12-17T09:${minute}:00Z` } }] });
const before = Date.parse('2026-12-17T09:10:00Z');
const pause = async () => {};

beforeEach(() => vi.resetAllMocks());

it('waits until the car has sent newer values', async () => {
  wakeVehicle.mockResolvedValue(report('10'));
  getVehicleStatus.mockResolvedValueOnce(report('10')).mockResolvedValue(report('40'));
  expect((await fetchCurrentStatus('V', before, pause)).reportTime).toBe(Date.parse('2026-12-17T09:40:00Z'));
  expect(wakeVehicle).toHaveBeenCalledTimes(1);
  expect(getVehicleStatus).toHaveBeenCalledTimes(2);
});
it('gives up without waking the car again', async () => {
  wakeVehicle.mockResolvedValue(report('10'));
  getVehicleStatus.mockResolvedValue(report('10'));
  expect(await fetchCurrentStatus('V', before, pause)).toBeNull();
  expect(wakeVehicle).toHaveBeenCalledTimes(1);
  expect(getVehicleStatus).toHaveBeenCalledTimes(6);
});
