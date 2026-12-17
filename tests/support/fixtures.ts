/** Invented cars and the formats in which Porsche and the exported files describe them. */

import { parseVehicleStatus } from '../../src/features/car/vehicleStatus';
import type { Trip } from '../../src/features/trips/trip';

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
export const porscheCsv = (...rows: FileRow[]) => [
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
