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

/** Turns the list of measurements from Porsche into the values that the My Car tab shows. */
export function parseVehicleStatus(response) {
  const value = key => response?.measurements?.find(m => m.key === key)?.value;
  const tires = value('TIRE_PRESSURE');
  return {
    batteryLevel: value('BATTERY_LEVEL'),
    range: { kilometers: getKilometers(value('E_RANGE')) },
    mileage: { kilometers: getKilometers(value('MILEAGE')) },
    lockState: value('LOCK_STATE_VEHICLE'),
    gpsLocation: value('GPS_LOCATION'),
    chargingSummary: value('CHARGING_SUMMARY'),
    chargingSettings: value('CHARGING_SETTINGS'),
    chargingRate: value('CHARGING_RATE'),
    tirePressure: tires
      ? Object.fromEntries(Object.entries(TIRES).map(([name, key]) => [name, tires[key]?.actualPressureBar]))
      : null
  };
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
