// @vitest-environment jsdom
import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { findModel } from '../src/features/car/models';
import { completePreferences } from '../src/features/settings/preferences';
import { analyzeBattery } from '../src/features/trips/battery';
import { analyzeCharging } from '../src/features/trips/charging';
import { calculateCosts } from '../src/features/trips/costs';
import { calculatePredictions } from '../src/features/trips/predictions';
import { calculateTotals } from '../src/features/trips/statistics';
import type { Trip, TripHistory } from '../src/features/trips/trip';
import { useAnalytics } from '../src/features/trips/useAnalytics';
import { I18nProvider } from '../src/shared/i18n';
import { createCycle, createSession, createTrip, dailyTrips } from './support/fixtures';

const defaults = completePreferences(null);
const offPeak = { ...defaults, offPeakEnabled: true };
const totals = (trips: Trip[]) => calculateTotals(trips, 'EU');
const charging = (history: Partial<TripHistory>, sessions = [createSession('2026-11-01T23:00:00', '2026-11-02T03:00:00')]) => {
  const { trips = [], chargeCycles = [] } = history;
  return analyzeCharging(totals(trips), { trips, chargeCycles }, sessions, 100, offPeak);
};

describe('cost and CO2 of the driving', () => {
  const analyze = (trips: Trip[]) =>
    renderHook(() => useAnalytics({ trips, chargeCycles: [] }, [], null, null, defaults), { wrapper: I18nProvider }).result.current;
  // 100 km at 18 kWh/100 km and 100 km without consumption, at €0.25/kWh and 90%; petrol 8 L/100 km at €1.80, 211 g/kWh in the EU
  const result = analyze([createTrip('2026-11-01', { distanceKm: 100, consumption: 18 }), createTrip('2026-11-02', { distanceKm: 100, consumption: null })]);

  it('compare with petrol only over the distance with a known consumption', () => {
    expect(result.costs?.petrolCost).toBeCloseTo(14.4);
    expect(result.costs?.savings).toBeCloseTo(9.4);
    expect(result.co2?.litersAvoided).toBeCloseTo(8);
  });
  it('count the CO2 of petrol from well to wheel, and the grid electricity with the losses', () => {
    expect(result.co2?.co2Petrol).toBeCloseTo(23.2);
    expect(result.co2?.co2Electric).toBeCloseTo(4.22);
  });
  it('are absent when no trip has a consumption', () => {
    expect(analyze([createTrip('2026-11-01', { consumption: null })])).toMatchObject({ costs: null, co2: null });
  });
});

it('pays for the grid electricity, losses included', () => {
  expect(calculateCosts(0, 900, defaults).electricCost).toBeCloseTo(250);
});

describe('charge cycles', () => {
  it('give the distance and energy per charge, whatever the trips', () => {
    const chargeCycles = [createCycle('2026-11-01', { distanceKm: 100, consumption: 20 }), createCycle('2026-11-03', { distanceKm: 200, consumption: 25 })];
    expect(charging({ chargeCycles, trips: [createTrip('2026-11-02', { distanceKm: 5 })] }).cycles).toMatchObject({ avgDistance: 150, energyBetweenCharges: 35 });
  });

  // Charges at noon on days 1, 3, 5 and 7. The trip history starts on day 2, so the first interval lacks trips.
  const chargeCycles = ['01', '03', '05', '07'].map(day => createCycle(`2026-11-${day}T12:00:00`));
  const trip = (day: string) => createTrip(`2026-11-${day}T12:00:00`);
  it('count the trips of the intervals inside the trip history, a trip at a charge only once', () => {
    const trips = ['02', '03', '04', '04', '05', '06', '06', '07'].map(trip);
    expect(charging({ chargeCycles, trips }).cycles?.tripsPerCycle).toBe(3);
  });
  it('give no trips per charge with fewer than 2 intervals inside the trip history', () => {
    expect(charging({ chargeCycles, trips: ['03', '04', '05', '06'].map(trip) }).cycles?.tripsPerCycle).toBeNull();
  });
});

describe('charging sessions', () => {
  const ac = [
    createSession('2026-11-01T23:00:00', '2026-11-02T03:00:00', { averageKw: 7.5, energyKwh: 52 }),
    createSession('2026-11-02T18:00:00', '2026-11-02T22:00:00', { averageKw: 2.5, energyKwh: 29 }),
    createSession('2026-11-03T21:00:00', '2026-11-04T01:00:00', { averageKw: 5, energyKwh: null })
  ];

  it('use average power and net charging time for the total and median, even without reported energy', () => {
    expect(charging({}, ac).sessions).toMatchObject({ count: 3, totalEnergy: 60, medianEnergy: 20 });
  });
  it('leave sessions without average power or net time out of energy estimates', () => {
    const missing = [{ ...ac[0], averageKw: null }, { ...ac[1], seconds: null }];
    expect(charging({}, [...ac, ...missing]).sessions).toMatchObject({ count: 3, totalEnergy: 60 });
  });
  it('leave out DC, and sessions without a type above 22 kW', () => {
    const others = [
      createSession('2026-11-05T12:00:00', '2026-11-05T12:30:00', { type: 'DC', averageKw: 100, energyKwh: 50 }),
      createSession('2026-11-06T12:00:00', '2026-11-06T12:30:00', { type: null, averageKw: 100 }),
      createSession('2026-11-07T18:00:00', '2026-11-07T22:00:00', { type: null, averageKw: 7 })
    ];
    expect(charging({}, [...ac, ...others]).sessions).toMatchObject({ count: 4, inferredCount: 1 });
  });
  it('are none with fewer than 3 AC sessions', () => {
    expect(charging({}, ac.slice(0, 2)).sessions).toBeNull();
  });
  // In the window from 23:00 to 07:00: all of the 30 kWh, none of the 10 kWh, and half of the 20 kWh
  it('estimate the off-peak share by kWh and its cost', () => {
    const { share, estimatedCost, allOffPeakCost, potentialSaving } = charging({}, ac).sessions!.offPeak!;
    expect(share).toBeCloseTo(2 / 3);
    expect([estimatedCost, allOffPeakCost, potentialSaving].map(value => Number(value.toFixed(2)))).toEqual([11, 9, 2]);
  });
  // Plugged in from 18:00 to 09:00, with power for less than 4 hours, all before the off-peak window.
  it('take a session to charge from its start for its net time', () => {
    const nights = [['01', '02'], ['02', '03'], ['03', '04']].map(([day, next]) =>
      createSession(`2026-11-${day}T18:00:00`, `2026-11-${next}T09:00:00`, { averageKw: 2.7, seconds: 13861 }));
    const { totalEnergy, offPeak } = charging({}, nights).sessions!;
    expect(totalEnergy).toBeCloseTo(3 * 2.7 * 13861 / 3600, 8);
    expect(offPeak?.share).toBe(0);
  });
});

describe('predictions', () => {
  it('project from fewer than 30 recorded days, marked as less reliable', () => {
    // 10 km a day for 10 days
    const predictions = calculatePredictions(totals(dailyTrips('2027-01-01', '2027-01-10')), defaults);
    expect(predictions).toMatchObject({ recordedDays: 10, isShortHistory: true });
    expect(predictions?.annualDistance).toBeCloseTo(3650);
  });
  it('are not marked as less reliable from 30 recorded days', () => {
    expect(calculatePredictions(totals(dailyTrips('2027-01-01', '2027-01-30')), defaults)?.isShortHistory).toBe(false);
  });
  it('take the energy of a year from all distance at the known average consumption', () => {
    // 600 km in 30 days, half of it at 20 kWh/100 km
    const trips = [...dailyTrips('2027-01-01', '2027-01-30', { consumption: 20 }), ...dailyTrips('2027-01-01', '2027-01-30', { consumption: null })];
    const predictions = calculatePredictions(totals(trips), defaults);
    expect(predictions?.annualDistance).toBeCloseTo(7300);
    expect(predictions?.annualEnergy).toBeCloseTo(1460);
    expect(predictions?.consumptionCoverage).toBe(0.5);
  });
});

describe('range', () => {
  // 100 km in each season: 20 kWh/100 km in summer, 25 in winter
  const seasonTrips = (month: string, count: number, consumption: number) =>
    Array.from({ length: count }, (_, index) => createTrip(`2026-${month}-${String(index + 10)}`, { distanceKm: 100 / count, consumption }));

  it('by summer and winter shows only when both seasons have enough driving', () => {
    const both = totals([...seasonTrips('07', 5, 20), ...seasonTrips('01', 5, 25)]);
    expect(analyzeBattery(both, 100, null, 'metric').seasonalRange).toMatchObject({ summerRange: 500, winterRange: 400, winterReduction: 0.2 });
    const fewWinterTrips = totals([...seasonTrips('07', 5, 20), ...seasonTrips('01', 4, 25)]);
    expect(analyzeBattery(fewWinterTrips, 100, null, 'metric').seasonalRange).toBeNull();
  });
  it('needs the battery size, and the official values need the model', () => {
    const trips = totals(seasonTrips('07', 5, 20));
    expect(analyzeBattery(trips, null, findModel('taycan-4s-pb+-2025'), 'metric')).toMatchObject({ realWorldRange: null, official: { range: 558 } });
    expect(analyzeBattery(trips, 100, null, 'metric')).toMatchObject({ realWorldRange: 500, official: null });
  });
});
