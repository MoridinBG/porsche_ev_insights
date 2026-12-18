import type { Preferences } from '../settings/preferences';
import { gridEnergy } from './energy';

/**
 * Cost of some driving, compared with the same distance on petrol. energy is at the battery; the electricity is paid from the grid, losses
 * included.
 */
export function calculateCosts(distance: number, energy: number, { electricityPrice, chargingEfficiency, petrolPricePerLiter, petrolLitersPer100Km }: Preferences) {
  const electric = gridEnergy(energy, chargingEfficiency) * electricityPrice;
  const petrol = distance / 100 * petrolLitersPer100Km * petrolPricePerLiter;
  const perKm = (cost: number) => (distance > 0 ? cost / distance : 0);
  return {
    electricCost: electric,
    petrolCost: petrol,
    savings: petrol - electric,
    costPerKmElectric: perKm(electric),
    costPerKmPetrol: perKm(petrol),
    /** Fraction of the petrol cost */
    savingsRate: petrol > 0 ? 1 - electric / petrol : 0
  };
}

export type Costs = ReturnType<typeof calculateCosts>;
