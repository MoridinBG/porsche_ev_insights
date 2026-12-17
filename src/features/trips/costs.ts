import { L_TO_US_GAL, MI_TO_KM } from '../../shared/unitSystems';
import { precise } from '../../shared/precise';
import { petrolToL100km } from '../../shared/units';

/** Electricity cost compared with the cost of the same distance on petrol. */
export function calculateCosts(data, { electricityPrice, petrolPrice, petrolConsumption, unitSystem, fuelConsFormat }) {
  if (!data) return null;
  const isImperial = unitSystem.startsWith('imperial');

  const petrolConsL100km = petrolToL100km(petrolConsumption, unitSystem, fuelConsFormat);

  // Convert petrol price to $/L for internal calculations
  // UK uses price per litre, US uses price per gallon
  let petrolPricePerL;
  if (unitSystem === 'imperial_us') {
    // US price is per gallon, convert to per liter
    petrolPricePerL = precise.mul(petrolPrice, L_TO_US_GAL);
  } else {
    petrolPricePerL = petrolPrice; // Metric and UK are already per liter
  }

  const electricCostRaw = precise.mul(data.summary.totalEnergy, electricityPrice);
  const petrolCostRaw = precise.mul(precise.mul(precise.div(data.summary.totalDistance, 100), petrolConsL100km), petrolPricePerL);
  const savingsRaw = precise.sub(petrolCostRaw, electricCostRaw);
  const costPerKmElectric = precise.mul(precise.div(data.summary.avgConsumption, 100), electricityPrice);
  const costPerKmPetrol = precise.mul(precise.div(petrolConsL100km, 100), petrolPricePerL);
  const costPerDistElectric = isImperial ? precise.mul(costPerKmElectric, MI_TO_KM) : costPerKmElectric;
  const costPerDistPetrol = isImperial ? precise.mul(costPerKmPetrol, MI_TO_KM) : costPerKmPetrol;
  return {
    electricCost: precise.round(electricCostRaw, 2),
    petrolCost: precise.round(petrolCostRaw, 2),
    savings: precise.round(savingsRaw, 2),
    costPerDistElectric: precise.round(costPerDistElectric, 3),
    costPerDistPetrol: precise.round(costPerDistPetrol, 3),
    savingsRate: petrolCostRaw > 0 ? Math.round((1 - electricCostRaw / petrolCostRaw) * 100) : 0
  };
}
