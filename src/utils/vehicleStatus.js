import { parseChargeSessions } from './chargeSessions';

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

const TIRES = { frontLeft: 'frontLeftTire', frontRight: 'frontRightTire', rearLeft: 'rearLeftTire', rearRight: 'rearRightTire' };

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

/** Doors, windows and lids that the car reports. Returns null when it reports none. */
function getOpenings(value) {
  const known = Object.entries(OPENINGS).filter(([key]) => typeof value(`OPEN_STATE_${key}`)?.isOpen === 'boolean');
  if (known.length === 0) return null;
  return { open: known.filter(([key]) => value(`OPEN_STATE_${key}`).isOpen).map(([, name]) => name) };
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
  const tires = value('TIRE_PRESSURE');
  const hvac = value('HVAC_SUMMARY');
  const alerts = value('INSTRUMENT_CLUSTER_ALERTS');
  return {
    batteryLevel: value('BATTERY_LEVEL'),
    range: { kilometers: getKilometers(value('E_RANGE')) },
    mileage: { kilometers: getKilometers(value('MILEAGE')) },
    lockState: value('LOCK_STATE_VEHICLE'),
    gpsLocation: value('GPS_LOCATION'),
    chargingSummary: value('CHARGING_SUMMARY'),
    chargingSettings: value('CHARGING_SETTINGS'),
    chargingRate: value('CHARGING_RATE'),
    chargeSessions: parseChargeSessions(value('CHARGING_SESSION_HISTORY')),
    directCharging: value('DIRECT_CHARGING')?.status ?? null,
    tirePressure: tires
      ? Object.fromEntries(Object.entries(TIRES).map(([name, key]) => [name, tires[key]?.actualPressureBar]))
      : null,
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
    service: { main: getService(value, 'MAIN'), intermediate: getService(value, 'INTERMEDIATE'), oil: getService(value, 'OIL') },
    alerts: alerts ? { critical: alerts.criticals || [], warning: alerts.warnings || [], info: alerts.infos || [] } : null,
    softwareUpdate: value('OTA_UPDATE_DETAILS')?.updateState ?? null
  };
}

/** Commands that the car accepts now, as { KEY: limits }. */
export function parseCommands(response) {
  return Object.fromEntries((response?.commands || []).filter(c => c.status?.isEnabled).map(c => [c.key, c.metadata || {}]));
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
