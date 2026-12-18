import type { CarModel } from '../car/models';
import { precise } from '../../shared/precise';
import { unitConvert } from '../../shared/unitConvert';
import { MI_TO_KM, type UnitSystem } from '../../shared/unitSystems';

/** Grams of CO2e */
export const CO2 = {
  /**
   * Well to wheel: production, supply and combustion of fossil petrol. JEC Well-to-Wheels report v5 (2020): COG1 well to tank
   * 17.0 g/MJ, combustion 73.4 g/MJ, 43.2 MJ/kg, 743 kg/m³.
   */
  perLiterPetrol: 2900,
  perTreeAndYear: 21000
};

export const PETROL_SOURCE = 'JEC WTW v5';

/** The official range and consumption of a model, in km and kWh per 100 km: EPA values with US units, otherwise WLTP. */
export function getOfficialValues(model: CarModel | null, unitSystem: UnitSystem) {
  if (!model) return null;
  const { wltpRange, wltpConsumption, epaRange, epaMpge } = model;
  return unitSystem === 'imperial_us'
    ? { label: 'EPA', range: precise.mul(epaRange, MI_TO_KM), consumption: unitConvert.mpgeToKwh100km(epaMpge) }
    : { label: 'WLTP', range: wltpRange, consumption: wltpConsumption };
}
