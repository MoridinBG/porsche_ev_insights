import { expect, it, vi } from 'vitest';
import { changeDepartures } from '../api/porsche/_departures';
import handler from '../api/porsche/command';
import { getTrigger, isChangeVisible } from '../src/utils/departures';

// As a 2025 Macan Electric reports it, plus a second one with a place and charging times
const first = { id: 1, isEnabled: true, triggerDateTimeWithOffset: '2026-12-21T18:00:00+02:00', repeatOn: ['MONDAY', 'TUESDAY'], chargingOption: 'OFF', isClimatizationEnabled: true };
const second = { ...first, id: 3, chargingOption: 'MANUAL', preferredChargingTimes: { start: '23:00', end: '01:00' }, circle: { location: { latitude: 1, longitude: 2 }, radius: 250 } };
const reported = [first, second].map(departure => ({ ...departure, triggerDateTime: '2026-12-21T18:00:00' }));
const input = { trigger: '2026-12-22T07:30:00+02:00', repeatOn: [], isEnabled: true, isClimatizationEnabled: false };

const once = departure => Object.fromEntries(Object.entries(departure).filter(([name]) => name !== 'repeatOn'));

it('keeps the other departures and leaves out the field that Porsche refuses', () => {
  expect(changeDepartures(reported, { remove: 1 })).toEqual([second]);
  expect(changeDepartures(reported, { ...input, id: 3 })).toStrictEqual([first, { ...second, triggerDateTimeWithOffset: '2026-12-22T05:30:00Z', repeatOn: [], isClimatizationEnabled: false }]);
  expect(changeDepartures([once(first), second], { remove: 3 })).toStrictEqual([{ ...first, repeatOn: [] }]);
});
it('sends a new departure as the My Porsche app does', () => {
  expect(changeDepartures(reported, input)).toStrictEqual([first, second, { isEnabled: true, triggerDateTimeWithOffset: '2026-12-22T05:30:00Z', repeatOn: [], chargingOption: 'OFF', isClimatizationEnabled: false }]);
});
it('refuses impossible changes', () => {
  const full = [1, 2, 3, 4, 5].map(id => ({ ...first, id }));
  for (const [list, change] of [[reported, { remove: 9 }], [reported, { ...input, id: 9 }], [full, input], [reported, { ...input, trigger: '2026-12-22' }], [reported, { ...input, repeatOn: ['FUNDAY'] }], [reported, { ...input, isEnabled: 'yes' }], [reported, undefined]]) {
    expect(changeDepartures(list, change)).toBeNull();
  }
  expect(changeDepartures(reported, input, 2)).toBeNull();
});

async function send(measurements) {
  const sent = [];
  vi.stubGlobal('fetch', async (url, { body }) => {
    if (body) sent.push(JSON.parse(body));
    else expect(url).toMatch(/\/vehicles\/AAAAAAAAAAAAAAAA2\?mf=DEPARTURES&cf=DEPARTURES_EDIT$/);
    return { ok: true, status: 200, json: async () => (body ? { status: { id: 'c', result: 'ACCEPTED' } } : { measurements }) };
  });
  const out = { status: 200 };
  const res = { setHeader() {}, status(code) { out.status = code; return res; }, json(data) { out.body = data; return res; } };
  const session = Buffer.from(JSON.stringify({ accessToken: 'T', expiresAt: Date.now() + 9e6 })).toString('base64');
  await handler({ method: 'POST', headers: { 'x-session-id': session }, query: { vin: 'AAAAAAAAAAAAAAAA2' }, body: { key: 'DEPARTURES_EDIT', options: { remove: 1 } } }, res);
  return { ...out, sent };
}
it('changes the list that the car has now', async () => {
  const { status, sent } = await send([{ key: 'DEPARTURES', value: { list: reported } }]);
  expect(status).toBe(200);
  expect(sent).toEqual([{ key: 'DEPARTURES_EDIT', payload: { list: [second] } }]);
});
it('sends nothing when Porsche does not tell the current list', async () => {
  expect(await send([{ key: 'DEPARTURES', status: { isEnabled: false } }])).toMatchObject({ status: 422, sent: [] });
});

it('finds the next departure', () => {
  const now = new Date(2026, 11, 17, 13, 0); // Thursday
  const next = departure => getTrigger({ time: '18:00', repeatOn: [], date: '', ...departure }, now)?.slice(0, 16) ?? null;
  expect(next({ repeatOn: ['MONDAY', 'TUESDAY'] })).toBe('2026-12-21T18:00');
  expect(next({ repeatOn: ['THURSDAY'] })).toBe('2026-12-17T18:00');
  expect(next({ repeatOn: ['THURSDAY'], time: '12:00' })).toBe('2026-12-24T12:00');
  expect(next({ date: '2026-12-18' })).toBe('2026-12-18T18:00');
  expect(next({ date: '2026-12-17', time: '12:00' })).toBeNull();
  expect(next({ date: '2026-12-24' })).toBeNull();
  expect(next({ date: '2026-12-30' })).toBeNull();
  expect(getTrigger({ time: '18:00', repeatOn: [], date: '2026-12-30' }, now, 14)?.slice(0, 16)).toBe('2026-12-30T18:00');
});
it('uses the offset of the departure day', () => {
  const trigger = getTrigger({ time: '08:00', repeatOn: ['MONDAY'], date: '' }, new Date(2026, 2, 27, 12, 0)); // Summer time starts on Sunday
  expect(Date.parse(trigger)).toBe(new Date(2026, 2, 30, 8, 0).getTime());
});
it('knows whether the car shows a change', () => {
  expect(isChangeVisible(reported, input, 2)).toBe(false);
  expect(isChangeVisible(reported, input, 1)).toBe(true);
  expect(isChangeVisible(reported, { remove: 1 }, 2)).toBe(false);
  expect(isChangeVisible(reported, { remove: 2 }, 2)).toBe(true);
  expect(isChangeVisible(reported, { ...input, id: 1 }, 2)).toBe(false);
  expect(isChangeVisible([{ ...once(first), triggerDateTimeWithOffset: input.trigger, isClimatizationEnabled: false }], { ...input, id: 1 }, 1)).toBe(true);
  expect(isChangeVisible(null, input, 0)).toBe(false);
});
