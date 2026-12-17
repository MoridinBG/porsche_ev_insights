import type { Preferences } from '../settings/preferences';
import { precise } from '../../shared/precise';
import { petrolToL100km } from '../../shared/units';
import { L_TO_US_GAL, MI_TO_KM } from '../../shared/unitSystems';

/** Cost of some driving, compared with the same distance on petrol. Costs per distance are per km, or per mile with imperial units. */
export function calculateCosts(distance: number, energy: number, { electricityPrice, petrolPrice, petrolConsumption, unitSystem, fuelConsFormat }: Preferences) {
  const pricePerLiter = unitSystem === 'imperial_us' ? petrolPrice * L_TO_US_GAL : petrolPrice;
  const electric = energy * electricityPrice;
  const petrol = distance / 100 * petrolToL100km(petrolConsumption, unitSystem, fuelConsFormat) * pricePerLiter;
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
