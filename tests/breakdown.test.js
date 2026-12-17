import { afterEach, expect, it, vi } from 'vitest';
import { buildBreakdownCall, readServiceCenter } from '../api/porsche/_breakdown';
import handler from '../api/porsche/command';
import { runCommand } from '../src/hooks/useCarCommand';

afterEach(() => vi.unstubAllGlobals());
const options = { type: 'BREAKDOWN', operatorId: '001_01', country: 'DE', phoneNumber: null, sendCarData: true, location: null };

it('builds the format of the My Porsche app', () => {
  expect(buildBreakdownCall(options)).toEqual({ key: 'B_CALL_TRIGGER', payload: { data: { requestCarDataFlag: true, type: 'BREAKDOWN', phoneNumber: null, operatorId: '001_01', country: 'DE', location: null } } });
  expect(buildBreakdownCall({ ...options, location: { latitude: 42.7, longitude: 23.3, title: 'x' } }).payload.data.location).toEqual({ latitude: 42.7, longitude: 23.3 });
});
it('refuses an incomplete or invalid request', () => {
  for (const change of [{ type: 'TEST' }, { operatorId: undefined }, { operatorId: '28401' }, { country: 'bg' }, { phoneNumber: undefined }, { phoneNumber: 'call me' }, { sendCarData: 'yes' }, { location: undefined }, { location: { latitude: 99, longitude: 1 } }]) {
    expect(buildBreakdownCall({ ...options, ...change })).toBeNull();
  }
  expect(buildBreakdownCall(undefined)).toBeNull();
});
it('reads the service center only from a valid phone number', () => {
  expect(readServiceCenter({ data: { centerPhoneNumber: '+49 711 000000', centerName: 'Center' } })).toEqual({ phone: '+49 711 000000', name: 'Center' });
  expect(readServiceCenter({ data: { centerPhoneNumber: 'javascript:1' } })).toBeUndefined();
  expect(readServiceCenter({})).toBeUndefined();
});
it('sends one request and returns the phone number', async () => {
  const sent = [];
  vi.stubGlobal('fetch', async (url, { body }) => { sent.push(JSON.parse(body)); return { ok: true, status: 200, json: async () => ({ status: { result: 'PERFORMED' }, data: { centerPhoneNumber: '+359 2 000000' } }) }; });
  let answer;
  const res = { setHeader() {}, status() { return res; }, json(data) { answer = data; } };
  const session = Buffer.from(JSON.stringify({ accessToken: 'T', expiresAt: Date.now() + 9e6 })).toString('base64');
  const send = body => handler({ method: 'POST', headers: { 'x-session-id': session }, query: { vin: 'AAAAAAAAAAAAAAAA2' }, body }, res);
  await send({ key: 'B_CALL_TRIGGER' });
  expect(sent).toEqual([]);
  await send({ key: 'B_CALL_TRIGGER', options });
  expect(sent).toHaveLength(1);
  expect(answer).toMatchObject({ result: 'PERFORMED', center: { phone: '+359 2 000000', name: null } });
});
it.each(['ACCEPTED', 'PERFORMED'])('shows the phone number as soon as Porsche sends it, with the result %s', async result => {
  const center = { phone: '+359 2 000000', name: null };
  let requests = 0;
  vi.stubGlobal('localStorage', { getItem: key => ({ porsche_connect_session: 'S', porsche_connect_expiry: String(Date.now() + 36e5) })[key] ?? null, setItem() {}, removeItem() {} });
  vi.stubGlobal('fetch', async (url, { method }) => { requests++; return { ok: true, status: 200, json: async () => (method === 'POST' ? { id: 'c', result, center } : { result: 'ACCEPTED' }) }; });
  expect(await runCommand('V', { key: 'B_CALL_TRIGGER' }, async () => {})).toEqual({ state: 'done', center });
  expect(requests).toBe(1);
});
