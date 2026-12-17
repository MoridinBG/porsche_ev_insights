import { describe, expect, it } from 'vitest';
import type { Weekday } from '../api/porsche/_types';
import { getTrigger, isChangeVisible } from '../src/features/car/departures';
import { createMacan, VIN } from './support/fixtures';
import { callApi, simulatePorsche } from './support/porsche';

// As a 2025 Macan Electric reports it, plus a second one with a place and charging times
const first = { id: 1, isEnabled: true, triggerDateTimeWithOffset: '2026-12-21T18:00:00+02:00', repeatOn: ['MONDAY', 'TUESDAY'] as Weekday[], chargingOption: 'OFF', isClimatizationEnabled: true };
const second = { ...first, id: 3, chargingOption: 'MANUAL', preferredChargingTimes: { start: '23:00', end: '01:00' }, circle: { location: { latitude: 1, longitude: 2 }, radius: 250 } };
const once = { ...first, repeatOn: undefined };
const input = { trigger: '2026-12-22T07:30:00+02:00', repeatOn: [] as Weekday[], isEnabled: true, isClimatizationEnabled: false };

describe('a change of the timers', () => {
  async function change(options: unknown, list: object[] = [first, second], limits: object = {}) {
    const reported = list.map(departure => ({ ...departure, triggerDateTime: '2026-12-21T18:00:00' })); // Porsche refuses this field
    const porsche = simulatePorsche([createMacan({ DEPARTURES: { list: reported } }, { DEPARTURES_EDIT: limits })]);
    const { status } = await callApi('command', { method: 'POST', query: { vin: VIN }, body: { key: 'DEPARTURES_EDIT', options } });
    return { status, list: porsche.commands[0]?.payload.list };
  }

  it('keeps the other timers of the car', async () => {
    expect((await change({ remove: 1 })).list).toEqual([second]);
    expect((await change({ ...input, id: 3 })).list).toEqual([first, { ...second, triggerDateTimeWithOffset: '2026-12-22T05:30:00Z', repeatOn: [], isClimatizationEnabled: false }]);
    expect((await change({ remove: 3 }, [once, second])).list).toEqual([{ ...once, repeatOn: [] }]);
  });
  it('sends a new timer as the My Porsche app does', async () => {
    expect((await change(input)).list[2]).toEqual({ isEnabled: true, triggerDateTimeWithOffset: '2026-12-22T05:30:00Z', repeatOn: [], chargingOption: 'OFF', isClimatizationEnabled: false });
  });
  it.each([
    [{ remove: 9 }], [{ ...input, id: 9 }], [{ ...input, trigger: '2026-12-22' }], [{ ...input, repeatOn: ['FUNDAY'] }], [{ ...input, isEnabled: 'yes' }], [undefined]
  ])('is refused for %j', async options => {
    expect(await change(options)).toEqual({ status: 400, list: undefined });
  });
  it('is refused when the car has no free timer', async () => {
    expect((await change(input, [first, second], { maxDeparturesCount: 2 })).status).toBe(400);
  });
  it('is not sent when Porsche does not tell the current list', async () => {
    const porsche = simulatePorsche([createMacan()]);
    const { status } = await callApi('command', { method: 'POST', query: { vin: VIN }, body: { key: 'DEPARTURES_EDIT', options: { remove: 1 } } });
    expect([status, porsche.commands]).toEqual([422, []]);
  });
});

it('finds the next departure', () => {
  const now = new Date(2026, 11, 17, 13, 0); // Thursday
  const next = (departure: object) => getTrigger({ time: '18:00', repeatOn: [], date: '', ...departure }, now)?.slice(0, 16) ?? null;
  expect(next({ repeatOn: ['MONDAY', 'TUESDAY'] })).toBe('2026-12-21T18:00');
  expect(next({ repeatOn: ['THURSDAY'] })).toBe('2026-12-17T18:00');
  expect(next({ repeatOn: ['THURSDAY'], time: '12:00' })).toBe('2026-12-24T12:00');
  expect(next({ date: '2026-12-18' })).toBe('2026-12-18T18:00');
  expect(next({ date: '2026-12-17', time: '12:00' })).toBeNull();
  expect(next({ date: '2026-12-30' })).toBeNull();
  expect(getTrigger({ time: '18:00', repeatOn: [], date: '2026-12-30' }, now, 14)?.slice(0, 16)).toBe('2026-12-30T18:00');
});
it('uses the offset of the departure day', () => {
  expect(getTrigger({ time: '08:00', repeatOn: ['MONDAY'], date: '' }, new Date(2026, 2, 27, 12, 0))).toBe('2026-03-30T08:00:00+03:00'); // Summer time starts on Sunday
});
it('knows whether the car shows a change', () => {
  const reported = [first, second];
  expect(isChangeVisible(reported, input, 2)).toBe(false);
  expect(isChangeVisible(reported, input, 1)).toBe(true);
  expect(isChangeVisible(reported, { remove: 1 }, 2)).toBe(false);
  expect(isChangeVisible(reported, { remove: 2 }, 2)).toBe(true);
  expect(isChangeVisible(reported, { ...input, id: 1 }, 2)).toBe(false);
  expect(isChangeVisible([{ ...once, triggerDateTimeWithOffset: input.trigger, isClimatizationEnabled: false }], { ...input, id: 1 }, 1)).toBe(true);
  expect(isChangeVisible(null, input, 0)).toBe(false);
});
