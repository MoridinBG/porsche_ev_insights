import { precise } from '../../shared/precise';

/** Yearly and monthly estimates from the recorded months. */
export function calculatePredictions(data, costs) {
  if (!data || data.monthlyData.length < 1) return null;

  const months = data.monthlyData.length;
  const avgMonthlyDistance = data.summary.avgKmPerMonth;
  const avgMonthlyTrips = data.summary.avgTripsPerMonth;
  const avgMonthlyEnergy = months > 0 ? precise.div(data.summary.totalEnergy, months) : 0;
  const avgMonthlyCost = costs ? precise.div(costs.electricCost, months) : 0;
  const avgMonthlySavings = costs ? precise.div(costs.savings, months) : 0;
  const annualDistance = precise.mul(avgMonthlyDistance, 12);
  const annualTrips = precise.mul(avgMonthlyTrips, 12);
  const annualEnergy = precise.mul(avgMonthlyEnergy, 12);
  const annualElectricCost = precise.mul(avgMonthlyCost, 12);
  const annualSavings = precise.mul(avgMonthlySavings, 12);
  const annualCharges = data.summary.totalChargeCycles > 0 ? Math.round((data.summary.totalChargeCycles / months) * 12) : 0;
  const fiveYearSavings = precise.mul(annualSavings, 5);
  const fiveYearDistance = precise.mul(annualDistance, 5);
  const summerMonths = data.monthlyData.filter(m => ['jun', 'jul', 'aug'].includes(m.month));
  const winterMonths = data.monthlyData.filter(m => ['dec', 'jan', 'feb'].includes(m.month));
  const avgSummerConsumption = summerMonths.length > 0 ? precise.div(summerMonths.reduce((s, m) => s + m.consumption, 0), summerMonths.length) : data.summary.avgConsumption;
  const avgWinterConsumption = winterMonths.length > 0 ? precise.div(winterMonths.reduce((s, m) => s + m.consumption, 0), winterMonths.length) : data.summary.avgConsumption;
  const recentMonths = data.monthlyData.slice(-3);
  const nextMonthDistance = recentMonths.length > 0 ? Math.round(recentMonths.reduce((s, m) => s + m.distance, 0) / recentMonths.length) : avgMonthlyDistance;
  const nextMonthTrips = recentMonths.length > 0 ? Math.round(recentMonths.reduce((s, m) => s + m.trips, 0) / recentMonths.length) : avgMonthlyTrips;

  return {
    avgMonthlyDistance: Math.round(avgMonthlyDistance),
    avgMonthlyTrips: Math.round(avgMonthlyTrips),
    avgMonthlyEnergy: precise.round(avgMonthlyEnergy, 1),
    avgMonthlyCost: precise.round(avgMonthlyCost, 2),
    avgMonthlySavings: precise.round(avgMonthlySavings, 2),
    annualDistance: Math.round(annualDistance),
    annualTrips: Math.round(annualTrips),
    annualEnergy: Math.round(annualEnergy),
    annualElectricCost: Math.round(annualElectricCost),
    annualSavings: Math.round(annualSavings),
    annualCharges,
    fiveYearSavings: Math.round(fiveYearSavings),
    fiveYearDistance: Math.round(fiveYearDistance),
    avgSummerConsumption: precise.round(avgSummerConsumption, 1),
    avgWinterConsumption: precise.round(avgWinterConsumption, 1),
    nextMonthDistance,
    nextMonthTrips
  };
}
