import { isDateOnly, toLocalDate, type ChargeCycle, type Trip } from './trip';

const SAME_TRIP_MS = 2 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_ZONE_SHIFT_MS = 14 * 60 * 60 * 1000;
const ZONE_STEP_MS = 15 * 60 * 1000; // Every time zone offset is a multiple of 15 minutes

function isZoneShift(gap: number) {
  const remainder = gap % ZONE_STEP_MS;
  return gap <= MAX_ZONE_SHIFT_MS && Math.min(remainder, ZONE_STEP_MS - remainder) <= SAME_TRIP_MS;
}

const isSameConsumption = (a: number | null, b: number | null) => (a === null || b === null ? a === b : Math.abs(a - b) < 0.05);

function isSameTrip(a: ChargeCycle, b: ChargeCycle) {
  const [dateA, dateB] = [toLocalDate(a.endTime), toLocalDate(b.endTime)];
  const gap = Math.abs(dateA.getTime() - dateB.getTime());
  const difference = Math.abs(a.distanceKm - b.distanceKm);
  const hasSameValues = difference < 0.05 && isSameConsumption(a.consumption, b.consumption);
  if (isDateOnly(a.endTime) || isDateOnly(b.endTime)) return hasSameValues && dateA.toDateString() === dateB.toDateString();
  // Only exact times may match a trip without consumption, so that the other rules never rest on distance alone
  if (gap <= SAME_TRIP_MS) return difference < 1;
  // A file time without a zone is a clock time, perhaps of another zone than the browser. Exact times and two file times need no shift:
  // their equal trips are two drives, such as a commute.
  const hasClockTime = (trip: ChargeCycle) => trip.source === 'file' && !trip.endTime.endsWith('Z');
  return a.source !== b.source && (hasClockTime(a) || hasClockTime(b)) && hasSameValues && isZoneShift(gap);
}

/**
 * Adds trips or charge cycles to the existing ones, each only once. An existing one changes only to take a consumption that it lacked,
 * or when it is a drive that was still running at the last download from the account: only the next download replaces it.
 */
export function mergeTrips<T extends ChargeCycle & Pick<Trip, 'mayBeRunning'>>(existing: T[], incoming: T[], isDownload = false) {
  const merged = isDownload ? existing.filter(trip => !trip.mayBeRunning) : [...existing];

  const byDay = new Map<number, number[]>();
  const getDay = (trip: T) => Math.floor(toLocalDate(trip.endTime).getTime() / DAY_MS);
  const remember = (index: number) => byDay.set(getDay(merged[index]), [...byDay.get(getDay(merged[index])) ?? [], index]);
  merged.forEach((_, index) => remember(index));

  for (const trip of incoming) {
    const day = getDay(trip);
    const match = [day - 1, day, day + 1].flatMap(near => byDay.get(near) ?? []).find(index => isSameTrip(merged[index], trip));
    if (match === undefined) {
      merged.push(trip);
      remember(merged.length - 1);
    } else if (merged[match].consumption === null && trip.consumption !== null) {
      merged[match] = { ...merged[match], consumption: trip.consumption };
    }
  }
  const added = Math.max(merged.length - existing.length, 0);
  return { merged, added, duplicates: incoming.length - added };
}
