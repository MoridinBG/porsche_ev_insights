import type { CarModel } from '../car/models';
import { precise } from '../../shared/precise';
import type { UnitSystem } from '../../shared/unitSystems';
import { getOfficialValues } from './referenceValues';
import type { TripTotals } from './statistics';

/** Real range and consumption compared with the official values, or null without a known consumption. */
export function analyzeBattery({ summary, monthlyData }: TripTotals, batteryKwh: number, model: CarModel | null, unitSystem: UnitSystem) {
  const { avgConsumption } = summary;
  const official = getOfficialValues(model, unitSystem);
  if (avgConsumption === null || !official) return null;
  const realWorldRange = precise.div(batteryKwh * 100, avgConsumption);
  const energyPerTrip = precise.div(summary.totalEnergy, summary.energyTrips);
  const consumptions = monthlyData.map(month => month.consumption).filter(consumption => consumption !== null);
  const bestMonth = consumptions.length > 0 ? Math.min(...consumptions) : 0;
  const worstMonth = consumptions.length > 0 ? Math.max(...consumptions) : 0;
  const compare = (value: number, reference: number) => (reference > 0 ? Math.round((value / reference - 1) * 100) : 0);

  return {
    realWorldRange: Math.round(realWorldRange),
    officialLabel: official.label,
    officialRange: official.range,
    officialConsumption: official.consumption,
    rangeEfficiency: Math.round(realWorldRange / official.range * 100),
    energyPerTrip: precise.round(energyPerTrip, 2),
    tripsPerFullCharge: energyPerTrip > 0 ? Math.floor(batteryKwh / energyPerTrip) : 0,
    distancePerCharge: Math.round(precise.div(summary.totalDistance, summary.totalChargeCycles)),
    batteryPerTrip: precise.round(precise.div(energyPerTrip, batteryKwh) * 100, 1),
    consumptionVsOfficial: compare(avgConsumption, official.consumption),
    bestMonth,
    worstMonth,
    seasonalVariation: compare(worstMonth, bestMonth)
  };
}

export type BatteryAnalysis = NonNullable<ReturnType<typeof analyzeBattery>>;
