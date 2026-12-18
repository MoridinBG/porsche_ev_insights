import { precise } from '../../shared/precise';
import { isSouthern } from './gridIntensity';
import { isDateOnly, toLocalDate, type ChargeCycle, type Trip } from './trip';

/**
 * Trips that belong together. Energy and consumption come only from the trips with a known consumption. consumption is energy divided by
 * that distance, so a long trip counts more than a short one.
 */
export interface Group {
  trips: number;
  /** km */
  distance: number;
  /** Trips with a known consumption */
  energyTrips: number;
  /** km of the trips with a known consumption */
  energyDistance: number;
  /** kWh */
  energy: number;
  /** kWh per 100 km, or null without a known consumption */
  consumption: number | null;
}

type KnownTrip<T extends ChargeCycle> = T & { consumption: number };
export const hasConsumption = <T extends ChargeCycle>(trip: T): trip is KnownTrip<T> => trip.consumption !== null;

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const HOURS = Array.from({ length: 24 }, (_, hour) => String(hour).padStart(2, '0'));

// min is inclusive. The names are also the keys of the labels, see getTripTypeLabels and getSpeedRangeLabels.
const TRIP_TYPES = [
  { type: 'Micro (<5km)', min: 0, color: '#ef4444' },
  { type: 'Short (5-10km)', min: 5, color: '#f97316' },
  { type: 'Medium (10-20km)', min: 10, color: '#eab308' },
  { type: 'Long (20-50km)', min: 20, color: '#22c55e' },
  { type: 'Very Long (>50km)', min: 50, color: '#3b82f6' }
];
const SPEED_RANGES = [
  { range: '0-20 km/h', min: 0 }, { range: '20-40 km/h', min: 20 }, { range: '40-60 km/h', min: 40 }, { range: '60-80 km/h', min: 60 }, { range: '80+ km/h', min: 80 }
];
// Months of the northern hemisphere. The southern one has the months of the opposite season.
const SEASONS = [
  { season: 'spring', months: ['mar', 'apr', 'may'], opposite: 'autumn', color: '#84cc16' },
  { season: 'summer', months: ['jun', 'jul', 'aug'], opposite: 'winter', color: '#f59e0b' },
  { season: 'autumn', months: ['sep', 'oct', 'nov'], opposite: 'spring', color: '#ea580c' },
  { season: 'winter', months: ['dec', 'jan', 'feb'], opposite: 'summer', color: '#3b82f6' }
];
const getSeasonMonths = (season: typeof SEASONS[number], southern: boolean) =>
  (southern ? SEASONS.find(({ season: name }) => name === season.opposite)?.months ?? [] : season.months);

// A longer time without any trip is a hole between imports, not time without driving
const MAX_GAP_DAYS = 30;
const DAYS_PER_MONTH = 30.44;
const MIN_MONTHLY_DAYS = 30;
const MIN_COMPARED_KM = 10; // The consumption of a very short trip says little

const two = (value: number) => String(value).padStart(2, '0');

function getWeek(date: Date) {
  const firstDay = new Date(date.getFullYear(), 0, 1);
  const days = Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() - firstDay.getTime()) / 864e5);
  return Math.ceil((days + firstDay.getDay() + 1) / 7);
}

/** Days since 1970 of the local calendar day, so that two days differ by whole numbers. */
const toDayNumber = (date: Date) => Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
const fromDayNumber = (day: number) => {
  const date = new Date(day * 864e5);
  return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
};

/** The local day, week and month of a trip. The hour is null when only the date is known. */
function getPeriods({ endTime }: ChargeCycle) {
  const date = toLocalDate(endTime);
  const year = date.getFullYear();
  return {
    dayNumber: toDayNumber(date),
    hour: isDateOnly(endTime) ? null : HOURS[date.getHours()],
    weekday: DAYS[(date.getDay() + 6) % 7],
    day: `${year}-${two(date.getMonth() + 1)}-${two(date.getDate())}`,
    week: `${year}-W${two(getWeek(date))}`,
    month: `${year}-${two(date.getMonth() + 1)}`,
    monthName: MONTHS[date.getMonth()]
  };
}

function summarize(trips: Trip[]): Group {
  const known = trips.filter(hasConsumption);
  const distance = trips.reduce((sum, trip) => sum + trip.distanceKm, 0);
  const energyDistance = known.reduce((sum, trip) => sum + trip.distanceKm, 0);
  const energy = known.reduce((sum, trip) => sum + trip.distanceKm * trip.consumption / 100, 0);
  return {
    trips: trips.length, distance: precise.round(distance, 1), energyTrips: known.length, energyDistance: precise.round(energyDistance, 1),
    energy: precise.round(energy, 1), consumption: energyDistance > 0 ? precise.round(energy / energyDistance * 100, 1) : null
  };
}

const average = (sum: number, count: number, decimals: number) => (count > 0 ? precise.round(sum / count, decimals) : 0);

/**
 * The first and last local day of the items, and the days between them that count as recorded time: all days from the first to the last,
 * without the holes of more than 30 days without an item. Null without items.
 */
export function coverage(items: ChargeCycle[]) {
  const days = [...new Set(items.map(item => toDayNumber(toLocalDate(item.endTime))))].sort((a, b) => a - b);
  if (days.length === 0) return null;
  const coveredDays = days.reduce((total, day, index) => {
    const gap = index > 0 ? day - days[index - 1] : 1;
    return total + (gap - 1 > MAX_GAP_DAYS ? 1 : gap);
  }, 0);
  return { first: fromDayNumber(days[0]), last: fromDayNumber(days.at(-1) ?? days[0]), coveredDays };
}

const WINDOWS = [{ days: 30, minHistory: 60 }, { days: 90, minHistory: 180 }];

/** All totals that the trip tabs show. The country selects the hemisphere of the seasons. */
export function calculateTotals(trips: Trip[], chargeCycles: ChargeCycle[], country: string) {
  const dated = trips.map(trip => ({ ...trip, ...getPeriods(trip) }));
  type DatedTrip = typeof dated[number];
  const groupBy = (key: 'day' | 'week' | 'month') =>
    [...Map.groupBy(dated, trip => trip[key])].sort(([a], [b]) => a.localeCompare(b)).map(([period, group]) => ({ period, group, ...summarize(group) }));
  const select = (matches: (trip: DatedTrip) => boolean) => summarize(dated.filter(matches));
  const isBetween = (value: number, steps: { min: number }[], index: number) => value >= steps[index].min && value < (steps[index + 1]?.min ?? Infinity);

  const cyclesByMonth = Map.groupBy(chargeCycles, cycle => getPeriods(cycle).month);
  const monthlyData = groupBy('month').map(({ group, ...month }) => ({ ...month, month: group[0].monthName, cycles: cyclesByMonth.get(month.period)?.length ?? 0 }));
  const toTimeView = ({ period, trips, distance, energyTrips, energyDistance, energy, consumption }: Group & { period: string }) =>
    ({ period, label: period.slice(5), trips, distance, energyTrips, energyDistance, energy, consumption });

  const all = summarize(trips);
  const covered = coverage(trips);
  const coveredDays = covered?.coveredDays ?? 0;
  const perMonth = (total: number) => (coveredDays >= MIN_MONTHLY_DAYS ? total / coveredDays * DAYS_PER_MONTH : null);

  // Windows end at the day of the latest trip. A comparison needs twice the window in history.
  const lastDay = covered ? toDayNumber(covered.last) : 0;
  const getWindow = (days: number, offset: number) => {
    const [start, end] = [lastDay - days * (offset + 1) + 1, lastDay - days * offset];
    return { start: fromDayNumber(start), end: fromDayNumber(end), ...select(trip => trip.dayNumber >= start && trip.dayNumber <= end) };
  };
  const [recent30, recent90] = WINDOWS.map(({ days, minHistory }) =>
    (covered ? { current: getWindow(days, 0), previous: coveredDays >= minHistory ? getWindow(days, 1) : null } : null));
  const southern = isSouthern(country);
  const isWeekend = (trip: DatedTrip) => trip.weekday === 'sat' || trip.weekday === 'sun';
  const [weekdays, weekend] = [select(trip => !isWeekend(trip)), select(isWeekend)];
  const known = dated.filter(hasConsumption);
  const comparable = known.filter(trip => trip.distanceKm >= MIN_COMPARED_KM);
  const byConsumption = (comparable.length > 0 ? comparable : known).toSorted((a, b) => a.consumption - b.consumption);

  return {
    summary: {
      totalTrips: all.trips,
      totalDistance: all.distance,
      energyTrips: all.energyTrips,
      energyDistance: all.energyDistance,
      tripsWithoutConsumption: all.trips - all.energyTrips,
      totalEnergy: all.energy,
      avgConsumption: all.consumption,
      totalChargeCycles: chargeCycles.length,
      avgTripDistance: average(all.distance, all.trips, 1),
      avgTripsPerCharge: average(all.trips, chargeCycles.length, 1),
      shortTripsPct: average(trips.filter(trip => trip.distanceKm < 10).length * 100, all.trips, 1),
      weekdayAvgDistance: weekdays.trips > 0 ? weekdays.distance / weekdays.trips : null,
      weekendAvgDistance: weekend.trips > 0 ? weekend.distance / weekend.trips : null,
      coveredDays,
      avgTripsPerMonth: perMonth(all.trips),
      avgKmPerMonth: perMonth(all.distance)
    },
    recentWindows: { days30: recent30, days90: recent90 },
    hourData: HOURS.map(hour => ({ hour, ...select(trip => trip.hour === hour) })),
    dayData: DAYS.map(day => {
      const group = select(trip => trip.weekday === day);
      return { day, ...group, avgDist: average(group.distance, group.trips, 1) };
    }),
    tripTypes: TRIP_TYPES.map(({ type, color }, index) => ({ type, color, ...select(trip => isBetween(trip.distanceKm, TRIP_TYPES, index)) })),
    speedEfficiency: SPEED_RANGES.map(({ range }, index) => ({ range, ...select(trip => isBetween(trip.speedKmh, SPEED_RANGES, index)) })),
    seasonalData: SEASONS.map(season => ({
      season: season.season, color: season.color, ...select(trip => getSeasonMonths(season, southern).includes(trip.monthName))
    })),
    monthlyData,
    weeklyData: groupBy('week').map(toTimeView),
    dailyData: groupBy('day').map(toTimeView),
    bestTrip: byConsumption.at(0) ?? null,
    worstTrip: byConsumption.at(-1) ?? null
  };
}

export type TripTotals = ReturnType<typeof calculateTotals>;
