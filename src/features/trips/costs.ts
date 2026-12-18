import type { Preferences } from '../settings/preferences';
import { precise } from '../../shared/precise';
import { MI_TO_KM } from '../../shared/unitSystems';
import { gridEnergy } from './energy';

/**
 * Cost of some driving, compared with the same distance on petrol. energy is at the battery; the electricity is paid from the grid, losses
 * included. Costs per distance are per km, or per mile with imperial units.
 */
export function calculateCosts(distance: number, energy: number, { electricityPrice, chargingEfficiency, petrolPricePerLiter, petrolLitersPer100Km, unitSystem }: Preferences) {
  const electric = gridEnergy(energy, chargingEfficiency) * electricityPrice;
  const petrol = distance / 100 * petrolLitersPer100Km * petrolPricePerLiter;
  const perDistance = (cost: number) => precise.round(precise.div(cost, distance) * (unitSystem === 'metric' ? 1 : MI_TO_KM), 3);
  return {
    electricCost: precise.round(electric, 2),
    petrolCost: precise.round(petrol, 2),
    savings: precise.round(petrol - electric, 2),
    costPerDistElectric: perDistance(electric),
    costPerDistPetrol: perDistance(petrol),
    savingsRate: petrol > 0 ? Math.round((1 - electric / petrol) * 100) : 0
  };
}

export type Costs = ReturnType<typeof calculateCosts>;
