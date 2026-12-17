import { ELECTRIC_FORMATS, FUEL_FORMATS, UNIT_SYSTEMS, type UnitSystem } from '../../shared/unitSystems';
import type { UnitPreferences } from '../../shared/units';

export interface Preferences extends UnitPreferences {
  /** Per kWh */
  electricityPrice: number;
  /** Per gallon with US units, otherwise per liter */
  petrolPrice: number;
  /** In fuelConsFormat */
  petrolConsumption: number;
}

export const DEFAULT_PREFERENCES: Preferences = {
  electricityPrice: 0.25,
  petrolPrice: 1.80,
  petrolConsumption: 8.0,
  unitSystem: 'metric',
  currency: 'EUR',
  fuelConsFormat: 'L/100km',
  elecConsFormat: 'kWh/100km',
  pressureUnit: 'bar'
};

const USUAL_CURRENCY: Record<UnitSystem, string> = { metric: 'EUR', imperial_uk: 'GBP', imperial_us: 'USD' };

/** Fills in missing values, and replaces formats that do not fit the unit system. Leaves out everything else that was saved. */
export function completePreferences(saved: Partial<Preferences> | null): Preferences {
  const entries = Object.entries(DEFAULT_PREFERENCES).map(([key, value]) => [key, saved?.[key as keyof Preferences] ?? value]);
  const preferences: Preferences = Object.fromEntries(entries);
  if (!UNIT_SYSTEMS[preferences.unitSystem]) preferences.unitSystem = 'metric';
  const { unitSystem, fuelConsFormat, elecConsFormat } = preferences;
  if (!FUEL_FORMATS[unitSystem].includes(fuelConsFormat)) preferences.fuelConsFormat = FUEL_FORMATS[unitSystem][0];
  if (!ELECTRIC_FORMATS[unitSystem].includes(elecConsFormat)) preferences.elecConsFormat = ELECTRIC_FORMATS[unitSystem][0];
  return preferences;
}

/** A new unit system also selects its usual currency. */
export const changeUnitSystem = (preferences: Preferences, unitSystem: UnitSystem) =>
  completePreferences({ ...preferences, unitSystem, currency: USUAL_CURRENCY[unitSystem] });
