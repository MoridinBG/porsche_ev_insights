import { useMemo, useState } from 'react';
import type { CarModel } from '../car/models';
import type { Preferences } from '../settings/preferences';
import { useTranslation } from '../../shared/i18n';
import { createUnits, getElecConsDomain } from '../../shared/units';
import { analyzeBattery } from './battery';
import { calculateBenchmarks } from './benchmarks';
import { getChartData, type TimeView } from './chartData';
import { analyzeCharging } from './charging';
import { calculateCo2 } from './co2';
import { calculateCosts } from './costs';
import { getDrivingInsights } from './insights';
import { calculatePredictions } from './predictions';
import { calculateTotals } from './statistics';
import type { ChargeCycle, Trip } from './trip';

export interface TripHistory {
  trips: Trip[];
  chargeCycles: ChargeCycle[];
}

/** Everything that the trip tabs show. */
export function useAnalytics({ trips, chargeCycles }: TripHistory, batteryKwh: number, model: CarModel | null, preferences: Preferences) {
  const { t } = useTranslation();
  const [timeView, setTimeView] = useState<TimeView>('month');
  const totals = useMemo(() => calculateTotals(trips, chargeCycles), [trips, chargeCycles]);

  const results = useMemo(() => {
    const { unitSystem, elecConsFormat } = preferences;
    const units = createUnits(preferences);
    const { summary } = totals;
    const costs = calculateCosts(summary.totalDistance, summary.totalEnergy, preferences);
    const battery = analyzeBattery(totals, batteryKwh, model, unitSystem);
    return {
      units,
      costs,
      battery,
      monthlyCosts: totals.monthlyData.map(month => ({ month: t(`months.${month.month}`), ...calculateCosts(month.distance, month.energy, preferences) })),
      co2: calculateCo2(summary.totalDistance, summary.totalEnergy, preferences),
      monthlyCo2: totals.monthlyData.map(month => ({ month: t(`months.${month.month}`), ...calculateCo2(month.distance, month.energy, preferences) })),
      predictions: calculatePredictions(totals, costs),
      charging: analyzeCharging(totals, costs, batteryKwh),
      benchmarks: calculateBenchmarks(totals, battery, model, unitSystem, t),
      insights: getDrivingInsights(totals, unitSystem, units, t),
      charts: getChartData(totals, unitSystem, units, t),
      elecConsDomain: getElecConsDomain(elecConsFormat)
    };
  }, [totals, batteryKwh, model, preferences, t]);

  return { ...results, totals, preferences, timeView, setTimeView };
}

export type Analytics = ReturnType<typeof useAnalytics>;

export interface TabProps extends Analytics {
  darkMode: boolean;
}
