import { precise } from '../../shared/precise';

/** Trip length groups in the selected units. */
export function convertTripTypes(data, tripTypeLabels, units) {
  if (!data?.tripTypes) return [];
  return data.tripTypes.map(t => ({
    ...t,
    type: tripTypeLabels[t.type] || t.type,
    consumption: units.elecCons(t.consumption).value
  }));
}

/** Speed groups in the selected units. */
export function convertSpeedEfficiency(data, speedRangeLabels, units) {
  if (!data?.speedEfficiency) return [];
  return data.speedEfficiency.map(s => ({
    ...s,
    range: speedRangeLabels[s.range] || s.range,
    consumption: units.elecCons(s.consumption).value
  }));
}

/** Weekday totals in the selected units. */
export function convertDayData(data, units, t) {
  if (!data?.dayData) return [];
  return data.dayData.map(d => ({
    ...d,
    dayKey: d.day, // Keep original key for weekend detection
    day: t(`days.${d.day?.toLowerCase?.() || d.day}`),
    distance: units.dist(d.distance).value,
    avgDist: units.dist(d.avgDist).value,
    consumption: units.elecCons(d.consumption).value
  }));
}

/** Totals per day, week or month in the selected units. */
export function getTimeViewData(data, timeView, units, t) {
  if (!data) return [];

  const transformData = (items) => items.map(item => ({
    ...item,
    distance: units.dist(item.distance).value,
    avgConsumption: units.elecCons(item.avgConsumption || item.consumption).value,
    avgDist: item.avgDist ? units.dist(item.avgDist).value : undefined
  }));

  if (timeView === 'day') return transformData(data.dailyData || []);
  if (timeView === 'week') return transformData(data.weeklyData || []);
  return (data.monthlyData || []).map(m => ({
    period: m.month,
    label: t(`months.${m.month?.toLowerCase?.() || m.month}`),
    trips: m.trips,
    distance: units.dist(m.distance).value,
    avgConsumption: units.elecCons(m.consumption).value,
    energy: precise.div(precise.mul(m.distance, m.consumption), 100)
  }));
}
