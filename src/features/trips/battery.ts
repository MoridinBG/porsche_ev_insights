import type { CarModel } from '../car/models';
import type { UnitSystem } from '../../shared/unitSystems';
import { getOfficialValues } from './referenceValues';
import type { Group, TripTotals } from './statistics';

const MIN_KM = 100;
const MIN_MONTH_TRIPS = 3;
const MIN_SEASON_TRIPS = 5;

type Measured = Group & { consumption: number };
const isMeasured = (minTrips: number) => <T extends Group>(group: T): group is T & Measured =>
  group.consumption !== null && group.energyTrips >= minTrips && group.energyDistance >= MIN_KM;

/** Range and consumption against the official values. Range needs the battery size, the official values need the model. */
export function analyzeBattery({ summary, monthlyData, seasonalData }: TripTotals, batteryKwh: number | null, model: CarModel | null, unitSystem: UnitSystem) {
  const official = getOfficialValues(model, unitSystem);
  /** km */
  const getRange = (consumption: number | null) => (batteryKwh && consumption && consumption > 0 ? batteryKwh * 100 / consumption : null);
  const { avgConsumption } = summary;
  const realWorldRange = getRange(avgConsumption);
  const energyPerTrip = summary.energyTrips > 0 ? summary.totalEnergy / summary.energyTrips : null;

  const months = monthlyData.filter(isMeasured(MIN_MONTH_TRIPS)).toSorted((a, b) => a.consumption - b.consumption);
  const seasons = seasonalData.filter(isMeasured(MIN_SEASON_TRIPS)).map(({ season, color, consumption }) => ({ season, color, consumption, range: getRange(consumption) }));
  const getSeasonRange = (name: string) => seasons.find(({ season }) => season === name)?.range ?? null;
  const [summerRange, winterRange] = [getSeasonRange('summer'), getSeasonRange('winter')];

  return {
    realWorldRange,
    official,
    /** Fraction of the official range */
    rangeVsOfficial: realWorldRange !== null && official ? realWorldRange / official.range : null,
    /** Relative difference to the official consumption */
    consumptionVsOfficial: avgConsumption !== null && official ? avgConsumption / official.consumption - 1 : null,
    /** kWh */
    energyPerTrip,
    /** Fraction of the usable battery */
    batteryPerTrip: energyPerTrip !== null && batteryKwh ? energyPerTrip / batteryKwh : null,
    bestMonth: months.at(0) ?? null,
    worstMonth: months.length > 1 ? months.at(-1) ?? null : null,
    /** Seasons with enough measured driving */
    seasons,
    seasonalRange: summerRange !== null && winterRange !== null
      ? { summerRange, winterRange, winterReduction: (summerRange - winterRange) / summerRange }
      : null
  };
}

export type BatteryAnalysis = ReturnType<typeof analyzeBattery>;
