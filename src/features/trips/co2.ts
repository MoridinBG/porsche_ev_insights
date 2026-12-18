import type { Preferences } from '../settings/preferences';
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
  const perKm = (grams: number) => (distance > 0 ? grams / distance : 0);
  return {
    co2Electric: electric / 1000,
    co2Petrol: petrol / 1000,
    co2SavedKg: (petrol - electric) / 1000,
    treesEquivalent: (petrol - electric) / CO2.perTreeAndYear,
    co2PerKmElectric: perKm(electric),
    co2PerKmPetrol: perKm(petrol),
    /** Fraction of the petrol CO2 */
    reduction: petrol > 0 ? 1 - electric / petrol : 0,
    litersAvoided: liters
  };
}
