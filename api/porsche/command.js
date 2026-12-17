/**
 * POST /api/porsche/command?vin=...: sends a remote command. Body: { key, options } or { key: 'LOCK' or 'UNLOCK', pin }.
 * Answers { id, result, cause }, and center for a breakdown call. GET with &id=... returns the progress of that command.
 * The PIN is used for one hash. It is not saved, logged or sent to Porsche.
 */
import { buildBreakdownCall, readServiceCenter } from './_breakdown.js';
import { buildCommand, buildWithPin } from './_commands.js';
import { changeDepartures } from './_departures.js';
import { toQuery } from './_fields.js';
import { buildDestinationCommand, changeLocationAlarms } from './_places.js';
import { porscheApiRequest, withVehicle } from './_utils.js';

function progress(data) {
  const { result, cause } = data?.status ?? {};
  const code = /^[\w.-]{1,80}$/.test(cause ?? '') ? cause : null;
  if (result === 'ERROR') console.error('Porsche command failed', code ?? 'without a cause');
  return { data: { id: data?.status?.id ?? null, result: result ?? 'UNKNOWN', cause: code, center: readServiceCenter(data) } };
}
const invalid = error => ({ error, status: 400 });

async function sendWithPin(session, path, key, pin) {
  if (!/^\d{4}$/.test(pin || '')) return invalid('PIN must have 4 digits');
  const answer = await porscheApiRequest(session, path, { key: 'SPIN_CHALLENGE', payload: { spin: null } });
  if (answer.error) return answer;
  const challenge = answer.data?.challenge ?? answer.data?.data?.challenge;
  if (!/^([0-9a-f]{2})+$/i.test(challenge || '')) return { error: 'Porsche sent no code for the PIN', status: 502 };

  const result = await porscheApiRequest(session, path, buildWithPin(key, pin, challenge));
  // Never 401 here: the browser would repeat the request, and a wrong PIN would count twice
  if (result.error) return result.status < 500 ? { error: 'PIN_REJECTED', status: 422 } : result;
  return progress(result.data);
}

// Changes that start from what the car has now. Each entry returns the command, or null when the change is not possible.
const EDITS = {
  DEPARTURES_EDIT: {
    field: 'DEPARTURES', isComplete: value => Array.isArray(value?.list),
    build: (value, change, limits) => withList('DEPARTURES_EDIT', changeDepartures(value.list, change, limits?.maxDeparturesCount ?? undefined))
  },
  LOCATION_ALARMS_EDIT: {
    field: 'LOCATION_ALARMS', isComplete: value => Array.isArray(value?.list),
    build: (value, change, limits) => withList('LOCATION_ALARMS_EDIT', changeLocationAlarms(value.list, change, limits))
  },
  DESTINATIONS_EDIT: {
    field: 'DESTINATIONS', isComplete: value => Array.isArray(value?.destinationEntries) && !!value.snapshotId,
    build: (value, change) => buildDestinationCommand(value, change)
  }
};
const withList = (key, list) => list && { key, payload: { list } };

async function edit(session, vehiclePath, key, change) {
  const { field, isComplete, build } = EDITS[key];
  const answer = await porscheApiRequest(session, `${vehiclePath}?${toQuery([field], [key])}`);
  if (answer.error) return answer;
  const value = answer.data?.measurements?.find(m => m.key === field)?.value;
  // Without the current list, the command would delete the other entries
  if (!isComplete(value)) return { error: 'Porsche did not send the current list', status: 422 };
  const limits = answer.data.commands?.find(c => c.key === key)?.metadata ?? undefined;
  const command = build(value, change, limits);
  if (!command) return invalid('This change is not possible');
  const result = await porscheApiRequest(session, `${vehiclePath}/commands`, command);
  return result.error ? result : progress(result.data);
}

export default withVehicle(['GET', 'POST'], 'Command failed', async (session, vin, req) => {
  const vehiclePath = `/connect/v1/vehicles/${vin}`;
  const path = `${vehiclePath}/commands`;

  if (req.method === 'GET') {
    const { id } = req.query;
    if (!/^[\w-]{1,100}$/.test(id || '')) return invalid('Valid command ID required');
    const result = await porscheApiRequest(session, `${path}/${id}`);
    return result.error ? result : progress(result.data);
  }

  const { key, options, pin } = req.body ?? {};
  if (key === 'UNLOCK' || (key === 'LOCK' && pin !== undefined)) return sendWithPin(session, path, key, pin);
  if (Object.hasOwn(EDITS, key ?? '')) return edit(session, vehiclePath, key, options);
  const command = key === 'B_CALL_TRIGGER' ? buildBreakdownCall(options) : buildCommand(key, options);
  if (!command) return invalid('Invalid command');
  const result = await porscheApiRequest(session, path, command);
  return result.error ? result : progress(result.data);
});
