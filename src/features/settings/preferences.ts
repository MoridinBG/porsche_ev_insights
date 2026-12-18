import { ELECTRIC_FORMATS, FUEL_FORMATS, UNIT_SYSTEMS, type UnitSystem } from '../../shared/unitSystems';
import { petrolConsumption, petrolPrice, type UnitPreferences } from '../../shared/units';
import { GRID_INTENSITY } from '../trips/gridIntensity';

/** Prices are in the selected currency. Petrol values are stored in litres, whatever the display format. */
export interface Preferences extends UnitPreferences {
  /** Per kWh */
  electricityPrice: number;
  petrolPricePerLiter: number;
  petrolLitersPer100Km: number;
  /** A key of the grid intensity table, or 'custom'. It also selects the hemisphere of the seasons. */
  country: string;
  /** g CO2 per kWh. Only for the country 'custom', otherwise null */
  customGridCo2: number | null;
  /** Percent of the energy from the grid that reaches the battery */
  chargingEfficiency: number;
  offPeakEnabled: boolean;
  /** Local time, "HH:MM" */
  offPeakStart: string;
  offPeakEnd: string;
  /** Per kWh */
  offPeakPrice: number;
}

const DEFAULT_PREFERENCES: Preferences = {
  electricityPrice: 0.25,
  petrolPricePerLiter: 1.80,
  petrolLitersPer100Km: 8.0,
  unitSystem: 'metric',
  currency: 'EUR',
  fuelConsFormat: 'L/100km',
  elecConsFormat: 'kWh/100km',
  pressureUnit: 'bar',
  country: 'EU',
  customGridCo2: null,
  chargingEfficiency: 90,
  offPeakEnabled: false,
  offPeakStart: '23:00',
  offPeakEnd: '07:00',
  offPeakPrice: 0.15
};

/** Petrol values as versions before 3.0.0 saved them: the price per US gallon with US units, the consumption in the display format. */
interface OldPetrolValues {
  petrolPrice?: number;
  petrolConsumption?: number;
  unitSystem?: UnitSystem;
  fuelConsFormat?: string;
}

/** Converts the petrol values of older saved preferences and backups to litres. */
export function readOldPetrolValues({ petrolPrice: price, petrolConsumption: consumption, unitSystem = 'metric', fuelConsFormat = 'L/100km' }: OldPetrolValues) {
  return {
    ...(price !== undefined && { petrolPricePerLiter: petrolPrice.toLiter(price, unitSystem) }),
    ...(consumption !== undefined && { petrolLitersPer100Km: petrolConsumption.toLiters(consumption, unitSystem, fuelConsFormat) })
  };
}

const PERCENT_LIMITS = [50, 100];

/** Fills in missing values, and replaces formats that do not fit the unit system. Leaves out everything else that was saved. */
export function completePreferences(saved: (Partial<Preferences> & OldPetrolValues) | null): Preferences {
  const known = saved && { ...readOldPetrolValues(saved), ...saved };
  const entries = Object.entries(DEFAULT_PREFERENCES).map(([key, value]) => [key, known?.[key as keyof Preferences] ?? value]);
  const preferences: Preferences = Object.fromEntries(entries);
  if (!UNIT_SYSTEMS[preferences.unitSystem]) preferences.unitSystem = 'metric';
  const { unitSystem, fuelConsFormat, elecConsFormat } = preferences;
  if (!FUEL_FORMATS[unitSystem].includes(fuelConsFormat)) preferences.fuelConsFormat = FUEL_FORMATS[unitSystem][0];
  if (!ELECTRIC_FORMATS[unitSystem].includes(elecConsFormat)) preferences.elecConsFormat = ELECTRIC_FORMATS[unitSystem][0];
  if (preferences.country !== 'custom') preferences.customGridCo2 = null;
  if (preferences.country === 'custom' ? preferences.customGridCo2 === null : !GRID_INTENSITY[preferences.country]) preferences.country = 'EU';
  const [min, max] = PERCENT_LIMITS;
  preferences.chargingEfficiency = Math.min(Math.max(preferences.chargingEfficiency, min), max);
  return preferences;
}

export const changeUnitSystem = (preferences: Preferences, unitSystem: UnitSystem) => completePreferences({ ...preferences, unitSystem });
