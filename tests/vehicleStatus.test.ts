import { expect, it } from 'vitest';
import { getChargeTarget, parseCommands, parsePictures, parseVehicleStatus } from '../src/features/car/vehicleStatus';
import { readStatus } from './support/fixtures';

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
  const read = (value: object) => readStatus({ E_RANGE: value }).range.kilometers;
  expect([read({ kilometers: 314 }), read({ valueInKilometers: 200 })]).toEqual([314, 200]);
});
it('finds one picture for each view', () => {
  expect(parsePictures([{ view: 'ext-low-front-left', url: 'f' }, { view: 'side', url: 's' }, { view: 'interior', url: 'i' }, { view: 'rear' }])).toEqual({ frontView: 'f', sideView: 's' });
  expect(parsePictures({ exteriorViews: { top: 't' } })).toEqual({ topView: 't' });
  expect(parsePictures(null)).toEqual({});
});
it('reads the status, also when values are missing', () => {
  const status = readStatus({ E_RANGE: { kilometers: 314 }, TIRE_PRESSURE: { frontLeftTire: { actualPressureBar: 2.6 } } });
  expect(status.range.kilometers).toBe(314);
  expect(status.tirePressure).toMatchObject({ frontLeft: 2.6, rearRight: undefined });
  expect(parseVehicleStatus(null).tirePressure).toBeNull();
});
it('reads openings, climate, service and the time of the report', () => {
  const status = readStatus({
    GLOBAL_TIMESTAMP: { timestamp: '2026-12-17T09:29:49Z' }, BATTERY_LEVEL: { percent: 80, lastModified: '2026-12-17T09:28:51Z' },
    OPEN_STATE_DOOR_REAR_LEFT: { isOpen: true }, OPEN_STATE_LID_REAR: { isOpen: false }, OPEN_STATE_TOP: undefined,
    HVAC_SUMMARY: { status: 'OFF', targetTemperature: 294.15, outdoorTemperature: 280.15, climateZonesEnabled: { frontLeft: false, rearLeft: true } },
    MAIN_SERVICE_TIME: { days: 603 }, MAIN_SERVICE_RANGE: { kilometers: 22800 }
  });
  expect(status.reportTime).toBe(Date.parse('2026-12-17T09:29:49Z'));
  expect(status.openings?.open).toEqual(['doorRearLeft']);
  expect(status.climate).toMatchObject({ status: 'OFF', targetC: 21, outdoorC: 7, seats: ['rearLeft'] });
  expect(status.service).toEqual({ main: { days: 603, kilometers: 22800 }, intermediate: null, oil: null });
});
it('does not claim that everything is closed when the car reports nothing', () => {
  expect(readStatus({})).toMatchObject({ openings: null, alerts: null, climate: null, reportTime: null });
});
it('reads whether direct charging is hidden', () => {
  expect(readStatus({ DIRECT_CHARGING: { status: 'HIDDEN' } }).directCharging).toBe('HIDDEN');
  expect(readStatus({}).directCharging).toBeNull();
});
it('reads one value for each tire, and both names of the charging values', () => {
  const each = readStatus({ TIRE_PRESSURE_FRONT_LEFT: { actualPressureBar: 2.6, differenceBar: 0 }, CHARGING_RATE: { chargingPowerkW: 11, chargingPower: 10, chargingRatekmPerMin: 0.9 } });
  expect(each.tirePressure).toEqual({ frontLeft: 2.6, frontRight: undefined, rearLeft: undefined, rearRight: undefined });
  expect(each.chargingRate).toEqual({ powerKw: 11, kmPerMinute: 0.9 });
  expect(readStatus({ CHARGING_RATE: { chargingPower: 10, chargingRate: 0.8 } }).chargingRate).toEqual({ powerKw: 10, kmPerMinute: 0.8 });
});
it.each([['NOT_AVAILABLE', 'none'], ['UPDATE_INSTALLED', 'installed'], ['UPDATE_FAILED_RED', 'failed'], ['UPDATE_IN_PROGRESS', 'running'], ['UPDATE_ABORTED', 'cancelled'], ['AVAILABLE_VEHICLE_IN_USE', 'available'], ['UNKNOWN', null]])('shows the software update %s as %s', (updateState, shown) => {
  expect(readStatus({ OTA_UPDATE_DETAILS: { updateState } }).softwareUpdate).toBe(shown);
});
it('turns the last date for a departure into days', () => {
  const parse = (date: string | null) => parseCommands({ commands: [{ key: 'DEPARTURES_EDIT', status: { isEnabled: true }, metadata: { maxTriggerDateTimeWithOffset: date } }] }, Date.parse('2026-12-17T15:09:54Z'));
  expect(parse('2026-12-24T17:10:00+02:00').DEPARTURES_EDIT?.maxDaysAhead).toBe(7);
  expect(parse(null).DEPARTURES_EDIT?.maxDaysAhead).toBeUndefined();
});
it('collects the warnings from all readings', () => {
  const charging = (warning: string | null) => ({ CHARGING_SUMMARY: { status: 'CHARGING', reason: { warning } } });
  const cluster = { INSTRUMENT_CLUSTER_ALERTS: { infos: [], warnings: ['TIRE_PRESSURE_WARNING'], criticals: [] } };
  expect(readStatus({ ...cluster, OIL_LEVEL_MIN_WARNING: { isEnabled: true }, ...charging('UNKNOWN') }).alerts?.warning).toEqual(['TIRE_PRESSURE_WARNING', 'OIL_LEVEL_MIN_WARNING', 'CHARGING_UNKNOWN']);
  expect(readStatus({ OIL_LEVEL_MIN_WARNING: { isEnabled: false } }).alerts?.warning).toEqual([]);
  expect(readStatus(charging(null)).alerts).toBeNull();
  expect(readStatus({ OTA_UPDATE_DETAILS: { updateState: 'UPDATE_AVAILABLE', warning: 'Park the car' } }).softwareUpdateWarning).toBe('Park the car');
});
