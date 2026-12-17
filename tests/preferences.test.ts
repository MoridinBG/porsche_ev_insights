import { expect, it } from 'vitest';
import { DEFAULT_PREFERENCES, changeUnitSystem, completePreferences } from '../src/features/settings/preferences';
import { createUnits } from '../src/shared/units';

it('fills in missing values and keeps a saved zero', () => {
  expect(completePreferences(null)).toEqual(DEFAULT_PREFERENCES);
  expect(completePreferences({ petrolPrice: 0 }).petrolPrice).toBe(0);
});
it('keeps a saved currency that is not the usual one', () => {
  expect(completePreferences({ unitSystem: 'metric', currency: 'CHF' }).currency).toBe('CHF');
});
it('selects the usual currency and valid formats for a new unit system', () => {
  expect(changeUnitSystem({ ...DEFAULT_PREFERENCES, currency: 'CHF' }, 'imperial_us')).toMatchObject({ currency: 'USD', fuelConsFormat: 'mpg', elecConsFormat: 'MPGe' });
  expect(changeUnitSystem(completePreferences({ unitSystem: 'imperial_us', elecConsFormat: 'kWh/mi' }), 'imperial_uk').elecConsFormat).toBe('kWh/mi');
});
it('replaces a format that does not fit the units', () => {
  expect(completePreferences({ elecConsFormat: 'MPGe' }).elecConsFormat).toBe('kWh/100km');
});
it('shows distances in miles for imperial units', () => {
  expect(createUnits(changeUnitSystem(DEFAULT_PREFERENCES, 'imperial_uk')).dist(100).formatted).toBe('62 mi');
});
