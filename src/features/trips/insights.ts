import type { Translate } from '../../shared/i18n';
import { UNIT_SYSTEMS, type UnitSystem } from '../../shared/unitSystems';
import { getSpeedRangeLabels, type Units } from '../../shared/units';
import type { TripTotals } from './statistics';

interface Insight {
  iconName: string;
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'success';
}

const COMMUTE_HOURS = ['07', '08', '17', '18', '19'];
const SHORT_TRIP_EXTRA_PCT = 28; // Measured by the original author: 30.4 against 23.7 kWh/100 km
const MIN_TRIPS_PER_SPEED = 5;

/** Short texts about driving habits. */
export function getDrivingInsights({ summary, hourData, dayData, seasonalData, speedEfficiency }: TripTotals, unitSystem: UnitSystem, units: Units, t: Translate) {
  const insights: Insight[] = [];
  const distUnit = UNIT_SYSTEMS[unitSystem].distance;

  const commuteTrips = hourData.filter(({ hour }) => COMMUTE_HOURS.includes(hour)).reduce((sum, { trips }) => sum + trips, 0);
  const commutePct = summary.totalTrips > 0 ? Math.round(commuteTrips / summary.totalTrips * 100) : 0;
  if (commutePct > 30) {
    insights.push({ iconName: 'car', title: t('insights.dailyCommuter'), description: t('insights.dailyCommuterDesc', { pct: commutePct }), severity: 'info' });
  }

  if (summary.shortTripsPct > 40) {
    const dist = `${unitSystem === 'metric' ? 10 : 6}${distUnit}`;
    insights.push({
      iconName: 'warning', title: t('insights.shortTripsHighUsage'),
      description: t('insights.shortTripsDesc', { pct: summary.shortTripsPct, dist, diff: SHORT_TRIP_EXTRA_PCT, unit: distUnit }), severity: 'warning'
    });
  }

  const saturday = dayData.find(({ day }) => day === 'sat')?.avgDist ?? 0;
  const weekday = dayData.filter(({ day }) => day !== 'sat' && day !== 'sun').reduce((sum, { avgDist }) => sum + avgDist, 0) / 5;
  if (saturday > weekday * 2) {
    const format = (km: number) => `${units.dist(km).value}${distUnit}`;
    insights.push({
      iconName: 'patterns', title: t('insights.weekendTripperTitle'),
      description: t('insights.weekendTripperDesc', { satDist: format(saturday), weekdayDist: format(weekday) }), severity: 'success'
    });
  }

  const getSeason = (name: string) => seasonalData.find(({ season }) => season === name)?.consumption ?? 0;
  const [winter, summer] = [getSeason('winter'), getSeason('summer')];
  const winterImpact = summer > 0 ? Math.round((winter / summer - 1) * 100) : 0;
  if (winterImpact > 10) {
    insights.push({
      iconName: 'snowflake', title: t('insights.winterDrop'),
      description: t('insights.winterDropDesc', { pct: winterImpact, winter: units.elecCons(winter).formatted, summer: units.elecCons(summer).formatted }), severity: 'warning'
    });
  }

  const [bestSpeed] = speedEfficiency.flatMap(({ consumption, ...group }) => (group.trips > MIN_TRIPS_PER_SPEED && consumption !== null ? [{ ...group, consumption }] : []))
    .sort((a, b) => a.consumption - b.consumption);
  if (bestSpeed && summary.avgConsumption !== null && bestSpeed.consumption < summary.avgConsumption) {
    const pct = Math.round((1 - bestSpeed.consumption / summary.avgConsumption) * 100);
    insights.push({
      iconName: 'lightbulb', title: t('insights.sweetSpot'),
      description: t('insights.sweetSpotDesc', { speed: getSpeedRangeLabels(unitSystem)[bestSpeed.range], cons: units.elecCons(bestSpeed.consumption).formatted, pct }), severity: 'success'
    });
  }

  if (summary.avgTripsPerCharge > 6) {
    insights.push({ iconName: 'battery', title: t('insights.optimalCharging'), description: t('insights.optimalChargingDesc', { trips: summary.avgTripsPerCharge }), severity: 'success' });
  } else if (summary.totalChargeCycles > 0 && summary.avgTripsPerCharge < 3) {
    insights.push({ iconName: 'plug', title: t('insights.frequentCharging'), description: t('insights.frequentChargingDesc', { trips: summary.avgTripsPerCharge }), severity: 'info' });
  }
  return insights;
}
