import { expect, it } from 'vitest';
import { getChargingSummary, getClimateSummary, getDoorsSummary, getServiceSummary } from '../src/features/car/carSummary';
import { parseVehicleStatus } from '../src/features/car/vehicleStatus';

const t = (key, vars) => key.replace('myCar.', '') + (vars ? JSON.stringify(Object.values(vars)) : '');
const read = values => parseVehicleStatus({ measurements: Object.entries(values).map(([key, value]) => ({ key, value })) });

it('says that nothing needs attention only without any problem', () => {
  expect(getServiceSummary(read({ BEM_LEVEL: { status: 'NORMAL' }, MAIN_SERVICE_TIME: { days: 603 }, OTA_UPDATE_DETAILS: { updateState: 'NOT_AVAILABLE' } }), t)).toEqual({ text: 'summaryNoIssues', tone: 'quiet' });
  expect(getServiceSummary(read({}), t).tone).toBe('quiet');
});
it.each([
  ['warn', { INSTRUMENT_CLUSTER_ALERTS: { warnings: ['TIRE_PRESSURE_WARNING'] } }, 'Tire pressure warning'],
  ['bad', { INSTRUMENT_CLUSTER_ALERTS: { criticals: ['TIRE_PRESSURE_CRITICAL'], warnings: ['OIL_LEVEL_LOW'] } }, 'Tire pressure critical, Oil level low'],
  ['bad', { BEM_LEVEL: { status: 'CRITICAL', actions: ['TAKE_TRIP'] } }, 'Take trip'],
  ['bad', { BEM_LEVEL: { status: 'CRITICAL' } }, 'energy'],
  ['warn', { MAIN_SERVICE_TIME: { days: 20 } }, 'mainService: summarySoon'],
  ['bad', { MAIN_SERVICE_RANGE: { kilometers: -5 } }, 'mainService: overdue'],
  ['bad', { OTA_UPDATE_DETAILS: { updateState: 'UPDATE_FAILED' } }, 'summaryUpdateFailed'],
  ['warn', { SERVICE_PREDICTIONS: { list: [{ id: '0005', isVisible: true, isActive: true, criticality: 3 }, { id: '0007', isVisible: true, isActive: true, criticality: 1 }] } }, 'partNames.0005'],
  ['bad', { SERVICE_PREDICTIONS: { list: [{ id: '0007', isVisible: true, isActive: true, criticality: 5 }] } }, 'partNames.0007']
])('shows a problem in the closed service section (%s)', (tone, values, text) => {
  expect(getServiceSummary(read(values), t)).toEqual({ text, tone });
});
it('summarises charging, climate and doors', () => {
  expect(getChargingSummary(read({ CHARGING_SUMMARY: { status: 'CHARGING', targetSoC: 85 } }), t)).toEqual({ text: 'chargingStatus · summaryTarget[85]', tone: 'good' });
  expect(getChargingSummary(read({ CHARGING_SUMMARY: { status: 'CHARGING_ERROR' } }), t).tone).toBe('bad');
  expect(getClimateSummary(read({ HVAC_SUMMARY: { status: 'OFF' }, DEPARTURES: { list: [{ isEnabled: true }, { isEnabled: false }] } }), t).text).toBe('summaryClimate["off"] · summaryTimers[1]');
  expect(getDoorsSummary(read({ OPEN_STATE_DOOR_FRONT_LEFT: { isOpen: false }, LOCK_STATE_VEHICLE: { isLocked: true } }), t)).toEqual({ text: 'allClosed · locked', tone: 'quiet' });
  expect(getDoorsSummary(read({ LOCK_STATE_VEHICLE: { isLocked: false } }), t)).toEqual({ text: 'unlocked', tone: 'warn' });
});
