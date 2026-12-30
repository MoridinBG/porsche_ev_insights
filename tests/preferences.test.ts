import { expect, it } from 'vitest';
import { changeUnitSystem, completePreferences } from '../src/features/settings/preferences';
import { calculateCosts } from '../src/features/trips/costs';
import { createUnits } from '../src/shared/units';

const defaults = completePreferences(null);
const petrolCost = (preferences: typeof defaults) => calculateCosts(100, 18, preferences).petrolCost;

it('fills in missing values and keeps a saved zero', () => {
  expect(completePreferences({ currency: 'CHF' })).toMatchObject({ unitSystem: 'metric', currency: 'CHF' });
  expect(completePreferences({ petrolPricePerLiter: 0 }).petrolPricePerLiter).toBe(0);
});
it('keeps the currency when the unit system changes', () => {
  expect(changeUnitSystem({ ...defaults, currency: 'CHF' }, 'imperial_us')).toMatchObject({ currency: 'CHF', fuelConsFormat: 'mpg', elecConsFormat: 'MPGe' });
  expect(changeUnitSystem(completePreferences({ unitSystem: 'imperial_us', elecConsFormat: 'kWh/mi' }), 'imperial_uk').elecConsFormat).toBe('kWh/mi');
});
it('keeps the petrol cost when the fuel format or the unit system changes', () => {
  // 8 L/100 km at 1.80 per litre
  expect(petrolCost(defaults)).toBe(14.4);
  expect(petrolCost(completePreferences({ ...defaults, fuelConsFormat: 'km/L' }))).toBe(14.4);
  expect(petrolCost(changeUnitSystem(defaults, 'imperial_us'))).toBe(14.4);
});
it('converts the petrol values of older versions to litres', () => {
  expect(completePreferences({ petrolConsumption: 12.5, petrolPrice: 1.8, fuelConsFormat: 'km/L' })).toMatchObject({ petrolLitersPer100Km: 8, petrolPricePerLiter: 1.8 });
  // 29.4 US mpg and 6.813738 per US gallon
  const us = completePreferences({ petrolConsumption: 29.4, petrolPrice: 6.813738, unitSystem: 'imperial_us', fuelConsFormat: 'mpg' });
  expect(us.petrolLitersPer100Km).toBeCloseTo(8, 2);
  expect(us.petrolPricePerLiter).toBeCloseTo(1.8, 5);
});
it('keeps a grid value only for a custom country', () => {
  expect(completePreferences({ country: 'DE', customGridCo2: 300 })).toMatchObject({ country: 'DE', customGridCo2: null });
  expect(completePreferences({ country: 'custom', customGridCo2: 300 })).toMatchObject({ country: 'custom', customGridCo2: 300 });
});
it('replaces a format that does not fit the units', () => {
  expect(completePreferences({ elecConsFormat: 'MPGe' }).elecConsFormat).toBe('kWh/100km');
});
it('shows distances in miles for imperial units', () => {
  expect(createUnits(changeUnitSystem(defaults, 'imperial_uk'), 'en').dist(100).formatted).toBe('62 mi');
});
it('formats numbers in the language of the app', () => {
  expect(createUnits(defaults, 'en').energy(1234.5)).toBe('1,234.5 kWh');
  expect(createUnits(defaults, 'de').energy(1234.5)).toBe('1.234,5 kWh');
});
