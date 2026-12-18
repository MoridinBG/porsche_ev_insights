import { precise } from '../../shared/precise';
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
const SEASONS = [
  { season: 'spring', months: ['mar', 'apr', 'may'], color: '#84cc16' },
  { season: 'summer', months: ['jun', 'jul', 'aug'], color: '#f59e0b' },
  { season: 'autumn', months: ['sep', 'oct', 'nov'], color: '#ea580c' },
  { season: 'winter', months: ['dec', 'jan', 'feb'], color: '#3b82f6' }
];
const MIN_COMPARED_KM = 10; // The consumption of a very short trip says little

const two = (value: number) => String(value).padStart(2, '0');

function getWeek(date: Date) {
  const firstDay = new Date(date.getFullYear(), 0, 1);
  const days = Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() - firstDay.getTime()) / 864e5);
  return Math.ceil((days + firstDay.getDay() + 1) / 7);
}

/** The local day, week and month of a trip. The hour is null when only the date is known. */
function getPeriods({ endTime }: ChargeCycle) {
  const date = toLocalDate(endTime);
  const year = date.getFullYear();
  return {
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

/** All totals that the trip tabs show. */
export function calculateTotals(trips: Trip[], chargeCycles: ChargeCycle[]) {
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
      avgTripsPerMonth: average(all.trips, monthlyData.length, 0),
      avgKmPerMonth: average(all.distance, monthlyData.length, 0)
    },
    hourData: HOURS.map(hour => ({ hour, ...select(trip => trip.hour === hour) })),
    dayData: DAYS.map(day => {
      const group = select(trip => trip.weekday === day);
      return { day, ...group, avgDist: average(group.distance, group.trips, 1) };
    }),
    tripTypes: TRIP_TYPES.map(({ type, color }, index) => ({ type, color, ...select(trip => isBetween(trip.distanceKm, TRIP_TYPES, index)) })),
    speedEfficiency: SPEED_RANGES.map(({ range }, index) => ({ range, ...select(trip => isBetween(trip.speedKmh, SPEED_RANGES, index)) })),
    seasonalData: SEASONS.map(({ season, months, color }) => ({ season, color, ...select(trip => months.includes(trip.monthName)) })),
    monthlyData,
    weeklyData: groupBy('week').map(toTimeView),
    dailyData: groupBy('day').map(toTimeView),
    bestTrip: byConsumption.at(0) ?? null,
    worstTrip: byConsumption.at(-1) ?? null
  };
}

export type TripTotals = ReturnType<typeof calculateTotals>;
