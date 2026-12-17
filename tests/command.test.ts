import { createHash } from 'node:crypto';
import { beforeEach, expect, it, vi } from 'vitest';
import { createMacan, VIN } from './support/fixtures';
import { callApi, simulatePorsche } from './support/porsche';

const send = (body: unknown, query = { vin: VIN }) => callApi('command', { method: 'POST', query, body });
const check = (id: string) => callApi('command', { query: { vin: VIN, id } });

beforeEach(() => { vi.spyOn(console, 'error').mockImplementation(() => {}); });

it.each([
  ['REMOTE_CLIMATIZER_START', { targetC: 21, seats: ['frontLeft'] }, { spin: null, targetTemperature: 294.15, climateZonesEnabled: { frontLeft: true, frontRight: false, rearLeft: false, rearRight: false } }],
  ['REMOTE_CLIMATIZER_STOP', undefined, {}],
  ['CHARGING_SETTINGS_EDIT', { targetSoc: 80 }, { targetSoc: 80, spin: null }],
  ['CHARGING_SETTINGS_BATTERYCAREMODE_EDIT', { isOn: false }, { batteryCareMode: false, spin: null }],
  ['CHARGING_STOP', undefined, { spin: null }],
  ['CHARGING_SETTINGS_AUTOPLUG_EDIT', { isOn: true }, { automaticPlugState: 'UNLOCK', spin: null }],
  ['CHARGING_SETTINGS_AUTOPLUG_EDIT', { isOn: false }, { automaticPlugState: 'LOCK', spin: null }],
  ['HONK_FLASH', { mode: 'FLASH' }, { mode: 'FLASH', spin: null }]
])('sends %s in the documented format', async (key, options, payload) => {
  const porsche = simulatePorsche([createMacan()]);
  expect(await send({ key, options })).toEqual({ status: 200, body: { id: 'c1', result: 'PERFORMED', cause: null } });
  expect(porsche.commands).toEqual([{ key, payload }]);
});

it.each([
  [{ key: 'constructor' }], [{ key: 'SPIN_CHALLENGE' }], [undefined],
  [{ key: 'CHARGING_SETTINGS_BATTERYCAREMODE_EDIT' }], [{ key: 'CHARGING_SETTINGS_AUTOPLUG_EDIT', options: { isOn: 'UNLOCK' } }],
  [{ key: 'HONK_FLASH', options: { mode: 'HONK' } }],
  [{ key: 'CHARGING_SETTINGS_EDIT', options: { targetSoc: 120 } }], [{ key: 'CHARGING_SETTINGS_EDIT', options: { targetSoc: '80' } }],
  [{ key: 'REMOTE_CLIMATIZER_START', options: { targetC: 60 } }], [{ key: 'REMOTE_CLIMATIZER_START', options: null }],
  [{ key: 'UNLOCK' }], [{ key: 'UNLOCK', pin: '12' }], [{ key: 'LOCK', pin: '' }]
])('sends nothing to Porsche for the invalid command %j', async body => {
  const porsche = simulatePorsche([createMacan()]);
  expect((await send(body)).status).toBe(400);
  expect(porsche.requests).toEqual([]);
});

it('sends nothing to Porsche for an invalid car or command ID', async () => {
  const porsche = simulatePorsche([createMacan()]);
  expect((await send({ key: 'LOCK' }, { vin: 'X' })).status).toBe(400);
  expect((await check('../../x')).status).toBe(400);
  expect(porsche.requests).toEqual([]);
});

it('unlocks with a proof of the PIN, without sending the PIN to Porsche', async () => {
  const porsche = simulatePorsche([createMacan()]);
  expect((await send({ key: 'UNLOCK', pin: '1234' })).body.result).toBe('PERFORMED');
  const hash = createHash('sha512').update(new Uint8Array([0x12, 0x34, 0xab, 0xcd])).digest('hex').toUpperCase();
  expect(porsche.commands).toEqual([
    { key: 'SPIN_CHALLENGE', payload: { spin: null } },
    { key: 'UNLOCK', payload: { spin: { challenge: 'abcd', hash } } }
  ]);
  expect(JSON.stringify(porsche.requests)).not.toContain('1234');
});

it('does not answer 401 for a wrong PIN, so that it is not sent twice', async () => {
  simulatePorsche([createMacan()], ({ body }) => (body?.key === 'UNLOCK' ? [401, {}] : undefined));
  expect(await send({ key: 'UNLOCK', pin: '9999' })).toEqual({ status: 422, body: { error: 'PIN_REJECTED' } });
});

it('locks with the PIN only when the browser sends one', async () => {
  const porsche = simulatePorsche([createMacan()]);
  await send({ key: 'LOCK' });
  await send({ key: 'LOCK', pin: '1234' });
  expect(porsche.commands.map(({ key, payload }) => [key, payload.spin?.challenge])).toEqual([['LOCK', undefined], ['SPIN_CHALLENGE', undefined], ['LOCK', 'abcd']]);
});

it('passes on the cause of a failure, but no other text', async () => {
  simulatePorsche([createMacan()], ({ url }) => [200, { status: { id: 'c1', result: 'ERROR', cause: url.pathname.endsWith('/c1') ? 'PRIVACY_ACTIVATED' : 'Car of a person' } }]);
  expect((await check('c1')).body.cause).toBe('PRIVACY_ACTIVATED');
  expect((await check('c2')).body.cause).toBeNull();
});
