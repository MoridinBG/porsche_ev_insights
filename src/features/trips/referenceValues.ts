import type { CarModel } from '../car/models';
import { precise } from '../../shared/precise';
import { unitConvert } from '../../shared/unitConvert';
import { MI_TO_KM, type UnitSystem } from '../../shared/unitSystems';

/** Grams of CO2 */
export const CO2 = {
  perKwh: 164, // Electricity in Portugal, 2024
  perLiterPetrol: 2310,
  perTreeAndYear: 21000
};

// Taycan 4 Cross Turismo, for a car without a model
const DEFAULT_MODEL = { wltpRange: 416, wltpConsumption: 24.8, epaRange: 258, epaMpge: 80 };

/** The official range and consumption of a model, in km and kWh per 100 km: EPA values with US units, otherwise WLTP. */
export function getOfficialValues(model: CarModel | null, unitSystem: UnitSystem) {
  const { wltpRange, wltpConsumption, epaRange, epaMpge } = model ?? DEFAULT_MODEL;
  return unitSystem === 'imperial_us'
    ? { label: 'EPA', range: precise.mul(epaRange, MI_TO_KM), consumption: unitConvert.mpgeToKwh100km(epaMpge) }
    : { label: 'WLTP', range: wltpRange, consumption: wltpConsumption };
}
