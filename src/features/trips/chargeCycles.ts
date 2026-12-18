import { hasConsumption, toLocalDate, type ChargeCycle, type Trip } from './trip';

const DAY_MS = 864e5;
// A longer time between two charges is a hole in the history, as in coverage()
const MAX_INTERVAL_DAYS = 30;
const MIN_TRIP_INTERVALS = 2;

const sum = <T>(items: T[], value: (item: T) => number) => items.reduce((total, item) => total + value(item), 0);
const toTime = ({ endTime }: ChargeCycle) => toLocalDate(endTime).getTime();

/** The driving between charges, from the charge cycles that the car reports. Null with fewer than 2 cycles. */
export function analyzeCycles(cycles: ChargeCycle[], trips: Trip[], batteryKwh: number | null) {
  if (cycles.length < 2) return null;
  const known = cycles.filter(hasConsumption);
  const energyBetweenCharges = known.length > 0 ? sum(known, cycle => cycle.distanceKm * cycle.consumption / 100) / known.length : null;

  const ends = cycles.map(toTime).sort((a, b) => a - b);
  const intervals = ends.slice(1).map((end, index) => ({ start: ends[index], end, days: (end - ends[index]) / DAY_MS }));
  const regular = intervals.filter(({ days }) => days <= MAX_INTERVAL_DAYS);
  const regularDays = sum(regular, ({ days }) => days);

  // Only intervals inside the trip history hold all of their trips. A trip at an interval end belongs to that interval only.
  const tripTimes = trips.map(toTime);
  const [firstTrip, lastTrip] = [Math.min(...tripTimes), Math.max(...tripTimes)];
  const covered = intervals.filter(({ start, end }) => start >= firstTrip && end <= lastTrip);
  const tripsIn = ({ start, end }: { start: number; end: number }) => tripTimes.filter(time => time > start && time <= end).length;

  return {
    count: cycles.length,
    /** km */
    avgDistance: sum(cycles, cycle => cycle.distanceKm) / cycles.length,
    /** kWh, from the cycles with a known consumption */
    energyBetweenCharges,
    /** Fraction of the usable battery */
    batteryShareBetweenCharges: energyBetweenCharges !== null && batteryKwh ? energyBetweenCharges / batteryKwh : null,
    perWeek: regularDays > 0 ? regular.length / regularDays * 7 : null,
    tripsPerCycle: covered.length >= MIN_TRIP_INTERVALS ? sum(covered, tripsIn) / covered.length : null
  };
}

export type CycleAnalysis = NonNullable<ReturnType<typeof analyzeCycles>>;
