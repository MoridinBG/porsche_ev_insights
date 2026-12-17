import { beforeEach, expect, it, vi } from 'vitest';
import { buildCommand, buildWithPin } from '../api/porsche/_commands';
import handler from '../api/porsche/command';
import { runCommand } from '../src/hooks/useCarCommand';

const VIN = 'AAAAAAAAAAAAAAAA2';
const session = Buffer.from(JSON.stringify({ accessToken: 'T', expiresAt: Date.now() + 9e6 })).toString('base64');
const pause = async () => {};
let sent;

/** Simulates Porsche. answers maps a command key or a command ID to [status, body]. */
function porsche(answers) {
  sent = [];
  vi.stubGlobal('fetch', async (url, { method, body }) => {
    const content = body && JSON.parse(body);
    sent.push({ method, url, content });
    const [status, json] = answers[content?.key ?? url.split('/').pop()];
    return { ok: status < 400, status, json: async () => json };
  });
}
async function call(method, body, query = {}) {
  const out = { status: 200 };
  const res = { setHeader() {}, status(code) { out.status = code; return res; }, json(data) { out.body = data; return res; }, end() {} };
  await handler({ method, headers: { 'x-session-id': session }, query: { vin: VIN, ...query }, body }, res);
  return out;
}
beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => {}));

it('builds the documented formats', () => {
  expect(buildCommand('REMOTE_CLIMATIZER_START', { targetC: 21, seats: ['frontLeft'] })).toEqual({
    key: 'REMOTE_CLIMATIZER_START',
    payload: { spin: null, targetTemperature: 294.15, climateZonesEnabled: { frontLeft: true, frontRight: false, rearLeft: false, rearRight: false } }
  });
  expect(buildCommand('CHARGING_SETTINGS_EDIT', { targetSoc: 80 }).payload).toEqual({ targetSoc: 80, spin: null });
  expect(buildCommand('CHARGING_SETTINGS_BATTERYCAREMODE_EDIT', { isOn: false }).payload).toEqual({ batteryCareMode: false, spin: null });
  expect(buildCommand('CHARGING_STOP')).toEqual({ key: 'CHARGING_STOP', payload: { spin: null } });
  expect(buildCommand('CHARGING_SETTINGS_AUTOPLUG_EDIT', { isOn: true }).payload).toEqual({ automaticPlugState: 'UNLOCK', spin: null });
  expect(buildCommand('CHARGING_SETTINGS_AUTOPLUG_EDIT', { isOn: false }).payload).toEqual({ automaticPlugState: 'LOCK', spin: null });
});
it('refuses unknown commands and invalid options', () => {
  for (const [key, options] of [['B_CALL_TRIGGER'], ['constructor'], ['UNLOCK'], ['CHARGING_SETTINGS_BATTERYCAREMODE_EDIT', {}], ['CHARGING_SETTINGS_AUTOPLUG_EDIT', { isOn: 'UNLOCK' }], ['HONK_FLASH', { mode: 'HONK' }], ['CHARGING_SETTINGS_EDIT', { targetSoc: 120 }], ['CHARGING_SETTINGS_EDIT', { targetSoc: '80' }], ['REMOTE_CLIMATIZER_START', { targetC: 60 }], ['REMOTE_CLIMATIZER_START', null]]) {
    expect(buildCommand(key, options)).toBeNull();
  }
});
it('hashes the bytes of the PIN and the one-time code', async () => {
  const { createHash } = await import('node:crypto');
  const expected = createHash('sha512').update(new Uint8Array([0x12, 0x34, 0xab, 0xcd])).digest('hex').toUpperCase();
  expect(buildWithPin('UNLOCK', '1234', 'abcd').payload.spin).toEqual({ challenge: 'abcd', hash: expected });
});
it('unlocks without sending the PIN to Porsche', async () => {
  porsche({ SPIN_CHALLENGE: [200, { data: { challenge: 'abcd' } }], UNLOCK: [200, { status: { id: 'c1', result: 'ACCEPTED' } }] });
  expect(await call('POST', { key: 'UNLOCK', pin: '1234' })).toEqual({ status: 200, body: { id: 'c1', result: 'ACCEPTED', cause: null } });
  expect(sent.map(s => s.content.key)).toEqual(['SPIN_CHALLENGE', 'UNLOCK']);
  expect(JSON.stringify(sent)).not.toContain('1234');
});
it('does not answer 401 for a wrong PIN, so that it is not sent twice', async () => {
  porsche({ SPIN_CHALLENGE: [200, { data: { challenge: 'abcd' } }], UNLOCK: [401, {}] });
  expect(await call('POST', { key: 'UNLOCK', pin: '9999' })).toEqual({ status: 422, body: { error: 'PIN_REJECTED' } });
});
it('locks with the PIN only when the browser sends one', async () => {
  const done = [200, { status: { id: 'c1', result: 'ACCEPTED' } }];
  porsche({ SPIN_CHALLENGE: [200, { data: { challenge: 'abcd' } }], LOCK: done });
  await call('POST', { key: 'LOCK' });
  await call('POST', { key: 'LOCK', pin: '1234' });
  expect(sent.map(s => s.content.key)).toEqual(['LOCK', 'SPIN_CHALLENGE', 'LOCK']);
  expect(sent.map(s => s.content.payload.spin?.challenge)).toEqual([undefined, undefined, 'abcd']);
  expect((await call('POST', { key: 'LOCK', pin: '' })).status).toBe(400);
});
it('passes on the cause of a failure, but no other text', async () => {
  porsche({ c1: [200, { status: { id: 'c1', result: 'ERROR', cause: 'PRIVACY_ACTIVATED' } }], c2: [200, { status: { result: 'ERROR', cause: 'Car of a person' } }] });
  expect((await call('GET', undefined, { id: 'c1' })).body.cause).toBe('PRIVACY_ACTIVATED');
  expect((await call('GET', undefined, { id: 'c2' })).body.cause).toBeNull();
});
it('sends nothing to Porsche for an invalid request', async () => {
  porsche({});
  expect((await call('POST', { key: 'UNLOCK', pin: '12' })).status).toBe(400);
  expect((await call('POST', { key: 'B_CALL_TRIGGER' })).status).toBe(400);
  expect((await call('POST', undefined)).status).toBe(400);
  expect((await call('GET', undefined, { id: '../../x' })).status).toBe(400);
  expect((await call('POST', { key: 'LOCK' }, { vin: 'X' })).status).toBe(400);
  expect(sent).toEqual([]);
});

const browser = (...answers) => {
  const requests = [];
  const store = { porsche_connect_session: 'S', porsche_connect_expiry: String(Date.now() + 36e5) };
  vi.stubGlobal('localStorage', { getItem: k => store[k] ?? null, setItem() {}, removeItem() {} });
  vi.stubGlobal('fetch', async (url, { method }) => {
    requests.push(method);
    const answer = answers.length > 1 ? answers.shift() : answers[0];
    if (answer instanceof Error) throw answer;
    return { ok: answer[0] < 400, status: answer[0], json: async () => answer[1] };
  });
  return requests;
};
it('waits until the car has performed the command', async () => {
  const requests = browser([200, { id: 'c', result: 'ACCEPTED' }], [500, {}], [200, { result: 'IN_PROGRESS' }], [200, { result: 'PERFORMED' }]);
  expect(await runCommand(VIN, { key: 'LOCK' }, pause)).toEqual({ state: 'done' });
  expect(requests).toEqual(['POST', 'GET', 'GET', 'GET']);
});
it.each([
  ['failed', [[200, { id: 'c', result: 'ACCEPTED' }], [200, { result: 'ERROR', cause: 'NOT_CONNECTED' }]], 'NOT_CONNECTED'],
  ['failed', [[400, { error: 'Invalid command' }]]],
  ['not_allowed', [[403, { error: 'Porsche request failed' }]]],
  ['rejected', [[422, { error: 'PIN_REJECTED' }]]],
  ['unknown', [new TypeError('offline')]],
  ['unknown', [[500, { error: 'Command failed' }]]],
  ['unknown', [[200, { id: 'c', result: 'ACCEPTED' }]]]
])('reports %s and sends the command once', async (state, answers, cause) => {
  const requests = browser(...answers);
  expect(await runCommand(VIN, { key: 'LOCK' }, pause)).toEqual({ state, cause });
  expect(requests.filter(m => m === 'POST')).toHaveLength(1);
});
