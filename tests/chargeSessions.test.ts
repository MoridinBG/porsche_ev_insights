import { expect, it } from 'vitest';
import { mergeSessions, parseChargeSessions } from '../src/features/car/chargeSessions';

// The format of a 2025 Macan Electric
const reported = {
  id: 'a', startChargingDateTimeWithOffset: '2026-12-15T16:54:36+02:00', endChargingDateTimeWithOffset: '2026-12-16T12:21:10+02:00',
  netDurationS: 11118, startSoC: 73, endSoC: 79, chargeType: 'AC', averageChargingPowerkW: 2.6, peakChargingPowerkW: 2.7, totalChargedEnergykWh: 8
};

it('reads a charge and leaves unknown values empty', () => {
  expect(parseChargeSessions({ list: [reported] })).toEqual([{
    id: 'a', start: '2026-12-15T16:54:36+02:00', end: '2026-12-16T12:21:10+02:00', startPercent: 73, endPercent: 79,
    energyKwh: 8, averageKw: 2.6, peakKw: 2.7, seconds: 11118, type: 'AC'
  }]);
  expect(parseChargeSessions({ list: [{ startChargingDateTimeWithOffset: '2026-12-15T16:54:36+02:00' }] })[0]).toMatchObject({ id: '2026-12-15T16:54:36+02:00', energyKwh: null, type: null });
});
it('skips charges without a start, and accepts a car without history', () => {
  expect(parseChargeSessions({ list: [{ id: 'x' }] })).toEqual([]);
  expect(parseChargeSessions(undefined)).toEqual([]);
});
it('keeps old charges, updates known ones and puts the newest first', () => {
  const old = { id: 'old', start: '2026-11-01T10:00:00+02:00' };
  const running = { id: 'a', start: '2026-12-15T16:54:36+02:00', energyKwh: 3 };
  expect(mergeSessions([running, old], [{ ...running, energyKwh: 8 }, { id: 'new', start: '2026-12-17T10:00:00+02:00' }]).map(s => [s.id, s.energyKwh])).toEqual([['new', undefined], ['a', 8], ['old', undefined]]);
  const saved = [old];
  expect(mergeSessions(saved, [])).toBe(saved);
});
