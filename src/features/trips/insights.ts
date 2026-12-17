import { UNIT_SYSTEMS } from '../../shared/unitSystems';
import { unitConvert } from '../../shared/unitConvert';

/** Short texts about driving habits. */
export function getDrivingInsights(data, { unitSystem, units, speedRangeLabels, t }) {
  if (!data) return null;

  const insights = [];
  const isImperial = unitSystem.startsWith('imperial');
  const distUnit = UNIT_SYSTEMS[unitSystem].distance;

  const morningTrips = data.hourData.filter(h => ['07', '08'].includes(h.hour)).reduce((s, h) => s + h.trips, 0);
  const eveningTrips = data.hourData.filter(h => ['17', '18', '19'].includes(h.hour)).reduce((s, h) => s + h.trips, 0);
  const commuteTrips = morningTrips + eveningTrips;
  const commutePct = data.summary.totalTrips > 0 ? Math.round((commuteTrips / data.summary.totalTrips) * 100) : 0;

  if (commutePct > 30) {
    insights.push({
      type: 'commute',
      iconName: 'car',
      title: t('insights.dailyCommuter'),
      description: t('insights.dailyCommuterDesc', { pct: commutePct }),
      severity: 'info'
    });
  }

  const shortTripThreshold = isImperial ? 6 : 10;
  if (data.summary.shortTripsPct > 40) {
    insights.push({
      type: 'efficiency',
      iconName: 'warning',
      title: t('insights.shortTripsHighUsage'),
      description: t('insights.shortTripsDesc', {
        pct: data.summary.shortTripsPct,
        dist: `${shortTripThreshold}${distUnit}`,
        diff: Math.round((30.4 / 23.7 - 1) * 100),
        unit: distUnit
      }),
      severity: 'warning'
    });
  }

  const saturdayData = data.dayData.find(d => d.day === 'sat');
  const weekdayAvgDist = data.dayData.filter(d => !['sat', 'sun'].includes(d.day)).reduce((s, d) => s + d.avgDist, 0) / 5;
  if (saturdayData && saturdayData.avgDist > weekdayAvgDist * 2) {
    const satDist = isImperial ? Math.round(unitConvert.kmToMi(saturdayData.avgDist)) : saturdayData.avgDist;
    const weekdayDist = isImperial ? Math.round(unitConvert.kmToMi(weekdayAvgDist)) : Math.round(weekdayAvgDist);
    insights.push({
      type: 'pattern',
      iconName: 'patterns',
      title: t('insights.weekendTripperTitle'),
      description: t('insights.weekendTripperDesc', {
        satDist: `${satDist}${distUnit}`,
        weekdayDist: `${weekdayDist}${distUnit}`
      }),
      severity: 'success'
    });
  }

  const winterData = data.monthlyData.filter(m => ['dec', 'jan', 'feb'].includes(m.month));
  const summerData = data.monthlyData.filter(m => ['jun', 'jul', 'aug'].includes(m.month));
  if (winterData.length > 0 && summerData.length > 0) {
    const winterAvg = winterData.reduce((s, m) => s + m.consumption, 0) / winterData.length;
    const summerAvg = summerData.reduce((s, m) => s + m.consumption, 0) / summerData.length;
    const winterImpact = Math.round(((winterAvg / summerAvg) - 1) * 100);
    if (winterImpact > 10) {
      const winterConsFormatted = units.elecCons(winterAvg).formatted;
      const summerConsFormatted = units.elecCons(summerAvg).formatted;
      insights.push({
        type: 'seasonal',
        iconName: 'snowflake',
        title: t('insights.winterDrop'),
        description: t('insights.winterDropDesc', {
          pct: winterImpact,
          winter: winterConsFormatted,
          summer: summerConsFormatted
        }),
        severity: 'warning'
      });
    }
  }

  const optimalSpeed = data.speedEfficiency.reduce((best, curr) =>
    curr.consumption < best.consumption && curr.trips > 5 ? curr : best
  , data.speedEfficiency[0]);
  const speedRangeConverted = speedRangeLabels[optimalSpeed.range] || optimalSpeed.range;
  const optimalConsFormatted = units.elecCons(optimalSpeed.consumption).formatted;
  const efficiencyGain = Math.round((1 - optimalSpeed.consumption / data.summary.avgConsumption) * 100);

  insights.push({
    type: 'tip',
    iconName: 'lightbulb',
    title: t('insights.sweetSpot'),
    description: t('insights.sweetSpotDesc', {
      speed: speedRangeConverted,
      cons: optimalConsFormatted,
      pct: efficiencyGain
    }),
    severity: 'success'
  });

  if (data.summary.avgTripsPerCharge > 6) {
    insights.push({
      type: 'charging',
      iconName: 'battery',
      title: t('insights.optimalCharging'),
      description: t('insights.optimalChargingDesc', { trips: data.summary.avgTripsPerCharge }),
      severity: 'success'
    });
  } else if (data.summary.avgTripsPerCharge < 3) {
    insights.push({
      type: 'charging',
      iconName: 'plug',
      title: t('insights.frequentCharging'),
      description: t('insights.frequentChargingDesc', { trips: data.summary.avgTripsPerCharge }),
      severity: 'info'
    });
  }

  return {
    insights,
    commutePct,
    morningTrips,
    eveningTrips
  };
}
