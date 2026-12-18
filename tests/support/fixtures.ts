/** Invented cars and the formats in which Porsche and the exported files describe them. */

import { parseVehicleStatus } from '../../src/features/car/vehicleStatus';
import type { ChargeSession } from '../../src/features/car/chargeSessions';
import type { ChargeCycle, Trip } from '../../src/features/trips/trip';
import { translate, type Translate } from '../../src/shared/i18n';

export const VIN = 'AAAAAAAAAAAAAAAA2';
export const OTHER_VIN = 'AAAAAAAAAAAAAAAA3';

export interface SimulatedCar {
  vehicle: { vin: string; modelName: string; modelType: { year: string; engine: string } };
  /** Readings by name. */
  values: Record<string, unknown>;
  /** Accepted commands by name, with the limits that the car reports. */
  commands?: Record<string, object>;
}

export const createMacan = (values: Record<string, unknown> = {}, commands?: SimulatedCar['commands']): SimulatedCar => ({
  vehicle: { vin: VIN, modelName: 'Macan 4 Electric', modelType: { year: '2025', engine: 'BEV' } }, values, commands
});

export const createTaycan = (values: Record<string, unknown> = {}, commands?: SimulatedCar['commands']): SimulatedCar => ({
  vehicle: { vin: OTHER_VIN, modelName: 'Taycan 4S', modelType: { year: '2022', engine: 'BEV' } }, values, commands
});

/** The status of a car with these readings. */
export const readStatus = (values: Record<string, unknown>) =>
  parseVehicleStatus({ measurements: Object.entries(values).map(([key, value]) => ({ key, value })) });

/** A trip as Porsche reports it. */
export const accountTrip = (tripEndTime: string, distanceKm = 12, avgKwhPerHundredKm = 20, avgSpeedKmh = 40) =>
  ({ tripEndTime, distanceKm, avgKwhPerHundredKm, avgSpeedKmh });

/** The readings that contain trips. running is the drive that may not be finished. */
export const tripValues = (trips: object[], running?: object) => ({
  TRIP_STATISTICS_SHORT_TERM_HISTORY: { list: trips },
  ...(running && { TRIP_STATISTICS_SHORT_TERM: running })
});

type FileRow = [time: string, distance?: string, consumption?: string, speed?: string];

/** The text of a file that the My Porsche app exports. */
const porscheCsv = (...rows: FileRow[]) => [
  'Arrival time;Distance (km);Average speed (km/h);Avg. consumption (kWh/100 km)',
  ...rows.map(([time, distance = '12', consumption = '20', speed = '40']) => [time, distance, speed, consumption].join(';'))
].join('\n');

export const csvFile = (...rows: FileRow[]) => new File([porscheCsv(...rows)], 'Macan 4 Electric-Since start-2026-12-01_08-00.csv');

/** The text of an Audi export. The distance unit tells whether it is metric. */
export const audiCsv = (unit: 'km' | 'mi', ...rows: string[]) => [
  `${VIN};Route: Short-term memory`,
  `End of journey;Distance ${unit};Duration;Average speed ${unit}/h;Electric motor kWh/100 ${unit}`,
  ...rows
].join('\n');

export const createTrip = (endTime: string, changes: Partial<Trip> = {}): Trip =>
  ({ endTime, distanceKm: 12, consumption: 20, speedKmh: 40, source: 'file', ...changes });

/** The driving between two charges, as Porsche reports it. */
export const createCycle = (endTime: string, changes: Partial<ChargeCycle> = {}): ChargeCycle =>
  ({ endTime, distanceKm: 100, consumption: 20, source: 'account', ...changes });

/** A charging session that charged for its whole time, unless seconds says otherwise. */
export const createSession = (start: string, end: string, changes: Partial<ChargeSession> = {}): ChargeSession => ({
  id: start, start, end, startPercent: null, endPercent: null, energyKwh: 30, averageKw: null, peakKw: null,
  seconds: (Date.parse(end) - Date.parse(start)) / 1000, type: 'AC', ...changes
});

/** The English texts, as the app shows them. */
export const english: Translate = (key, values) => translate('en', key, values);

const isoDay = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** One trip of 10 km at noon on each day from the first to the last date, both included. */
export function dailyTrips(first: string, last: string, changes: Partial<Trip> = {}) {
  const trips: Trip[] = [];
  for (const day = new Date(`${first}T12:00:00`); day <= new Date(`${last}T12:00:00`); day.setDate(day.getDate() + 1)) {
    trips.push(createTrip(`${isoDay(day)}T12:00:00`, { distanceKm: 10, ...changes }));
  }
  return trips;
}
