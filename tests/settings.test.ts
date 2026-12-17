import { expect, it } from 'vitest';
import { DEFAULT_SETTINGS, changeUnitSystem, completeSettings } from '../src/features/settings/useSettings';

it('fills in missing settings', () => {
  expect(completeSettings(null)).toEqual(DEFAULT_SETTINGS);
  expect(completeSettings({ petrolPrice: 0 }).petrolPrice).toBe(0);
});
it('keeps a saved currency that is not the usual one', () => {
  expect(completeSettings({ unitSystem: 'metric', currency: 'CHF' }).currency).toBe('CHF');
});
it('selects the usual currency and valid formats for a new unit system', () => {
  expect(changeUnitSystem({ ...DEFAULT_SETTINGS, currency: 'CHF' }, 'imperial_us')).toMatchObject({ currency: 'USD', fuelConsFormat: 'mpg', elecConsFormat: 'MPGe' });
  expect(changeUnitSystem(completeSettings({ unitSystem: 'imperial_us', elecConsFormat: 'kWh/mi' }), 'imperial_uk').elecConsFormat).toBe('kWh/mi');
});
it('replaces values that do not fit', () => {
  expect(completeSettings({ unitSystem: 'unknown', elecConsFormat: 'MPGe' })).toMatchObject({ unitSystem: 'metric', elecConsFormat: 'kWh/100km' });
});
