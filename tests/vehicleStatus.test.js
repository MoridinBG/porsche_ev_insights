import { expect, it } from 'vitest';
import { getChargeTarget, getKilometers } from '../src/utils/vehicleStatus';
import { COMMANDS, STATUS_FIELDS, toQuery } from '../api/porsche/_fields';

it('uses the target of a Macan Electric that charges in direct mode', () => {
  expect(getChargeTarget({ mode: 'DIRECT', targetSoC: 80 }, { targetSoc: 80 })).toBe(80);
  expect(getChargeTarget({ mode: 'DIRECT' }, { targetSoc: 85 })).toBe(85);
});
it('keeps the behavior for cars that use charging profiles', () => {
  expect(getChargeTarget({ mode: 'DIRECT', chargingProfile: { minSoC: 25 } })).toBe(100);
  expect(getChargeTarget({ mode: 'PROFILE', chargingProfile: { minSoC: 25 } })).toBe(25);
  expect(getChargeTarget(undefined)).toBe(null);
});
it('reads both distance field names', () => {
  expect(getKilometers({ kilometers: 314 })).toBe(314);
  expect(getKilometers({ valueInKilometers: 200 })).toBe(200);
  expect(getKilometers(undefined)).toBe(null);
});
it('asks for each field once', () => {
  expect(new Set(STATUS_FIELDS).size).toBe(STATUS_FIELDS.length);
  expect(toQuery(['BATTERY_LEVEL'], COMMANDS.slice(0, 1))).toBe('mf=BATTERY_LEVEL&cf=LOCK');
});
