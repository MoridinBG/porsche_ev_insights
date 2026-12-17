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
const field = (key, value) => ({ key, status: { isEnabled: true }, value });
it('reads openings, climate, service and the time of the report', () => {
  const status = parseVehicleStatus({ measurements: [
    field('GLOBAL_TIMESTAMP', { timestamp: '2026-12-17T09:29:49Z' }), field('BATTERY_LEVEL', { percent: 80, lastModified: '2026-12-17T09:28:51Z' }),
    field('OPEN_STATE_DOOR_REAR_LEFT', { isOpen: true }), field('OPEN_STATE_LID_REAR', { isOpen: false }), { key: 'OPEN_STATE_TOP', status: { isEnabled: false } },
    field('HVAC_SUMMARY', { status: 'OFF', targetTemperature: 294.15, outdoorTemperature: 280.15, climateZonesEnabled: { frontLeft: false, rearLeft: true } }),
    field('MAIN_SERVICE_TIME', { days: 603 }), field('MAIN_SERVICE_RANGE', { kilometers: 22800 })
  ] });
  expect(status.reportTime).toBe(Date.parse('2026-12-17T09:29:49Z'));
  expect(status.openings.open).toEqual(['doorRearLeft']);
  expect(status.climate).toMatchObject({ status: 'OFF', targetC: 21, outdoorC: 7, seats: ['rearLeft'] });
  expect(status.service).toEqual({ main: { days: 603, kilometers: 22800 }, intermediate: null, oil: null });
});
it('does not claim that everything is closed when the car reports nothing', () => {
  expect(parseVehicleStatus({ measurements: [] })).toMatchObject({ openings: null, alerts: null, climate: null, reportTime: null });
});
it('reads whether direct charging is hidden', () => {
  expect(parseVehicleStatus({ measurements: [field('DIRECT_CHARGING', { status: 'HIDDEN' })] }).directCharging).toBe('HIDDEN');
  expect(parseVehicleStatus({ measurements: [] }).directCharging).toBeNull();
});
