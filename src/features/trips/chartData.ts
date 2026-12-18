import type { Translate } from '../../shared/i18n';
import type { UnitSystem } from '../../shared/unitSystems';
import { getSpeedRangeLabels, getTripTypeLabels, type Units } from '../../shared/units';
import type { Group, TripTotals } from './statistics';

export type TimeView = 'day' | 'week' | 'month';

/** The totals of the charts in the selected units, with translated labels. */
export function getChartData(totals: TripTotals, unitSystem: UnitSystem, units: Units, t: Translate) {
  // A null consumption stays null, so that the charts show a gap
  const convert = <T extends Group>(group: T) =>
    ({ ...group, distance: units.dist(group.distance).value, consumption: group.consumption === null ? null : units.elecCons(group.consumption).value });
  const tripTypeLabels = getTripTypeLabels(unitSystem, t);
  const speedRangeLabels = getSpeedRangeLabels(unitSystem);
  const months = totals.monthlyData.map(month => ({ ...convert(month), label: t(`months.${month.month}`) }));
  const timeViews = { day: totals.dailyData.map(convert), week: totals.weeklyData.map(convert), month: months };
  return {
    timeViews,
    tripTypes: totals.tripTypes.map(group => ({ ...convert(group), type: tripTypeLabels[group.type] })),
    speedRanges: totals.speedEfficiency.map(group => ({ ...convert(group), range: speedRangeLabels[group.range] })),
    weekdays: totals.dayData.map(group => ({ ...convert(group), dayKey: group.day, day: t(`days.${group.day}`), avgDist: units.dist(group.avgDist).value })),
    seasons: totals.seasonalData.map(group => ({ ...convert(group), season: t(`seasons.${group.season}`) }))
  };
}

/** Adds a running total, for charts over time. */
export function accumulate<T>(items: T[], getValue: (item: T) => number) {
  let total = 0;
  return items.map(item => ({ ...item, cumulative: Math.round(total += getValue(item)) }));
}
