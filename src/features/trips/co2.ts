import type { Preferences } from '../settings/preferences';
import { precise } from '../../shared/precise';
import { petrolToL100km } from '../../shared/units';
import { CO2 } from './referenceValues';

/** CO2 of some driving, compared with the same distance on petrol. In kg, except for the values per km, which are in g. */
export function calculateCo2(distance: number, energy: number, { petrolConsumption, unitSystem, fuelConsFormat }: Preferences) {
  const liters = distance / 100 * petrolToL100km(petrolConsumption, unitSystem, fuelConsFormat);
  const electric = energy * CO2.perKwh;
  const petrol = liters * CO2.perLiterPetrol;
  return {
    co2Electric: precise.round(electric / 1000, 1),
    co2Petrol: precise.round(petrol / 1000, 1),
    co2SavedKg: precise.round((petrol - electric) / 1000, 1),
    co2SavedTons: precise.round((petrol - electric) / 1e6, 2),
    treesEquivalent: precise.round((petrol - electric) / CO2.perTreeAndYear, 1),
    co2PerKmElectric: precise.round(precise.div(electric, distance), 1),
    co2PerKmPetrol: precise.round(precise.div(petrol, distance), 1),
    reductionPct: petrol > 0 ? Math.round((1 - electric / petrol) * 100) : 0,
    litersAvoided: precise.round(liters, 1)
  };
}
