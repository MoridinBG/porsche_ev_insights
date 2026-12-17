export type UnitSystem = 'metric' | 'imperial_uk' | 'imperial_us';

export const UNIT_SYSTEMS: Record<UnitSystem, { distance: string; speed: string; volume: string }> = {
  metric: {
    distance: 'km',
    speed: 'km/h',
    volume: 'L'
  },
  imperial_uk: {
    distance: 'mi',
    speed: 'mph',
    volume: 'gal'
  },
  imperial_us: {
    distance: 'mi',
    speed: 'mph',
    volume: 'gal'
  }
};

// The first format is the default of the unit system
export const FUEL_FORMATS: Record<UnitSystem, string[]> = {
  metric: ['L/100km', 'km/L'],
  imperial_uk: ['mpg'],
  imperial_us: ['mpg']
};

export const ELECTRIC_FORMATS: Record<UnitSystem, string[]> = {
  metric: ['kWh/100km', 'km/kWh'],
  imperial_uk: ['mi/kWh', 'kWh/mi', 'kWh/100mi'],
  imperial_us: ['MPGe', 'mi/kWh', 'kWh/mi', 'kWh/100mi']
};

export const CURRENCIES: Record<string, { symbol: string; label: string; position: 'before' | 'after' }> = {
  EUR: { symbol: '€', label: 'Euro (€)', position: 'before' },
  USD: { symbol: '$', label: 'US Dollar ($)', position: 'before' },
  GBP: { symbol: '£', label: 'British Pound (£)', position: 'before' },
  CHF: { symbol: 'CHF', label: 'Swiss Franc (CHF)', position: 'after' },
  CAD: { symbol: 'CA$', label: 'Canadian Dollar (CA$)', position: 'before' },
  AUD: { symbol: 'A$', label: 'Australian Dollar (A$)', position: 'before' },
  NZD: { symbol: 'NZ$', label: 'New Zealand Dollar (NZ$)', position: 'before' },
  JPY: { symbol: '¥', label: 'Japanese Yen (¥)', position: 'before' },
  CNY: { symbol: '¥', label: 'Chinese Yuan (¥)', position: 'before' },
  KRW: { symbol: '₩', label: 'South Korean Won (₩)', position: 'before' },
  INR: { symbol: '₹', label: 'Indian Rupee (₹)', position: 'before' },
  SGD: { symbol: 'S$', label: 'Singapore Dollar (S$)', position: 'before' },
  BRL: { symbol: 'R$', label: 'Brazilian Real (R$)', position: 'before' },
  MXN: { symbol: 'MX$', label: 'Mexican Peso (MX$)', position: 'before' },
  SEK: { symbol: 'kr', label: 'Swedish Krona (kr)', position: 'after' },
  NOK: { symbol: 'kr', label: 'Norwegian Krone (kr)', position: 'after' },
  DKK: { symbol: 'kr', label: 'Danish Krone (kr)', position: 'after' },
  PLN: { symbol: 'zł', label: 'Polish Złoty (zł)', position: 'after' }
};

// Conversion constants
export const KM_TO_MI = 0.621371;
export const MI_TO_KM = 1.60934;
export const L_TO_UK_GAL = 0.219969;
export const L_TO_US_GAL = 0.264172;
export const UK_GAL_TO_L = 4.54609;
export const US_GAL_TO_L = 3.78541;
