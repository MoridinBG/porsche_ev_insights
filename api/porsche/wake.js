/**
 * POST /api/porsche/wake?vin=...: asks the car to send its current state.
 * This wakes a sleeping car, which uses some battery. Use it only when the user asks for it.
 * The answer can still hold the old values, because the car needs some time.
 */
import { STATUS_FIELDS, toQuery } from './_fields.js';
import { vehicleHandler } from './_utils.js';

export default vehicleHandler(
  'Failed to wake the car',
  () => `?${toQuery(STATUS_FIELDS)}&wakeUpJob=${globalThis.crypto.randomUUID()}`,
  'POST'
);
