import { describe, expect, it } from 'vitest';
import { completePreferences } from '../src/features/settings/preferences';
import { analyzeBattery } from '../src/features/trips/battery';
import { analyzeCharging } from '../src/features/trips/charging';
import { calculateCo2 } from '../src/features/trips/co2';
import { calculateCosts } from '../src/features/trips/costs';
import { calculatePredictions } from '../src/features/trips/predictions';
import { calculateTotals } from '../src/features/trips/statistics';
import { createTrip } from './support/fixtures';

const defaults = completePreferences(null);

describe('calculateTotals', () => {
  it('counts a long trip more than a short one, in the summary and in each group', () => {
    const { summary, monthlyData, weeklyData, seasonalData } = calculateTotals([
      createTrip('2026-06-02T08:00:00', { distanceKm: 10, consumption: 40 }),
      createTrip('2026-06-02T18:00:00', { distanceKm: 90, consumption: 20 })
    ], []);
    expect(summary).toMatchObject({ totalTrips: 2, totalDistance: 100, totalEnergy: 22, avgConsumption: 22 });
    expect(monthlyData).toMatchObject([{ month: 'jun', distance: 100, energy: 22, consumption: 22 }]);
    expect(weeklyData).toMatchObject([{ energy: 22, consumption: 22 }]);
    expect(seasonalData.find(({ season }) => season === 'summer')).toMatchObject({ energy: 22, consumption: 22 });
  });
  it('shows an exact moment at the local hour and a time without a zone as printed', () => {
    const hours = calculateTotals([createTrip('2026-11-02T08:10:00.000Z'), createTrip('2026-11-02T17:10:00')], []).hourData;
    expect(hours.filter(({ trips }) => trips > 0).map(({ hour }) => hour)).toEqual(['10', '17']);
  });
  it('gives a trip near midnight to the local day', () => {
    expect(calculateTotals([createTrip('2026-11-30T23:30:00.000Z')], []).dailyData).toMatchObject([{ period: '2026-12-01' }]);
  });
  it('gives a trip without a time to its day, but to no hour', () => {
    const { hourData, dayData } = calculateTotals([createTrip('2026-11-02')], []);
    expect(hourData.every(({ trips }) => trips === 0)).toBe(true);
    expect(dayData.filter(({ trips }) => trips > 0)).toMatchObject([{ day: 'mon', avgDist: 12 }]);
  });
  it('counts charge cycles in their month', () => {
    const { summary, monthlyData } = calculateTotals([createTrip('2026-10-02'), createTrip('2026-11-02')], [createTrip('2026-11-03'), createTrip('2026-11-05')]);
    expect(summary).toMatchObject({ totalChargeCycles: 2, avgTripsPerCharge: 1 });
    expect(monthlyData.map(({ cycles }) => cycles)).toEqual([0, 2]);
  });
  it('compares only trips of at least 10 km', () => {
    const { bestTrip, worstTrip } = calculateTotals([createTrip('2026-11-01', { distanceKm: 2, consumption: 60 }), createTrip('2026-11-02', { consumption: 25 }), createTrip('2026-11-03', { consumption: 18 })], []);
    expect([bestTrip?.consumption, worstTrip?.consumption]).toEqual([18, 25]);
  });
});

describe('analysis', () => {
  // 1,000 km and 200 kWh in 50 trips and 5 charges
  const trips = Array.from({ length: 50 }, () => createTrip('2026-11-02', { distanceKm: 20 }));
  const totals = calculateTotals(trips, trips.slice(0, 5));
  const costs = calculateCosts(1000, 200, defaults);

  it('compares electricity with petrol', () => {
    expect(costs).toMatchObject({ electricCost: 50, petrolCost: 144, savings: 94, savingsRate: 65, costPerDistElectric: 0.05 });
    expect(calculateCo2(1000, 200, defaults)).toMatchObject({ co2Electric: 32.8, co2Petrol: 184.8, co2SavedKg: 152, litersAvoided: 80 });
  });
  it('gives the same result when the petrol consumption is typed as km/L', () => {
    const preferences = { ...defaults, petrolConsumption: 12.5, fuelConsFormat: 'km/L' };
    expect(calculateCosts(1000, 200, preferences).petrolCost).toBe(144);
    expect(calculateCo2(1000, 200, preferences).litersAvoided).toBe(80);
  });
  it('estimates range and charging from the battery size', () => {
    expect(analyzeBattery(totals, 95, null, 'metric')).toMatchObject({ realWorldRange: 475, distancePerCharge: 200, energyPerTrip: 4 });
    expect(analyzeCharging(totals, costs, 95)).toMatchObject({ energyPerCharge: 40, socUsedPerCycle: 42 });
  });
  it('estimates a year from the recorded months', () => {
    expect(calculatePredictions(totals, costs)).toMatchObject({ annualDistance: 12000, annualTrips: 600, annualSavings: 1128, nextMonthDistance: 1000 });
    expect(calculatePredictions(calculateTotals([], []), costs)).toBeNull();
  });
});
