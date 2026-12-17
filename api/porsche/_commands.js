/**
 * Remote commands that the app can send. The formats come from the pyporscheconnectapi project.
 * Only known formats are here, except where a comment says so. Porsche has more commands, but their content is not documented.
 */
import { createHash } from 'node:crypto';

const SEATS = ['frontLeft', 'frontRight', 'rearLeft', 'rearRight'];
const inRange = (value, min, max) => typeof value === 'number' && value >= min && value <= max;
const withoutOptions = () => ({ spin: null });

// Each entry returns the content of the command, or null when the options are invalid.
// Cars can have narrower limits. The browser applies those, and Porsche checks them again.
const PAYLOADS = {
  LOCK: withoutOptions,
  DIRECT_CHARGING_START: withoutOptions,
  DIRECT_CHARGING_STOP: withoutOptions,
  CHARGING_STOP: withoutOptions, // No source documents this format. Confirmed on a 2025 Macan Electric.
  // No source documents the next two. They follow CHARGING_SETTINGS_EDIT, which also uses the name that the car reports.
  // Battery care is confirmed on a 2025 Macan Electric. The car reports LOCK and UNLOCK for the plug.
  CHARGING_SETTINGS_BATTERYCAREMODE_EDIT: ({ isOn }) => (typeof isOn === 'boolean' ? { batteryCareMode: isOn, spin: null } : null),
  CHARGING_SETTINGS_AUTOPLUG_EDIT: ({ isOn }) => (typeof isOn === 'boolean' ? { automaticPlugState: isOn ? 'UNLOCK' : 'LOCK', spin: null } : null),
  REMOTE_CLIMATIZER_STOP: () => ({}),
  HONK_FLASH: ({ mode }) => (['FLASH', 'HONK_AND_FLASH'].includes(mode) ? { mode, spin: null } : null),
  CHARGING_SETTINGS_EDIT: ({ targetSoc }) => (Number.isInteger(targetSoc) && inRange(targetSoc, 25, 100) ? { targetSoc, spin: null } : null),
  REMOTE_CLIMATIZER_START: ({ targetC, seats = [] }) => (inRange(targetC, 10, 35) && Array.isArray(seats) ? {
    spin: null,
    climateZonesEnabled: Object.fromEntries(SEATS.map(seat => [seat, seats.includes(seat)])),
    targetTemperature: Math.round((targetC + 273.15) * 100) / 100 // Kelvin
  } : null)
};

/** Returns { key, payload } for Porsche, or null when the command or its options are invalid. */
export function buildCommand(key, options = {}) {
  const payload = Object.hasOwn(PAYLOADS, key) ? PAYLOADS[key](options ?? {}) : null;
  return payload && { key, payload };
}

/** Unlocking, and locking on some cars, needs proof of the PIN: a hash of the PIN and a one-time code from Porsche. */
export function buildWithPin(key, pin, challenge) {
  const hash = createHash('sha512').update(Buffer.from(pin + challenge, 'hex')).digest('hex').toUpperCase();
  return { key, payload: { spin: { challenge, hash } } };
}
