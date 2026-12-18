import { toConsumption, type ChargeCycle, type Trip, type TripHistory } from './trip';

// The second names come from older versions of the Porsche API
interface AccountEntry {
  tripEndTime?: string;
  timestamp?: string;
  distanceKm?: number;
  tripMileage?: { valueInKilometers?: number; value?: number };
  avgKwhPerHundredKm?: number | null;
  averageElectricEngineConsumption?: { valueKwhPer100Km?: number; value?: number };
  avgSpeedKmh?: number;
  averageSpeed?: { valueInKmh?: number; value?: number };
}

export interface AccountTripsResponse {
  measurements?: { key: string; value?: AccountEntry & { list?: AccountEntry[]; entries?: AccountEntry[] } }[];
}

const SAME_DRIVE_MS = 2 * 60 * 1000;

const isUsable = ({ endTime, distanceKm }: ChargeCycle) => endTime !== '' && distanceKm > 0;

function readEntry(entry: AccountEntry): Trip {
  const time = new Date(entry.tripEndTime ?? entry.timestamp ?? '');
  return {
    endTime: Number.isNaN(time.getTime()) ? '' : time.toISOString(),
    distanceKm: entry.distanceKm ?? entry.tripMileage?.valueInKilometers ?? entry.tripMileage?.value ?? 0,
    consumption: toConsumption(entry.avgKwhPerHundredKm ?? entry.averageElectricEngineConsumption?.valueKwhPer100Km ?? entry.averageElectricEngineConsumption?.value),
    speedKmh: entry.avgSpeedKmh ?? entry.averageSpeed?.valueInKmh ?? entry.averageSpeed?.value ?? 0,
    source: 'account'
  };
}

/** Reads the trips and charge cycles that Porsche reports for a car. */
export function readAccountTrips({ measurements = [] }: AccountTripsResponse): TripHistory {
  const getValue = (key: string) => measurements.find(measurement => measurement.key === `TRIP_STATISTICS_${key}`)?.value;
  const getList = (key: string) => (getValue(key)?.list ?? getValue(key)?.entries ?? []).map(readEntry).filter(isUsable);

  // The LONG_TERM readings are totals of the car, not single trips
  const trips = getList('SHORT_TERM_HISTORY');
  const last = getValue('SHORT_TERM');
  if (last) {
    const drive = readEntry({ ...last, tripEndTime: last.tripEndTime ?? new Date().toISOString() });
    const isInHistory = trips.some(({ endTime }) => Math.abs(Date.parse(endTime) - Date.parse(drive.endTime)) <= SAME_DRIVE_MS);
    if (isUsable(drive) && !isInHistory) trips.push({ ...drive, mayBeRunning: true });
  }
  const chargeCycles = getList('CYCLIC_HISTORY').map(({ endTime, distanceKm, consumption, source }) => ({ endTime, distanceKm, consumption, source }));
  return { trips, chargeCycles };
}
