import { useMemo, useState, type ReactNode } from 'react';
import type { ChargeSession } from '../car/chargeSessions';
import type { CarModel } from '../car/models';
import type { Preferences } from '../settings/preferences';
import { useTranslation } from '../../shared/i18n';
import { createUnits, getElecConsDomain } from '../../shared/units';
import { analyzeBattery } from './battery';
import { getDrivingProfile } from './benchmarks';
import { getChartData, type TimeView } from './chartData';
import { analyzeCharging } from './charging';
import { calculateCo2 } from './co2';
import { calculateCosts } from './costs';
import { getDrivingInsights } from './insights';
import { calculatePredictions } from './predictions';
import { calculateTotals } from './statistics';
import type { TripHistory } from './trip';

/** Everything that the trip tabs show. */
export function useAnalytics(history: TripHistory, sessions: ChargeSession[], batteryKwh: number | null, model: CarModel | null, preferences: Preferences) {
  const { t, language } = useTranslation();
  const [timeView, setTimeView] = useState<TimeView>('month');
  const totals = useMemo(() => calculateTotals(history.trips, preferences.country), [history.trips, preferences.country]);

  const results = useMemo(() => {
    const { unitSystem, elecConsFormat } = preferences;
    const units = createUnits(preferences, language);
    const { summary } = totals;
    // Electric and petrol are compared over the distance with a known consumption
    const hasEnergy = summary.energyDistance > 0;
    const costs = hasEnergy ? calculateCosts(summary.energyDistance, summary.totalEnergy, preferences) : null;
    const battery = analyzeBattery(totals, batteryKwh, model, unitSystem);
    const charging = analyzeCharging(totals, history, sessions, batteryKwh, preferences);
    return {
      units,
      costs,
      battery,
      charging,
      monthlyCosts: totals.monthlyData.map(month => ({ month: t(`months.${month.month}`), ...calculateCosts(month.energyDistance, month.energy, preferences) })),
      co2: hasEnergy ? calculateCo2(summary.energyDistance, summary.totalEnergy, preferences) : null,
      monthlyCo2: totals.monthlyData.map(month => ({ month: t(`months.${month.month}`), ...calculateCo2(month.energyDistance, month.energy, preferences) })),
      predictions: calculatePredictions(totals, preferences),
      drivingProfile: getDrivingProfile(totals, t),
      insights: getDrivingInsights(totals, battery, charging, { batteryKwh, unitSystem, units, t, language }),
      charts: getChartData(totals, unitSystem, units, t),
      elecConsDomain: getElecConsDomain(elecConsFormat)
    };
  }, [totals, history, sessions, batteryKwh, model, preferences, t, language]);

  return { ...results, totals, preferences, timeView, setTimeView };
}

type Analytics = ReturnType<typeof useAnalytics>;

export interface TabProps extends Analytics {
  darkMode: boolean;
  /** Lets the user choose the model of the current car. Absent for the sample. */
  modelPicker?: ReactNode;
}
