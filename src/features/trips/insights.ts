import type { Translate } from '../../shared/i18n';
import type { UnitSystem } from '../../shared/unitSystems';
import { getSpeedRangeLabels, type Units } from '../../shared/units';
import type { BatteryAnalysis } from './battery';
import type { ChargingAnalysis } from './charging';
import type { Group, TripTotals } from './statistics';

export interface Insight {
  iconName: string;
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'success';
  /** How the insight is calculated */
  explanation: string;
  tips: string[];
}

const COMMUTE_HOURS = ['07', '08', '17', '18', '19'];

const hasMeasured = (group: Group, trips: number, km: number): group is Group & { consumption: number } =>
  group.consumption !== null && group.energyTrips >= trips && group.energyDistance >= km;

/** Facts measured in the trips and charges, each shown only when its data is enough. The order is fixed. */
export function getDrivingInsights(
  { summary, hourData, speedEfficiency, recentWindows, tripLengths }: TripTotals, battery: BatteryAnalysis, charging: ChargingAnalysis,
  { batteryKwh, unitSystem, units, t, language }: { batteryKwh: number | null; unitSystem: UnitSystem; units: Units; t: Translate; language: string }
) {
  const insights: Insight[] = [];
  const cons = (value: number) => units.elecCons(value).formatted;
  const dist = (km: number) => units.dist(km).formatted;
  const add = (insight: Omit<Insight, 'tips'>, tips: (string | false)[] = []) => insights.push({ ...insight, tips: tips.filter(tip => tip !== false) });

  const { under10, from10, from100 } = tripLengths;
  if (hasMeasured(under10, 5, 20) && hasMeasured(from10, 5, 20)) {
    const difference = under10.consumption / from10.consumption - 1;
    if (Math.abs(difference) >= 0.1) {
      const shortShare = summary.totalTrips > 0 ? under10.trips / summary.totalTrips : 0;
      add({
        iconName: 'warning', title: t('insights.shortTrips'), severity: difference > 0 ? 'warning' : 'success',
        description: t(difference > 0 ? 'insights.shortTripsMore' : 'insights.shortTripsLess', {
          dist: units.dist(10).formatted, pct: units.percent(Math.abs(difference)), unit: units.distUnit, a: cons(under10.consumption), b: cons(from10.consumption)
        }),
        explanation: t('insights.shortTripsHow', { short: dist(10), min: dist(20) })
      }, [difference >= 0.15 && shortShare >= 0.3 && t('insights.tipCombineShortTrips')]);
    }
  }

  const { seasonalRange } = battery;
  if (seasonalRange && seasonalRange.winterReduction >= 0.1) {
    add({
      iconName: 'snowflake', title: t('insights.winterRange'), severity: 'warning',
      description: t('insights.winterRangeDesc', { summer: units.dist(seasonalRange.summerRange).formatted, winter: units.dist(seasonalRange.winterRange).formatted }),
      explanation: t('insights.winterRangeHow', { min: dist(100) })
    }, [t('insights.tipPrecondition'), t('insights.tipSeatHeating')]);
  }

  const trend = recentWindows.days90;
  if (trend?.previous && hasMeasured(trend.current, 0, 200) && hasMeasured(trend.previous, 0, 200)) {
    const change = trend.current.consumption / trend.previous.consumption - 1;
    if (Math.abs(change) >= 0.05) {
      add({
        iconName: 'chartBar', title: t('insights.trend'), severity: change < 0 ? 'success' : 'info',
        description: t(change < 0 ? 'insights.trendFell' : 'insights.trendRose', { pct: units.percent(Math.abs(change)), date: trend.current.end.toLocaleDateString(language) }),
        explanation: t('insights.trendHow', { min: dist(200) })
      });
    }
  }

  const { weekdayAvgDistance, weekendAvgDistance, weekdayTrips, weekendTrips } = summary;
  if (weekdayAvgDistance && weekendAvgDistance && weekdayTrips >= 5 && weekendTrips >= 5) {
    const ratio = weekendAvgDistance / weekdayAvgDistance;
    const values = { weekend: units.dist(weekendAvgDistance, 1).formatted, weekday: units.dist(weekdayAvgDistance, 1).formatted };
    const explanation = t('insights.weekendHow');
    if (ratio >= 1.5) add({ iconName: 'patterns', title: t('insights.weekendTrips'), severity: 'info', description: t('insights.weekendLonger', { x: units.number(ratio), ...values }), explanation });
    else if (ratio <= 1 / 1.5) add({ iconName: 'patterns', title: t('insights.weekendTrips'), severity: 'info', description: t('insights.weekendShorter', { x: units.number(1 / ratio), ...values }), explanation });
  }

  if (from100.consumption !== null && from100.energyTrips >= 3) {
    const range = batteryKwh ? batteryKwh * 100 / from100.consumption : null;
    const values = { dist: units.dist(100).formatted, cons: cons(from100.consumption) };
    add({
      iconName: 'car', title: t('insights.longTrips'), severity: 'info',
      description: range === null ? t('insights.longTripsDesc', values) : t('insights.longTripsRangeDesc', { ...values, range: units.dist(range).formatted }),
      explanation: t('insights.longTripsHow', { long: dist(100) })
    });
  }

  const [bestSpeed] = speedEfficiency.filter(group => hasMeasured(group, 5, 50)).toSorted((a, b) => a.consumption - b.consumption);
  if (bestSpeed && summary.avgConsumption !== null && bestSpeed.consumption < summary.avgConsumption) {
    add({
      iconName: 'lightbulb', title: t('insights.sweetSpot'), severity: 'success',
      description: t('insights.sweetSpotDesc', { speed: getSpeedRangeLabels(unitSystem)[bestSpeed.range], cons: cons(bestSpeed.consumption) }),
      explanation: t('insights.sweetSpotHow', { min: dist(50) })
    });
  }

  const timedTrips = hourData.reduce((sum, { trips }) => sum + trips, 0);
  const commuteTrips = hourData.filter(({ hour }) => COMMUTE_HOURS.includes(hour)).reduce((sum, { trips }) => sum + trips, 0);
  if (timedTrips > 0 && commuteTrips / timedTrips > 0.3) {
    add({ iconName: 'car', title: t('insights.dailyCommuter'), severity: 'info', description: t('insights.dailyCommuterDesc', { pct: units.percent(commuteTrips / timedTrips) }), explanation: t('insights.dailyCommuterHow') });
  }

  const { sessions } = charging;
  if (sessions) {
    const offPeak = sessions.offPeak;
    const showsOffPeak = !!offPeak && offPeak.share < 0.5 && offPeak.potentialSaving > 0;
    const description = [
      t('insights.chargingSessionsDesc', { energy: units.energy(sessions.medianEnergy) }),
      showsOffPeak && t('insights.offPeakShareDesc', { share: units.percent(offPeak.share), saving: units.money(offPeak.potentialSaving) })
    ].filter(Boolean).join(' ');
    const explanation = `${t('battery.sessionEnergyNote')} ${t('insights.chargingSessionsHow')}`;
    add({ iconName: 'plug', title: t('insights.chargingSessions'), severity: 'info', description, explanation }, [showsOffPeak && t('insights.tipChargingTimer')]);
  }
  return insights;
}
