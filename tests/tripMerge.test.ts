import { describe, expect, it } from 'vitest';
import { mergeTrips } from '../src/features/trips/merge';
import { readAccountTrips } from '../src/features/trips/readAccount';
import { accountTrip, createTrip } from './support/fixtures';

const fromAccount = (endTime: string, changes = {}) => createTrip(endTime, { source: 'account', ...changes });

describe('mergeTrips', () => {
  it('keeps each trip once when the account and a file contain it', () => {
    const file = [createTrip('2026-11-02T08:10:00.000Z'), createTrip('2026-11-03T08:00:00.000Z')];
    const account = [fromAccount('2026-11-02T08:10:30.000Z'), fromAccount('2026-11-04T08:00:00.000Z')];
    expect(mergeTrips(file, account)).toMatchObject({ added: 1, duplicates: 1 });
    expect(mergeTrips(account, file)).toMatchObject({ added: 1, duplicates: 1 });
  });
  // The tests run in Sofia, at UTC+2 in November
  it('finds an account trip in a file with the clock time of another zone', () => {
    expect(mergeTrips([createTrip('2026-11-02T12:10:00')], [fromAccount('2026-11-02T08:10:00.000Z')]).added).toBe(0);
  });
  it('adds an account trip with other values at a time that fits another zone', () => {
    expect(mergeTrips([createTrip('2026-11-02T12:10:00')], [fromAccount('2026-11-02T08:10:00.000Z', { consumption: 25 })]).added).toBe(1);
  });
  it('keeps equal trips at exact times hours apart, from a file and from the account', () => {
    expect(mergeTrips([createTrip('2026-11-02T08:00:00.000Z')], [fromAccount('2026-11-02T17:00:00.000Z')]).added).toBe(1);
  });
  it('finds an account trip in a file that contains only dates', () => {
    expect(mergeTrips([createTrip('2026-11-02')], [fromAccount('2026-11-02T15:33:00.000Z')]).added).toBe(0);
    expect(mergeTrips([createTrip('2026-11-02')], [fromAccount('2026-11-03T15:33:00.000Z')]).added).toBe(1);
  });
  it.each(['file', 'account'] as const)('keeps equal commutes at 08:00 and 17:00 from the same source: %s', source => {
    const commutes = [createTrip('2026-11-02T08:00:00.000Z', { source }), createTrip('2026-11-02T17:00:00.000Z', { source })];
    expect(mergeTrips([], commutes).merged).toHaveLength(2);
    expect(mergeTrips(commutes.slice(0, 1), commutes.slice(1)).merged).toHaveLength(2);
  });
  it('fills the missing consumption of an imported trip from a later download', () => {
    const merged = mergeTrips([createTrip('2026-11-02T08:10:00.000Z', { consumption: null })], [fromAccount('2026-11-02T08:10:30.000Z', { consumption: 22 })]);
    expect(merged.merged).toMatchObject([{ consumption: 22 }]);
  });
  it('does not match a file trip without consumption to an account trip at a time that fits another zone', () => {
    expect(mergeTrips([createTrip('2026-11-02T12:10:00', { consumption: null })], [fromAccount('2026-11-02T08:10:00.000Z')]).added).toBe(1);
  });
  it('replaces a running drive only with a download', () => {
    const running = [fromAccount('2026-12-01T08:00:00.000Z', { distanceKm: 10, mayBeRunning: true })];
    expect(mergeTrips(running, [fromAccount('2026-12-01T08:15:00.000Z', { distanceKm: 14 })], true).merged).toMatchObject([{ distanceKm: 14 }]);
    expect(mergeTrips(running, [fromAccount('2026-11-01T08:00:00.000Z')]).merged).toHaveLength(2);
  });
});

describe('readAccountTrips', () => {
  const list = (name: string, entries: object[]) => ({ key: `TRIP_STATISTICS_${name}`, value: { list: entries } });

  it('reads the history and the charge cycles', () => {
    const { trips, chargeCycles } = readAccountTrips({ measurements: [
      list('SHORT_TERM_HISTORY', [accountTrip('2026-12-01T08:00:00Z', 7, 22, 35), accountTrip('x'), accountTrip('2026-12-02T08:00:00Z', 0)]),
      list('CYCLIC_HISTORY', [accountTrip('2026-12-01T20:00:00Z', 210, 21)])
    ] });
    expect(trips).toEqual([{ endTime: '2026-12-01T08:00:00.000Z', distanceKm: 7, consumption: 22, speedKmh: 35, source: 'account' }]);
    expect(chargeCycles).toEqual([{ endTime: '2026-12-01T20:00:00.000Z', distanceKm: 210, consumption: 21, source: 'account' }]);
  });
  it('reads a missing or zero consumption as unknown', () => {
    const { trips } = readAccountTrips({ measurements: [list('SHORT_TERM_HISTORY', [
      { ...accountTrip('2026-12-01T08:00:00Z', 7), avgKwhPerHundredKm: null }, accountTrip('2026-12-02T08:00:00Z', 7, 0)
    ])] });
    expect(trips.map(({ consumption }) => consumption)).toEqual([null, null]);
  });
  it('marks the current drive unless the history already has it', () => {
    const current = { key: 'TRIP_STATISTICS_SHORT_TERM', value: accountTrip('2026-12-01T08:01:00Z', 7) };
    expect(readAccountTrips({ measurements: [current] }).trips).toMatchObject([{ distanceKm: 7, mayBeRunning: true }]);
    expect(readAccountTrips({ measurements: [list('SHORT_TERM_HISTORY', [accountTrip('2026-12-01T08:00:00Z', 7)]), current] }).trips).toHaveLength(1);
  });
});
