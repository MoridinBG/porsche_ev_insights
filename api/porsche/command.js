/**
 * POST /api/porsche/command?vin=...: sends a remote command. Body: { key, options } or { key: 'UNLOCK', pin }.
 * Answers { id, result }. GET with &id=... returns the progress of that command.
 * The PIN is used for one hash. It is not saved, logged or sent to Porsche.
 */
import { buildCommand, buildUnlock } from './_commands.js';
import { porscheApiRequest, withVehicle } from './_utils.js';

const progress = data => ({ data: { id: data?.status?.id ?? null, result: data?.status?.result ?? 'UNKNOWN' } });
const invalid = error => ({ error, status: 400 });

async function unlock(session, path, pin) {
  if (!/^\d{4}$/.test(pin || '')) return invalid('PIN must have 4 digits');
  const answer = await porscheApiRequest(session, path, { key: 'SPIN_CHALLENGE', payload: { spin: null } });
  if (answer.error) return answer;
  const challenge = answer.data?.challenge ?? answer.data?.data?.challenge;
  if (!/^([0-9a-f]{2})+$/i.test(challenge || '')) return { error: 'Porsche sent no unlock code', status: 502 };

  const result = await porscheApiRequest(session, path, buildUnlock(pin, challenge));
  // Never 401 here: the browser would repeat the request, and a wrong PIN would count twice
  if (result.error) return result.status < 500 ? { error: 'UNLOCK_REJECTED', status: 422 } : result;
  return progress(result.data);
}

export default withVehicle(['GET', 'POST'], 'Command failed', async (session, vin, req) => {
  const path = `/connect/v1/vehicles/${vin}/commands`;

  if (req.method === 'GET') {
    const { id } = req.query;
    if (!/^[\w-]{1,100}$/.test(id || '')) return invalid('Valid command ID required');
    const result = await porscheApiRequest(session, `${path}/${id}`);
    return result.error ? result : progress(result.data);
  }

  const { key, options, pin } = req.body ?? {};
  if (key === 'UNLOCK') return unlock(session, path, pin);
  const command = buildCommand(key, options);
  if (!command) return invalid('Invalid command');
  const result = await porscheApiRequest(session, path, command);
  return result.error ? result : progress(result.data);
});
