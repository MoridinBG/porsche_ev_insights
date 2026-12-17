import { expect, it } from 'vitest';
import { createMacan, VIN } from './support/fixtures';
import { callApi, simulatePorsche } from './support/porsche';

const options = { type: 'BREAKDOWN', operatorId: '001_01', country: 'DE', phoneNumber: null, sendCarData: true, location: null };
const call = (changes: object = {}) => callApi('command', { method: 'POST', query: { vin: VIN }, body: { key: 'B_CALL_TRIGGER', options: { ...options, ...changes } } });

it('sends one request in the format of the My Porsche app', async () => {
  const porsche = simulatePorsche([createMacan()]);
  await call({ location: { latitude: 42.7, longitude: 23.3, title: 'x' } });
  expect(porsche.commands).toEqual([{
    key: 'B_CALL_TRIGGER',
    payload: { data: { requestCarDataFlag: true, type: 'BREAKDOWN', phoneNumber: null, operatorId: '001_01', country: 'DE', location: { latitude: 42.7, longitude: 23.3 } } }
  }]);
});

it.each([
  { type: 'TEST' }, { operatorId: undefined }, { operatorId: '28401' }, { country: 'bg' }, { phoneNumber: undefined }, { phoneNumber: 'call me' },
  { sendCarData: 'yes' }, { location: undefined }, { location: { latitude: 99, longitude: 1 } }
])('sends nothing with %j', async change => {
  const porsche = simulatePorsche([createMacan()]);
  expect((await call(change)).status).toBe(400);
  expect(porsche.requests).toEqual([]);
});

it('returns the service center only with a valid phone number', async () => {
  const answerWith = (centerPhoneNumber: string) => simulatePorsche([createMacan()], () => [200, { status: { result: 'ACCEPTED' }, data: { centerPhoneNumber, centerName: 'Center' } }]);
  answerWith('+49 711 000000');
  expect((await call()).body.center).toEqual({ phone: '+49 711 000000', name: 'Center' });
  answerWith('javascript:1');
  expect((await call()).body.center).toBeUndefined();
});
