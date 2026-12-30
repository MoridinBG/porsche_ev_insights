import type { ChargeSession } from '../car/chargeSessions';
import type { ChargeCycle, Trip } from './trip';

/** Invented trips: end time, km, kWh per 100 km or null when unknown, km/h. */
const ROWS: [endTime: string, distanceKm: number, consumption: number | null, speedKmh: number][] = [
  ['2025-04-02T08:18:00', 18.7, 23.2, 33],
  ['2025-04-05T11:58:00', 42.1, 21.0, 55],
  ['2025-04-14T13:37:00', 5.1, 24.0, 22],
  ['2025-04-17T08:35:00', 12.6, 22.1, 32],
  ['2025-05-05T08:37:00', 7.3, 23.6, 29],
  ['2025-05-07T17:59:00', 25.4, 19.4, 41],
  ['2025-05-15T08:05:00', 13.4, 22.1, 37],
  ['2025-05-19T08:39:00', 13.2, 20.6, 34],
  ['2025-05-19T18:38:00', 13.6, 22.2, 38],
  ['2025-06-04T18:02:00', 18.9, 22.0, 35],
  ['2025-06-10T08:12:00', 15.2, null, 33],
  ['2025-06-15T11:46:00', 43.9, 19.6, 56],
  ['2025-06-22T19:51:00', 86.7, 20.9, 89],
  ['2025-07-05T15:14:00', 13.9, 22.6, 40],
  ['2025-07-12T19:15:00', 43.0, 19.9, 51],
  ['2025-07-13T15:56:00', 124.2, 21.7, 92],
  ['2025-07-21T08:29:00', 24.6, 20.8, 40],
  ['2025-08-03T11:16:00', 59.3, 20.8, 61],
  ['2025-08-10T11:44:00', 125.1, 21.1, 96],
  ['2025-08-18T18:03:00', 19.4, 21.8, 36],
  ['2025-08-28T13:51:00', 4.3, 26.8, 31],
  ['2025-09-03T08:00:00', 13.4, 22.2, 28],
  ['2025-09-04T08:09:00', 26.0, 20.2, 42],
  ['2025-09-07T15:07:00', 59.3, 20.4, 74],
  ['2025-09-19T08:55:00', 8.9, 23.9, 36],
  ['2025-10-07T17:19:00', 13.1, 22.7, 33],
  ['2025-10-11T12:30:00', 112.4, 22.9, 98],
  ['2025-10-15T17:40:00', 12.8, null, 34],
  ['2025-10-21T08:22:00', 7.6, 25.1, 25],
  ['2025-10-24T17:01:00', 14.3, 24.3, 33],
  ['2025-11-07T17:31:00', 14.1, 25.9, 37],
  ['2025-11-12T08:44:00', 5.4, 28.1, 31],
  ['2025-11-18T20:54:00', 14.1, 27.3, 35],
  ['2025-11-20T18:05:00', 13.7, 27.8, 39],
  ['2025-11-22T10:40:00', 64.0, 25.6, 70],
  ['2025-12-01T20:42:00', 25.8, 27.9, 40],
  ['2025-12-04T08:27:00', 20.2, 27.5, 42],
  ['2025-12-04T17:53:00', 13.4, 29.4, 31],
  ['2025-12-26T18:25:00', 13.0, 29.9, 39],
  ['2026-01-01T20:12:00', 7.3, 31.6, 35],
  ['2026-01-12T08:20:00', 18.4, null, 38],
  ['2026-01-20T08:01:00', 25.3, 28.5, 40],
  ['2026-01-24T19:09:00', 58.1, 28.3, 68],
  ['2026-02-01T19:26:00', 87.0, 28.4, 96],
  ['2026-02-17T20:51:00', 5.1, 31.0, 31],
  ['2026-02-27T08:33:00', 20.3, 26.4, 44],
  ['2026-02-27T13:37:00', 7.9, 31.7, 32],
  ['2026-03-03T08:44:00', 24.7, 24.6, 48],
  ['2026-03-06T18:43:00', 8.7, 27.8, 33],
  ['2026-03-09T20:57:00', 4.9, 30.1, 27],
  ['2026-03-14T11:20:00', 104.6, 25.0, 95],
  ['2026-03-17T08:12:00', 25.6, 24.4, 37]
];

const trips: Trip[] = ROWS.map(([endTime, distanceKm, consumption, speedKmh]) => ({ endTime, distanceKm, consumption, speedKmh, source: 'file' }));

/** The car charges after every third trip. A cycle holds the distance and the energy of its three trips. */
const chargeCycles: ChargeCycle[] = trips.flatMap((trip, index) => {
  if (index % 3 !== 2) return [];
  const group = trips.slice(index - 2, index + 1);
  const known = group.filter(({ consumption }) => consumption !== null);
  const energy = known.reduce((sum, { distanceKm, consumption }) => sum + distanceKm * (consumption ?? 0), 0);
  const knownDistance = known.reduce((sum, { distanceKm }) => sum + distanceKm, 0);
  const distanceKm = group.reduce((sum, { distanceKm }) => sum + distanceKm, 0);
  return [{ endTime: trip.endTime, distanceKm, consumption: knownDistance > 0 ? energy / knownDistance : null, source: 'file' }];
});

/** Invented charges: start, end, kWh, kW, seconds with power, type. Local clock times, so the off-peak share is the same in every time zone. */
const SESSIONS: [start: string, end: string, energyKwh: number, averageKw: number, seconds: number, type: string | null, details?: Partial<ChargeSession>][] = [
  ['2025-04-03T23:30:00', '2025-04-04T03:10:00', 38.5, 10.5, 13200, 'AC'],
  ['2025-05-20T18:10:00', '2025-05-20T21:40:00', 36.2, 10.3, 12600, 'AC'],
  ['2025-07-14T21:30:00', '2025-07-15T01:30:00', 41.0, 10.3, 14400, 'AC'],
  ['2025-08-11T12:05:00', '2025-08-11T12:35:00', 52.0, 104.0, 1800, 'DC'],
  ['2025-09-08T17:45:00', '2025-09-08T21:15:00', 35.0, 10.0, 12600, 'AC'],
  ['2025-11-21T19:00:00', '2025-11-21T23:59:00', 50.0, 10.0, 17940, 'AC'],
  ['2025-12-05T18:00:00', '2025-12-05T21:30:00', 25.2, 7.2, 12600, null],
  ['2026-01-25T20:00:00', '2026-01-26T02:30:00', 39.0, 9.8, 14400, 'AC'],
  ['2026-02-02T10:15:00', '2026-02-02T10:45:00', 48.0, 96.0, 1800, 'DC', {
    startPercent: 35, endPercent: 81, peakKw: 142, plugIn: '2026-02-02T10:12:00', plugOut: '2026-02-02T10:48:00',
    curve: [[0, 60, 35], [60, 129, 37], [180, 142, 41], [420, 125, 50], [720, 109, 59], [1080, 87, 68], [1440, 70, 76], [1800, 42, 81]]
  }],
  ['2026-03-10T18:30:00', '2026-03-10T22:00:00', 33.0, 9.4, 12600, 'AC', { startPercent: 49, endPercent: 80, peakKw: 11 }]
];

const sessions: ChargeSession[] = SESSIONS.map(([start, end, energyKwh, averageKw, seconds, type, details]) => ({
  id: start, start, end, startPercent: null, endPercent: null, energyKwh, averageKw, peakKw: averageKw, seconds, type, ...details
}));

/** An invented car for the sample: a Taycan 4S Performance Battery Plus of 2025. */
export const SAMPLE_CAR = { trips, chargeCycles, modelId: 'taycan-4s-pb+-2025', batteryKwh: 97.0, sessions };
