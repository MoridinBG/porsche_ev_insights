import { parseChargeSessions } from './chargeSessions';
import { parseAlarmEvents, parseDestinations, parseLocationAlarms } from './places';
import { parseServiceParts } from './serviceParts';

/**
 * Battery level (%) at which charging stops, or null when the car does not say.
 * Newer cars send a target and also report mode DIRECT, so DIRECT alone does not mean 100%.
 */
export function getChargeTarget(summary, settings) {
  return summary?.targetSoC
    ?? settings?.targetSoc
    ?? (summary?.mode === 'DIRECT' ? 100 : summary?.chargingProfile?.minSoC)
    ?? null;
}

/** Distance in km. The field name differs between cars. */
export const getKilometers = (value) => value?.kilometers ?? value?.valueInKilometers ?? null;

// Name in the app: [name in TIRE_PRESSURE, end of the separate key]
const TIRES = {
  frontLeft: ['frontLeftTire', 'FRONT_LEFT'], frontRight: ['frontRightTire', 'FRONT_RIGHT'],
  rearLeft: ['rearLeftTire', 'REAR_LEFT'], rearRight: ['rearRightTire', 'REAR_RIGHT']
};

const OPENINGS = {
  DOOR_FRONT_LEFT: 'doorFrontLeft', DOOR_FRONT_RIGHT: 'doorFrontRight', DOOR_REAR_LEFT: 'doorRearLeft', DOOR_REAR_RIGHT: 'doorRearRight',
  WINDOW_FRONT_LEFT: 'windowFrontLeft', WINDOW_FRONT_RIGHT: 'windowFrontRight', WINDOW_REAR_LEFT: 'windowRearLeft', WINDOW_REAR_RIGHT: 'windowRearRight',
  LID_FRONT: 'lidFront', LID_REAR: 'lidRear', SUNROOF: 'sunroof', SUNROOF_REAR: 'sunroofRear', TOP: 'top', SERVICE_FLAP: 'serviceFlap'
};

const toCelsius = kelvin => (Number.isFinite(kelvin) ? Math.round((kelvin - 273.15) * 10) / 10 : null);

/** Time of the newest report from the car, in ms, or null. */
function getReportTime(value) {
  const times = [value('GLOBAL_TIMESTAMP')?.timestamp, value('BATTERY_LEVEL')?.lastModified].map(Date.parse).filter(Number.isFinite);
  return times.length > 0 ? Math.max(...times) : null;
}

/** Pressure of each tire in bar. Returns null when the car reports none. */
function getTirePressure(value) {
  const all = value('TIRE_PRESSURE');
  const tires = Object.entries(TIRES).map(([name, [field, key]]) => [name, (all?.[field] ?? value(`TIRE_PRESSURE_${key}`))?.actualPressureBar]);
  return all || tires.some(([, bar]) => bar != null) ? Object.fromEntries(tires) : null;
}

/** Doors, windows and lids that the car reports. Returns null when it reports none. */
function getOpenings(value) {
  const known = Object.entries(OPENINGS).filter(([key]) => typeof value(`OPEN_STATE_${key}`)?.isOpen === 'boolean');
  if (known.length === 0) return null;
  return { open: known.filter(([key]) => value(`OPEN_STATE_${key}`).isOpen).map(([, name]) => name) };
}

/** 'none', 'installed', 'running', 'failed', 'cancelled', 'available', or null when the car does not say. */
function getUpdateState(state) {
  if (!state || state === 'UNKNOWN') return null;
  if (state === 'NOT_AVAILABLE') return 'none';
  if (state === 'UPDATE_INSTALLED') return 'installed';
  if (state === 'UPDATE_IN_PROGRESS') return 'running';
  if (state.startsWith('UPDATE_FAILED')) return 'failed';
  return ['UPDATE_CANCELLED', 'UPDATE_ABORTED'].includes(state) ? 'cancelled' : 'available';
}

/** Codes of all warnings, by severity. Porsche sends them in three separate readings. Returns null when the car reports none of these. */
function getAlerts(value) {
  const cluster = value('INSTRUMENT_CLUSTER_ALERTS');
  const oil = value('OIL_LEVEL_MIN_WARNING');
  const charging = value('CHARGING_SUMMARY')?.reason?.warning;
  if (!cluster && !oil && !charging) return null;
  return {
    critical: cluster?.criticals || [],
    warning: [...(cluster?.warnings || []), ...(oil?.isEnabled ? ['OIL_LEVEL_MIN_WARNING'] : []), ...(charging ? [charging === 'UNKNOWN' ? 'CHARGING_UNKNOWN' : charging] : [])],
    info: cluster?.infos || []
  };
}

/** Time and distance until one type of service, or null when the car does not report it. */
function getService(value, type) {
  const days = value(`${type}_SERVICE_TIME`)?.days ?? null;
  const kilometers = getKilometers(value(`${type}_SERVICE_RANGE`));
  return days === null && kilometers === null ? null : { days, kilometers };
}

/** Turns the list of measurements from Porsche into the values that the My Car tab shows. */
export function parseVehicleStatus(response) {
  const value = key => response?.measurements?.find(m => m.key === key)?.value;
  const hvac = value('HVAC_SUMMARY');
  const rate = value('CHARGING_RATE');
  const energy = value('BEM_LEVEL');
  return {
    batteryLevel: value('BATTERY_LEVEL'),
    range: { kilometers: getKilometers(value('E_RANGE')) },
    mileage: { kilometers: getKilometers(value('MILEAGE')) },
    lockState: value('LOCK_STATE_VEHICLE'),
    gpsLocation: value('GPS_LOCATION'),
    chargingSummary: value('CHARGING_SUMMARY'),
    chargingSettings: value('CHARGING_SETTINGS'),
    // The names without a unit are older. Some cars send both.
    chargingRate: { powerKw: rate?.chargingPowerkW ?? rate?.chargingPower ?? null, kmPerMinute: rate?.chargingRatekmPerMin ?? rate?.chargingRate ?? null },
    chargeSessions: parseChargeSessions(value('CHARGING_SESSION_HISTORY')),
    directCharging: value('DIRECT_CHARGING')?.status ?? null,
    tirePressure: getTirePressure(value),
    reportTime: getReportTime(value),
    openings: getOpenings(value),
    parkingBrake: value('PARKING_BRAKE')?.isOn ?? null,
    parkingLight: value('PARKING_LIGHT')?.isOn ?? null,
    climate: hvac ? {
      status: hvac.status,
      targetC: toCelsius(hvac.targetTemperature),
      outdoorC: toCelsius(hvac.outdoorTemperature),
      remainingMinutes: hvac.remainingTime ?? null,
      seats: Object.entries(hvac.climateZonesEnabled || {}).filter(([, isOn]) => isOn).map(([seat]) => seat)
    } : null,
    departures: value('DEPARTURES')?.list ?? null,
    destinations: parseDestinations(value('DESTINATIONS')),
    locationAlarms: parseLocationAlarms(value('LOCATION_ALARMS')),
    alarmEvents: parseAlarmEvents(value('LOCATION_ALARMS_HISTORY')),
    service: { main: getService(value, 'MAIN'), intermediate: getService(value, 'INTERMEDIATE'), oil: getService(value, 'OIL') },
    serviceParts: parseServiceParts(value('SERVICE_PREDICTIONS')),
    alerts: getAlerts(value),
    energy: energy?.status ? { status: energy.status, actions: energy.actions || [] } : null,
    softwareUpdate: getUpdateState(value('OTA_UPDATE_DETAILS')?.updateState),
    softwareUpdateWarning: value('OTA_UPDATE_DETAILS')?.warning || null // Text from Porsche
  };
}

/** Commands that the car accepts now, as { KEY: limits }. */
export function parseCommands(response, now = Date.now()) {
  const commands = Object.fromEntries((response?.commands || []).filter(c => c.status?.isEnabled).map(c => [c.key, c.metadata || {}]));
  // Porsche sends a date that moves each day. As a number of days, it stays right while the page is open.
  const days = Math.round((Date.parse(commands.DEPARTURES_EDIT?.maxTriggerDateTimeWithOffset) - now) / 864e5);
  if (days >= 1) commands.DEPARTURES_EDIT = { ...commands.DEPARTURES_EDIT, maxDaysAhead: Math.min(days, 366) };
  return commands;
}

const VIEWS = ['front', 'side', 'rear', 'top'];

/**
 * Picks one picture for each view. Porsche sends a list of { view, url }.
 * The other formats come from older versions of the API.
 */
export function parsePictures(pictures) {
  const result = {};
  const add = (view, url) => { if (view && url) result[`${view}View`] = url; };

  if (Array.isArray(pictures)) {
    for (const pic of pictures) {
      const name = pic.view || pic.perspective || '';
      add(VIEWS.find(view => name.includes(view)), pic.url);
    }
    return result;
  }
  for (const pic of pictures?.gallery || []) {
    if (pic.view === 'exterieur' && VIEWS.includes(pic.angle)) add(pic.angle, pic.url);
  }
  for (const view of VIEWS) {
    add(view, pictures?.[`${view}View`]);
    add(view, pictures?.pictures?.[`${view}View`]);
    add(view, pictures?.exteriorViews?.[view]);
  }
  return result;
}
