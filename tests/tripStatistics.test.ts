import { describe, expect, it } from 'vitest';
import { calculateTotals } from '../src/features/trips/statistics';
import type { Trip } from '../src/features/trips/trip';
import { createTrip, dailyTrips } from './support/fixtures';

const totals = (trips: Trip[]) => calculateTotals(trips, 'EU');

describe('calculateTotals', () => {
  it('counts a long trip more than a short one, in the summary and in each group', () => {
    const { summary, monthlyData, weeklyData, seasonalData } = totals([
      createTrip('2026-06-02T08:00:00', { distanceKm: 20, consumption: 30 }),
      createTrip('2026-06-02T18:00:00', { distanceKm: 30, consumption: 20 })
    ]);
    expect(summary).toMatchObject({ totalTrips: 2, totalDistance: 50, totalEnergy: 12, avgConsumption: 24 });
    expect(monthlyData).toMatchObject([{ month: 'jun', distance: 50, energy: 12, consumption: 24 }]);
    expect(weeklyData).toMatchObject([{ energy: 12, consumption: 24 }]);
    expect(seasonalData.find(({ season }) => season === 'summer')).toMatchObject({ energy: 12, consumption: 24 });
  });
  it('shows an exact moment at the local hour and a time without a zone as printed', () => {
    const hours = totals([createTrip('2026-11-02T08:10:00.000Z'), createTrip('2026-11-02T17:10:00')]).hourData;
    expect(hours.filter(({ trips }) => trips > 0).map(({ hour }) => hour)).toEqual(['10', '17']);
  });
  it('gives a trip near midnight to the local day', () => {
    expect(totals([createTrip('2026-11-30T23:30:00.000Z')]).dailyData).toMatchObject([{ period: '2026-12-01' }]);
  });
  it('gives a trip without a time to its day, but to no hour', () => {
    const { hourData, dayData } = totals([createTrip('2026-11-02')]);
    expect(hourData.every(({ trips }) => trips === 0)).toBe(true);
    expect(dayData.filter(({ trips }) => trips > 0)).toMatchObject([{ day: 'mon', avgDist: 12 }]);
  });
  it('compares only trips of at least 10 km', () => {
    const { bestTrip, worstTrip } = totals([createTrip('2026-11-01', { distanceKm: 2, consumption: 60 }), createTrip('2026-11-02', { consumption: 25 }), createTrip('2026-11-03', { consumption: 18 })]);
    expect([bestTrip?.consumption, worstTrip?.consumption]).toEqual([18, 25]);
  });
});

describe('trips without consumption', () => {
  it('count in distance and trips, but not in energy, consumption or the best and worst trip', () => {
    const { summary, bestTrip, worstTrip } = totals([
      createTrip('2026-11-01', { distanceKm: 50, consumption: 20 }),
      createTrip('2026-11-02', { distanceKm: 30, consumption: null }),
      createTrip('2026-11-03', { distanceKm: 50, consumption: 24 })
    ]);
    expect(summary).toMatchObject({ totalTrips: 3, totalDistance: 130, energyDistance: 100, tripsWithoutConsumption: 1, totalEnergy: 22, avgConsumption: 22 });
    expect([bestTrip?.consumption, worstTrip?.consumption]).toEqual([20, 24]);
  });
  it('leave no energy figures when no trip has one', () => {
    const { summary, bestTrip } = totals([createTrip('2026-11-01', { consumption: null }), createTrip('2026-11-02', { consumption: null })]);
    expect(summary).toMatchObject({ totalTrips: 2, totalDistance: 24, totalEnergy: 0, avgConsumption: null });
    expect(bestTrip).toBeNull();
  });
});

// 10 km a day for 30 days, in months of 30.44 days
describe('averages per month', () => {
  it('use the recorded days, wherever the month boundaries are', () => {
    expect(totals(dailyTrips('2027-01-01', '2027-01-30')).summary.avgKmPerMonth).toBeCloseTo(304.4);
    expect(totals(dailyTrips('2027-01-30', '2027-02-28')).summary.avgKmPerMonth).toBeCloseTo(304.4);
  });
  it('leave out a hole of 60 days between two imports', () => {
    const trips = [...dailyTrips('2027-01-01', '2027-01-15'), ...dailyTrips('2027-03-17', '2027-03-31')];
    expect(totals(trips).summary.avgKmPerMonth).toBeCloseTo(304.4);
  });
  it('are absent under 30 recorded days', () => {
    expect(totals(dailyTrips('2027-01-01', '2027-01-29')).summary.avgKmPerMonth).toBeNull();
  });
});

it('counts a January trip as summer in Australia', () => {
  const { seasonalData } = calculateTotals([createTrip('2027-01-10')], 'AU');
  expect(seasonalData.find(({ season }) => season === 'summer')?.trips).toBe(1);
});

it('averages the distance of weekday trips and of weekend trips apart', () => {
  // 2026-11-02 is a Monday
  const { summary } = totals([
    createTrip('2026-11-02', { distanceKm: 10 }), createTrip('2026-11-03', { distanceKm: 20 }), createTrip('2026-11-04', { distanceKm: 30 }),
    createTrip('2026-11-07', { distanceKm: 100 })
  ]);
  expect(summary).toMatchObject({ weekdayAvgDistance: 20, weekendAvgDistance: 100 });
});

describe('the last 30 days', () => {
  it('end at the day of the latest trip', () => {
    const { current } = totals([createTrip('2026-10-02'), createTrip('2026-10-03'), createTrip('2026-11-01')]).recentWindows.days30!;
    expect(current).toMatchObject({ trips: 2, distance: 24 });
  });
  it('are compared with the 30 days before only with 60 recorded days', () => {
    expect(totals(dailyTrips('2026-09-04', '2026-11-01')).recentWindows.days30?.previous).toBeNull();
    expect(totals(dailyTrips('2026-09-03', '2026-11-01')).recentWindows.days30?.previous).toMatchObject({ trips: 30 });
  });
});
