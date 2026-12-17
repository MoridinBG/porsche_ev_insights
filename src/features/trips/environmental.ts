import { TAYCAN_SPECS } from './referenceValues';
import { precise } from '../../shared/precise';
import { petrolToL100km } from '../../shared/units';

/** CO2 compared with the same distance on petrol. */
export function calculateEnvironmental(data, { petrolConsumption, unitSystem, fuelConsFormat }) {
  if (!data) return null;

  const petrolConsL100km = petrolToL100km(petrolConsumption, unitSystem, fuelConsFormat);

  const co2Electric = precise.mul(data.summary.totalEnergy, TAYCAN_SPECS.co2PerKwhPortugal);
  const litersUsed = precise.mul(precise.div(data.summary.totalDistance, 100), petrolConsL100km);
  const co2Petrol = precise.mul(litersUsed, TAYCAN_SPECS.co2PerLiterPetrol);
  const co2Saved = precise.sub(co2Petrol, co2Electric);
  const co2SavedKg = precise.div(co2Saved, 1000);
  const co2SavedTons = precise.div(co2SavedKg, 1000);
  const treesEquivalent = precise.div(co2Saved, TAYCAN_SPECS.treeCo2PerYear);
  const co2PerKmElectric = data.summary.totalDistance > 0 ? precise.div(co2Electric, data.summary.totalDistance) : 0;
  const co2PerKmPetrol = data.summary.totalDistance > 0 ? precise.div(co2Petrol, data.summary.totalDistance) : 0;
  const reductionPct = co2Petrol > 0 ? Math.round((1 - co2Electric / co2Petrol) * 100) : 0;

  return {
    co2Electric: precise.round(precise.div(co2Electric, 1000), 1),
    co2Petrol: precise.round(precise.div(co2Petrol, 1000), 1),
    co2SavedKg: precise.round(co2SavedKg, 1),
    co2SavedTons: precise.round(co2SavedTons, 2),
    treesEquivalent: precise.round(treesEquivalent, 1),
    co2PerKmElectric: precise.round(co2PerKmElectric, 1),
    co2PerKmPetrol: precise.round(co2PerKmPetrol, 1),
    reductionPct,
    litersAvoided: precise.round(litersUsed, 1)
  };
}
