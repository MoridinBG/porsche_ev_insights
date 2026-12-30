// @vitest-environment jsdom
import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ChargeSession } from '../src/features/car/chargeSessions';
import { completePreferences } from '../src/features/settings/preferences';
import type { Trip } from '../src/features/trips/trip';
import { useAnalytics } from '../src/features/trips/useAnalytics';
import { I18nProvider } from '../src/shared/i18n';
import { createSession, createTrip, dailyTrips } from './support/fixtures';

const preferences = { ...completePreferences(null), offPeakEnabled: true };

function findInsight(title: string, trips: Trip[], sessions: ChargeSession[] = []) {
  const { insights } = renderHook(() => useAnalytics({ trips, chargeCycles: [] }, sessions, null, null, preferences), { wrapper: I18nProvider }).result.current;
  return insights.find(insight => insight.title === title);
}

/** Trips on separate days of November 2026, from the first day given. */
const trips = (count: number, firstDay: number, changes: Partial<Trip>) =>
  Array.from({ length: count }, (_, index) => createTrip(`2026-11-${String(firstDay + index).padStart(2, '0')}`, changes));

describe('short trips', () => {
  // 5 trips of 5 km and 5 of 20 km, so half of the trips are short
  const shortAndLong = (short: number, long: number) => [...trips(5, 1, { distanceKm: 5, consumption: short }), ...trips(5, 10, { distanceKm: 20, consumption: long })];

  it('say how much less energy short trips use, when they use less', () => {
    expect(findInsight('Short Trips', shortAndLong(18, 22))?.description).toContain('use 18% less energy');
  });
  it('advise combining them only when they use at least 15% more', () => {
    expect(findInsight('Short Trips', shortAndLong(22.5, 20))?.tips).toEqual([]);
    expect(findInsight('Short Trips', shortAndLong(26, 20))?.tips).toEqual(['Combine short trips into one drive.']);
  });
});

// 2026-11-07 is a Saturday
describe('weekend trips', () => {
  const weekdays = [...trips(5, 2, { distanceKm: 10 }), ...trips(5, 9, { distanceKm: 10 })];
  const weekends = ['07', '08', '14', '15', '21'].map(day => createTrip(`2026-11-${day}`, { distanceKm: 100 }));

  it('compare the average distances with 5 trips on each side', () => {
    expect(findInsight('Weekend Trips', [...weekdays, ...weekends])).toBeDefined();
  });
  it('are not compared with fewer than 5 weekend trips', () => {
    expect(findInsight('Weekend Trips', [...weekdays, ...weekends.slice(1)])).toBeUndefined();
  });
});

describe('the consumption trend', () => {
  // 90 days at 20 kWh/100 km, then 90 days at 25
  const halves = (first: string, km: number) => [
    ...dailyTrips(first, '2026-03-31', { distanceKm: km, consumption: 20 }), ...dailyTrips('2026-04-01', '2026-06-29', { distanceKm: km, consumption: 25 })
  ];

  it('compares the last 90 days with the 90 days before', () => {
    expect(findInsight('Efficiency Trend', halves('2026-01-01', 10))?.description).toContain('rose 25%');
  });
  it('needs 180 recorded days', () => {
    expect(findInsight('Efficiency Trend', halves('2026-01-02', 10))).toBeUndefined();
  });
  it('needs 200 km in each 90 days', () => {
    expect(findInsight('Efficiency Trend', halves('2026-01-01', 2))).toBeUndefined();
  });
});

describe('AC charging', () => {
  const sessionsAt = (startHour: number) => ['01', '02', '03'].map(day => {
    const time = (hour: number) => `2026-11-${day}T${String(hour).padStart(2, '0')}:00:00`;
    return createSession(time(startHour), time(startHour + 3), { averageKw: 4 });
  });

  it('uses the calculated median energy for the AC insight', () => {
    expect(findInsight('AC Charging', trips(1, 1, {}), sessionsAt(18))?.description).toContain('12 kWh');
  });
  it('advises a charging timer when most charging was at the full price', () => {
    expect(findInsight('AC Charging', trips(1, 1, {}), sessionsAt(18))?.tips).toEqual(['Set a charging timer for the off-peak window.']);
  });
  it('gives no advice when most charging was off-peak', () => {
    expect(findInsight('AC Charging', trips(1, 1, {}), sessionsAt(1))?.tips).toEqual([]);
  });
});
