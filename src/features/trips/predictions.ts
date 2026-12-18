import type { Preferences } from '../settings/preferences';
import { calculateCosts } from './costs';
import { gridEnergy } from './energy';
import type { TripTotals } from './statistics';

const RELIABLE_DAYS = 30;
const RECENT_DAYS = 90;

/**
 * A year and the next 30 days, from the recorded days. Energy and cost cover all driving, at the average consumption of the trips that
 * have one. Null without trips.
 */
export function calculatePredictions({ summary, recentWindows }: TripTotals, preferences: Preferences) {
  const { coveredDays, totalDistance, totalTrips, avgConsumption } = summary;
  const recent = recentWindows.days90?.current;
  if (coveredDays === 0 || !recent) return null;

  const perYear = (total: number) => total / coveredDays * 365;
  const annualDistance = perYear(totalDistance);
  /** kWh at the battery */
  const annualEnergy = avgConsumption !== null ? annualDistance * avgConsumption / 100 : null;
  const annualCosts = annualEnergy !== null ? calculateCosts(annualDistance, annualEnergy, preferences) : null;
  const recentPer30 = (total: number) => total / Math.min(RECENT_DAYS, coveredDays) * 30;

  return {
    annualDistance,
    annualTrips: perYear(totalTrips),
    annualEnergy,
    /** kWh from the grid */
    annualGridEnergy: annualEnergy !== null ? gridEnergy(annualEnergy, preferences.chargingEfficiency) : null,
    annualCost: annualCosts?.electricCost ?? null,
    annualSavings: annualCosts?.savings ?? null,
    fiveYearDistance: annualDistance * 5,
    fiveYearSavings: annualCosts ? annualCosts.savings * 5 : null,
    next30Distance: recentPer30(recent.distance),
    next30Trips: recentPer30(recent.trips),
    recordedDays: coveredDays,
    /** Under 30 recorded days, so less reliable */
    isShortHistory: coveredDays < RELIABLE_DAYS,
    /** Fraction of the distance with a known consumption */
    consumptionCoverage: totalDistance > 0 ? summary.energyDistance / totalDistance : 0
  };
}

export type Predictions = NonNullable<ReturnType<typeof calculatePredictions>>;
