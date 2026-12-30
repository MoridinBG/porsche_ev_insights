import { expect, it } from 'vitest';
import { mergeSessions, parseChargeCurve, parseChargeSessions, type ChargeSession } from '../src/features/car/chargeSessions';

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

it('orders the power samples by elapsed time and keeps zeroes and missing battery levels distinct', () => {
  const curve = parseChargeCurve({
    startChargingDateTimeWithOffset: reported.startChargingDateTimeWithOffset,
    timeBasedPowerCurve: [
      { durationSinceStartS: 360, chargingPowerkW: 2.5, soc: null },
      { durationSinceStartS: 0, chargingPowerkW: 0, soc: 0 },
      { durationSinceStartS: 60, chargingPowerkW: 2.7, soc: 4 },
      { durationSinceStartS: -1, chargingPowerkW: 99 },
      { durationSinceStartS: 80, chargingPowerkW: NaN }
    ]
  });
  expect(curve?.samples).toEqual([[0, 0, 0], [60, 2.7, 4], [360, 2.5]]);
});

it('needs a start and at least two distinct times for a curve', () => {
  const sample = { durationSinceStartS: 60, chargingPowerkW: 2.7 };
  expect(parseChargeCurve({ timeBasedPowerCurve: [sample, { ...sample, durationSinceStartS: 0 }] })).toBeNull();
  expect(parseChargeCurve({ ...reported, timeBasedPowerCurve: [sample, sample] })).toBeNull();
  expect(parseChargeCurve({ ...reported, timeBasedPowerCurve: null })).toBeNull();
});

it('keeps old charges, updates known ones and puts the newest first', () => {
  const createSession = (id: string, start: string, energyKwh: number): ChargeSession =>
    ({ id, start, energyKwh, end: null, startPercent: null, endPercent: null, averageKw: null, peakKw: null, seconds: null, type: null });
  const old = createSession('old', '2026-11-01T10:00:00+02:00', 5);
  const running = createSession('a', '2026-12-15T16:54:36+02:00', 3);
  expect(mergeSessions([running, old], [{ ...running, energyKwh: 8 }, createSession('new', '2026-12-17T10:00:00+02:00', 1)]).map(s => [s.id, s.energyKwh])).toEqual([['new', 1], ['a', 8], ['old', 5]]);
});
