import { precise } from '../../shared/precise';
import type { Costs } from './costs';
import type { TripTotals } from './statistics';

/** Estimates from the recorded months, or null without trips. The next month follows the last three. */
export function calculatePredictions({ summary, monthlyData, seasonalData }: TripTotals, costs: Costs) {
  const months = monthlyData.length;
  if (months === 0) return null;

  const perYear = (total: number) => total / months * 12;
  const recent = monthlyData.slice(-3);
  const recentAverage = (key: 'distance' | 'trips') => Math.round(precise.div(recent.reduce((sum, month) => sum + month[key], 0), recent.length));
  const getSeason = (name: string) => seasonalData.find(({ season, trips }) => season === name && trips > 0)?.consumption ?? summary.avgConsumption;

  return {
    annualDistance: Math.round(perYear(summary.totalDistance)),
    annualTrips: Math.round(perYear(summary.totalTrips)),
    annualEnergy: Math.round(perYear(summary.totalEnergy)),
    annualSavings: Math.round(perYear(costs.savings)),
    fiveYearSavings: Math.round(perYear(costs.savings) * 5),
    fiveYearDistance: Math.round(perYear(summary.totalDistance) * 5),
    avgSummerConsumption: getSeason('summer'),
    avgWinterConsumption: getSeason('winter'),
    nextMonthDistance: recentAverage('distance'),
    nextMonthTrips: recentAverage('trips')
  };
}
