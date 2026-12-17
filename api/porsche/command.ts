/**
 * POST /api/porsche/command?vin=...: sends a remote command. Body: { key, options } or { key: 'LOCK' or 'UNLOCK', pin }.
 * Answers { id, result, cause }, and center for a breakdown call. GET with &id=... returns the progress of that command.
 * The PIN is used for one hash. It is not saved, logged or sent to Porsche.
 */
import { buildBreakdownCall, readServiceCenter } from './_breakdown.ts';
import { buildCommand, buildWithPin } from './_commands.ts';
import { changeDepartures } from './_departures.ts';
import { toQuery } from './_fields.ts';
import { buildDestinationCommand, changeLocationAlarms, type LocationAlarm, type SavedDestinations } from './_places.ts';
import type { Command, CommandProgress } from './_types.ts';
import { porscheApiRequest, withVehicle, type Result, type Session } from './_utils.ts';

/** The answer of Porsche to a command, and to a question about its progress. */
interface CommandAnswer {
  status?: { id?: string; result?: string; cause?: string };
  data?: { centerPhoneNumber?: string; centerName?: string };
}

interface CarAnswer {
  measurements?: { key: string; value?: unknown }[];
  commands?: { key: string; metadata?: object | null }[];
}

function progress(data: CommandAnswer | null): Result<CommandProgress> {
  const { result, cause } = data?.status ?? {};
  const code = cause && /^[\w.-]{1,80}$/.test(cause) ? cause : null;
  if (result === 'ERROR') console.error('Porsche command failed', code ?? 'without a cause');
  return { data: { id: data?.status?.id ?? null, result: result ?? 'UNKNOWN', cause: code, center: readServiceCenter(data) } };
}
const invalid = (error: string) => ({ error, status: 400 });

async function sendWithPin(session: Session, path: string, key: 'LOCK' | 'UNLOCK', pin = ''): Promise<Result<CommandProgress>> {
  if (!/^\d{4}$/.test(pin)) return invalid('PIN must have 4 digits');
  const answer = await porscheApiRequest<{ challenge?: string; data?: { challenge?: string } }>(session, path, { key: 'SPIN_CHALLENGE', payload: { spin: null } });
  if ('error' in answer) return answer;
  const challenge = answer.data?.challenge ?? answer.data?.data?.challenge ?? '';
  if (!/^([0-9a-f]{2})+$/i.test(challenge)) return { error: 'Porsche sent no code for the PIN', status: 502 };

  const result = await porscheApiRequest<CommandAnswer>(session, path, buildWithPin(key, pin, challenge));
  // Never 401 here: the browser would repeat the request, and a wrong PIN would count twice
  if ('error' in result) return result.status < 500 ? { error: 'PIN_REJECTED', status: 422 } : result;
  return progress(result.data);
}

// Changes that start from what the car has now. Each entry builds the command, or returns null when the change is not possible.
// Without the complete current list it returns 'incomplete', because the command would then delete the other entries.
const EDITS = {
  DEPARTURES_EDIT: {
    field: 'DEPARTURES',
    build: (value: { list?: Record<string, unknown>[] } | undefined, change?: object, limits?: { maxDeparturesCount?: number | null }) =>
      (Array.isArray(value?.list) ? withList('DEPARTURES_EDIT', changeDepartures(value.list, change, limits?.maxDeparturesCount ?? undefined)) : 'incomplete')
  },
  LOCATION_ALARMS_EDIT: {
    field: 'LOCATION_ALARMS',
    build: (value: { list?: LocationAlarm[] } | undefined, change?: object, limits?: object) =>
      (Array.isArray(value?.list) ? withList('LOCATION_ALARMS_EDIT', changeLocationAlarms(value.list, change, limits)) : 'incomplete')
  },
  DESTINATIONS_EDIT: {
    field: 'DESTINATIONS',
    build: (value: SavedDestinations | undefined, change?: object) =>
      (Array.isArray(value?.destinationEntries) && value.snapshotId ? buildDestinationCommand(value, change) : 'incomplete')
  }
};
const withList = (key: string, list: object[] | null) => list && { key, payload: { list } };
const isEdit = (key = ''): key is keyof typeof EDITS => Object.hasOwn(EDITS, key);

async function edit(session: Session, vehiclePath: string, key: keyof typeof EDITS, change?: object): Promise<Result<CommandProgress>> {
  const { field } = EDITS[key];
  const build = EDITS[key].build as (value: unknown, change?: object, limits?: object) => object | null | 'incomplete';
  const answer = await porscheApiRequest<CarAnswer>(session, `${vehiclePath}?${toQuery([field], [key])}`);
  if ('error' in answer) return answer;
  const value = answer.data?.measurements?.find(m => m.key === field)?.value;
  const command = build(value, change, answer.data?.commands?.find(c => c.key === key)?.metadata ?? undefined);
  if (command === 'incomplete') return { error: 'Porsche did not send the current list', status: 422 };
  if (!command) return invalid('This change is not possible');

  const result = await porscheApiRequest<CommandAnswer>(session, `${vehiclePath}/commands`, command);
  return 'error' in result ? result : progress(result.data);
}

export default withVehicle(['GET', 'POST'], 'Command failed', async (session, vin, req) => {
  const vehiclePath = `/connect/v1/vehicles/${vin}`;
  const path = `${vehiclePath}/commands`;

  if (req.method === 'GET') {
    const { id } = req.query;
    if (!id || !/^[\w-]{1,100}$/.test(id)) return invalid('Valid command ID required');
    const result = await porscheApiRequest<CommandAnswer>(session, `${path}/${id}`);
    return 'error' in result ? result : progress(result.data);
  }

  const { key, options, pin } = (req.body ?? {}) as { key?: Command['key']; options?: object; pin?: string };
  if (key === 'UNLOCK' || (key === 'LOCK' && pin !== undefined)) return sendWithPin(session, path, key, pin);
  if (isEdit(key)) return edit(session, vehiclePath, key, options);
  const command = key === 'B_CALL_TRIGGER' ? buildBreakdownCall(options) : buildCommand(key ?? '', options);
  if (!command) return invalid('Invalid command');
  const result = await porscheApiRequest<CommandAnswer>(session, path, command);
  return 'error' in result ? result : progress(result.data);
});
