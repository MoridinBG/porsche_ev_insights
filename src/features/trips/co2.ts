import type { Preferences } from '../settings/preferences';
import { precise } from '../../shared/precise';
import { gridEnergy } from './energy';
import { getGridIntensity } from './gridIntensity';
import { CO2 } from './referenceValues';

/**
 * CO2 of some driving, compared with the same distance on petrol, both well to wheel. energy is at the battery; the electric side counts
 * the electricity from the grid, losses included. In kg, except for the values per km, which are in g.
 */
export function calculateCo2(distance: number, energy: number, preferences: Preferences) {
  const liters = distance / 100 * preferences.petrolLitersPer100Km;
  const electric = gridEnergy(energy, preferences.chargingEfficiency) * getGridIntensity(preferences);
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
