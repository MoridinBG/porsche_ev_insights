import type { ChargeSession } from '../car/chargeSessions';
import { mergeTrips } from '../trips/merge';
import { readRows } from '../trips/readFile';
import { toConsumption, type ChargeCycle, type Trip, type TripHistory } from '../trips/trip';
import type { Preferences } from './preferences';

/** A downloaded trip has these fields. A trip from a file has the columns of that file instead. */
type OldRow = Record<string, unknown> & { date?: string; distance?: number; consumption?: number; avgSpeed?: number; source?: string; provisional?: boolean };

/** Backup of version 1 to 5. It belongs to one car. */
export interface OldBackup {
  /** Versions 1 to 3 have only calculated data. */
  data?: { rawTrips?: { date: string; distance: number; consumption: number; speed?: number }[] } | null;
  rawData?: { start?: OldRow[]; charge?: OldRow[] } | null;
  vehicleModel?: string | null;
  chargeSessions?: ChargeSession[];
  settings?: Partial<Preferences> & { language?: string; batteryCapacity?: number; selectedVehicleId?: string | null };
}

const isDownloaded = (row: OldRow) => row.source?.startsWith('porsche_connect');

function readDownloaded({ date, distance = 0, consumption, avgSpeed = 0, provisional }: OldRow): Trip[] {
  const time = new Date(date ?? '');
  if (Number.isNaN(time.getTime()) || distance <= 0) return [];
  return [{ endTime: time.toISOString(), distanceKm: distance, consumption: toConsumption(consumption), speedKmh: avgSpeed, source: 'account', ...(provisional && { mayBeRunning: true }) }];
}

const toTexts = (row: OldRow) => Object.fromEntries(Object.entries(row).map(([name, value]) => [name, String(value ?? '')]));

/** Older versions could save the same trip several times. Trips from the account come first, because their times are exact. */
function readOldRows(rows: OldRow[] = []) {
  const trips = [...rows.filter(isDownloaded).flatMap(readDownloaded), ...readRows(rows.filter(row => !isDownloaded(row)).map(toTexts))];
  return mergeTrips([], trips).merged;
}

const toCycle = ({ endTime, distanceKm, consumption, source }: Trip): ChargeCycle => ({ endTime, distanceKm, consumption, source });

export function readOldHistory({ data, rawData }: OldBackup): TripHistory {
  const calculated = data?.rawTrips?.map(({ date, distance, consumption, speed }) => ({ 'arrival time': date, distance, consumption, 'average speed': speed }));
  return { trips: readOldRows(rawData?.start ?? calculated), chargeCycles: readOldRows(rawData?.charge).map(toCycle) };
}
