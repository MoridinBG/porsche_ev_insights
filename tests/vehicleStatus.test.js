import { expect, it } from 'vitest';
import { getChargeTarget, getKilometers, parsePictures, parseVehicleStatus } from '../src/utils/vehicleStatus';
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
it('finds one picture for each view', () => {
  expect(parsePictures([{ view: 'ext-low-front-left', url: 'f' }, { view: 'side', url: 's' }, { view: 'interior', url: 'i' }, { view: 'rear' }])).toEqual({ frontView: 'f', sideView: 's' });
  expect(parsePictures({ exteriorViews: { top: 't' } })).toEqual({ topView: 't' });
  expect(parsePictures(null)).toEqual({});
});
it('reads the status, also when values are missing', () => {
  const status = parseVehicleStatus({ measurements: [{ key: 'E_RANGE', value: { kilometers: 314 } }, { key: 'TIRE_PRESSURE', value: { frontLeftTire: { actualPressureBar: 2.6 } } }] });
  expect(status.range.kilometers).toBe(314);
  expect(status.tirePressure).toMatchObject({ frontLeft: 2.6, rearRight: undefined });
  expect(parseVehicleStatus(null).tirePressure).toBeNull();
});
