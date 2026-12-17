import { describe, expect, it } from 'vitest';
import { mergeTrips, parseTripDate, reviveConnectDates } from '../src/features/trips/merge';
import { processUploadedData } from '../src/features/trips/statistics';
import { transformTripDataToCSV } from '../src/features/connection/porscheConnect';

const api = (date, distance = 12, consumption = 20, extra = {}) =>
  ({ date: new Date(date), distance, consumption, source: 'porsche_connect', ...extra });
const csv = (time, distance = '12', consumption = '20') =>
  ({ 'arrival time': time, 'distance (km)': distance, 'avg. consumption (kwh/100 km)': consumption });

describe('parseTripDate', () => {
  it('reads API, ISO and dd/mm/yyyy dates', () => {
    expect(parseTripDate(api('2026-11-02T08:10:00Z')).toISOString()).toBe('2026-11-02T08:10:00.000Z');
    expect(parseTripDate(csv('2026-11-02T08:10:00Z')).toISOString()).toBe('2026-11-02T08:10:00.000Z');
    expect(parseTripDate({ 'data de chegada': '25/11/2026 08:10' })).toEqual(new Date(2026, 10, 25, 8, 10));
  });
  it('returns null instead of an invalid date', () => {
    expect(parseTripDate(csv('garbage'))).toBeNull();
    expect(parseTripDate({})).toBeNull();
  });
});

describe('mergeTrips', () => {
  it('merges Porsche trips into CSV history and finds the duplicate', () => {
    const result = mergeTrips([csv('2026-11-02T08:10:00Z')], [api('2026-11-02T08:10:30Z'), api('2026-11-03T08:00:00Z')]);
    expect(result).toMatchObject({ added: 1, duplicates: 1, invalid: 0 });
  });
  it('accepts comma decimals', () => {
    expect(mergeTrips([csv('2026-11-02T08:10:00Z', '12,4', '20,5')], [api('2026-11-02T10:10:00Z', 12.4, 20.5)]).duplicates).toBe(1);
  });
  it('keeps equal commutes in CSV history', () => {
    expect(mergeTrips([], [csv('2026-11-02T08:10:00Z'), csv('2026-11-02T17:33:00Z'), csv('2026-11-03T08:02:00Z')]).added).toBe(3);
  });
  it('matches a CSV row without a time by day and values', () => {
    expect(mergeTrips([csv('02/11/2026')], [{ ...api('2026-11-02T08:10:00Z'), date: new Date(2026, 10, 2, 17, 33) }]).duplicates).toBe(1);
  });
  it('keeps two equal Porsche trips on the same day', () => {
    expect(mergeTrips([api('2026-11-02T08:00:00Z')], [api('2026-11-02T17:00:00Z')]).added).toBe(1);
  });
  it('skips incoming rows without a valid date and keeps existing ones', () => {
    const result = mergeTrips([csv('garbage')], [{ date: new Date('garbage'), distance: 5 }]);
    expect(result).toMatchObject({ added: 0, invalid: 1 });
    expect(result.merged).toHaveLength(1);
  });
  it('replaces a drive that was still running at the last sync', () => {
    const first = mergeTrips([], [api('2026-12-01T08:00:00Z', 10, 20, { provisional: true })]).merged;
    const second = mergeTrips(first, [api('2026-12-01T08:05:00Z', 14)]).merged;
    expect(second.map(t => t.distance)).toEqual([14]);
  });
  it('keeps a running drive when a sync returns nothing', () => {
    const running = [api('2026-12-01T08:00:00Z', 10, 20, { provisional: true })];
    expect(mergeTrips(running, []).merged).toEqual(running);
  });
});

describe('transformTripDataToCSV', () => {
  const list = (key, entries) => ({ key, value: { list: entries } });
  it('drops entries with invalid dates', () => {
    const { trips, chargeData } = transformTripDataToCSV({ measurements: [
      list('TRIP_STATISTICS_SHORT_TERM_HISTORY', [{ tripEndTime: 'x', distanceKm: 5 }, { tripEndTime: '2026-12-01T08:00:00Z', distanceKm: 7 }]),
      list('TRIP_STATISTICS_CYCLIC_HISTORY', [{ tripEndTime: 'x', distanceKm: 5 }])
    ] });
    expect(trips.map(t => t.distance)).toEqual([7]);
    expect(chargeData).toEqual([]);
  });
  it('does not add the current trip when the history has it', () => {
    const entry = { tripEndTime: '2026-12-01T08:00:00Z', distanceKm: 7 };
    const { trips } = transformTripDataToCSV({ measurements: [
      list('TRIP_STATISTICS_SHORT_TERM_HISTORY', [entry]), { key: 'TRIP_STATISTICS_SHORT_TERM', value: entry }
    ] });
    expect(trips).toHaveLength(1);
  });
});

it('keeps the local hour after trips were saved and loaded', () => {
  const trips = [api('2026-12-01T06:30:00Z')];
  const hour = (rows) => processUploadedData(rows, []).rawTrips[0].hour;
  expect(hour(reviveConnectDates(JSON.parse(JSON.stringify(trips))))).toBe(hour(trips));
});
