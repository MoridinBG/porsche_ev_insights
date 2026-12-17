import { expect, it } from 'vitest';
import { analyzeBattery } from '../src/features/trips/battery';
import { analyzeCharging } from '../src/features/trips/charging';
import { calculateCosts } from '../src/features/trips/costs';
import { calculateEnvironmental } from '../src/features/trips/environmental';
import { calculatePredictions } from '../src/features/trips/predictions';
import { SAMPLE_DATA } from '../src/features/trips/sampleData';
import { DEFAULT_SETTINGS, changeUnitSystem } from '../src/features/settings/useSettings';
import { createUnits } from '../src/shared/units';

const trips = { ...SAMPLE_DATA, summary: { ...SAMPLE_DATA.summary, totalDistance: 1000, totalEnergy: 200, avgConsumption: 20, totalTrips: 50, totalChargeCycles: 5 } };

it('compares electricity with petrol', () => {
  // 200 kWh at 0.25, and 80 L at 1.80
  expect(calculateCosts(trips, DEFAULT_SETTINGS)).toMatchObject({ electricCost: 50, petrolCost: 144, savings: 94, savingsRate: 65 });
});
it('gives the same cost when the petrol consumption is typed as km/L', () => {
  const settings = { ...DEFAULT_SETTINGS, petrolConsumption: 12.5, fuelConsFormat: 'km/L' };
  expect(calculateCosts(trips, settings).petrolCost).toBe(144);
  expect(calculateEnvironmental(trips, settings).litersAvoided).toBe(80);
});
it('estimates range and charging from the battery size', () => {
  const settings = { ...DEFAULT_SETTINGS, batteryCapacity: 95 };
  expect(analyzeBattery(trips, settings, null)).toMatchObject({ realWorldRange: 475, distancePerCharge: 200, energyPerTrip: 4 });
  expect(analyzeCharging(trips, null, settings)).toMatchObject({ energyPerCharge: 40, socUsedPerCycle: 42 });
});
it('returns nothing without trips', () => {
  expect(calculateCosts(null, DEFAULT_SETTINGS)).toBeNull();
  expect(calculatePredictions(null, null)).toBeNull();
});
it('shows distances in miles for imperial units', () => {
  expect(createUnits(changeUnitSystem(DEFAULT_SETTINGS, 'imperial_uk')).dist(100).formatted).toBe('62 mi');
});
it('compares summer and winter in the sample data', () => {
  const { avgSummerConsumption, avgWinterConsumption } = calculatePredictions(SAMPLE_DATA, null);
  expect([avgSummerConsumption, avgWinterConsumption]).toEqual([24.7, 26.1]); // Average of jun, jul, aug and of dec, jan
});
