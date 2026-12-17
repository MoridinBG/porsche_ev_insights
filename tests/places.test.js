import { afterEach, expect, it, vi } from 'vitest';
import { buildDestinationCommand, changeLocationAlarms } from '../api/porsche/_places';
import handler from '../api/porsche/command';
import { isPlaceChangeVisible, parseAlarmEvents, parseDestinations, parseLocationAlarms, searchPlaces, toPosition } from '../src/utils/places';

afterEach(() => vi.unstubAllGlobals());

const entry = (uuid, type) => ({
  uuid, destination: { entryType: 'ADDRESS', tokens: { name: [], street: ['Main St'], houseNumber: ['1'], postCode: ['1000'], city: ['Sofia'] }, isFromOnlineSearch: false },
  attributes: { attributes: [type], phoneNumbers: [], aliases: [] }
});
const saved = { snapshotId: 'S1', destinationEntries: [entry('u1', { type: 'Home' }), entry('u2', { type: 'Favorite', order: 2 })] };
const place = { address: { street: 'High St', houseNumber: '5', city: 'Sofia', name: '', countryAbbreviation: 'BG' }, latitude: 42.7, longitude: 23.3, isFavorite: false };

it('builds a destination with the snapshot of the current list', () => {
  const { key, payload } = buildDestinationCommand(saved, place, new Date('2026-12-17T10:00:00.123Z'));
  expect(key).toBe('DESTINATIONS_EDIT');
  expect(payload.snapshotId).toBe('S1');
  expect(payload.destinationEntry).not.toHaveProperty('uuid');
  expect(payload.destinationEntry).toMatchObject({ createTime: '2026-12-17T10:00:00Z', lastUsedTime: null, attributes: { attributes: [{ type: 'Received', notificationRequired: true }] } });
  expect(payload.destinationEntry.destination.tokens).toMatchObject({ street: ['High St'], name: [], brand: [] });
  expect(buildDestinationCommand(saved, { ...place, isFavorite: true }).payload.destinationEntry.attributes.attributes).toEqual([{ type: 'Favorite', order: 3 }]);
});
it('deletes only a destination that the car has', () => {
  expect(buildDestinationCommand(saved, { remove: 'u1' })).toEqual({ key: 'DESTINATIONS_DELETE', payload: { uuid: 'u1', snapshotId: 'S1' } });
  expect(buildDestinationCommand(saved, { remove: 'x' })).toBeNull();
});
it('refuses an invalid destination', () => {
  for (const change of [undefined, {}, { ...place, latitude: 91 }, { ...place, longitude: '23' }, { ...place, address: { city: '' } }, { ...place, address: { city: ['Sofia'] } }, { ...place, isFavorite: 1 }]) {
    expect(buildDestinationCommand(saved, change)).toBeNull();
  }
});

const circle = { id: 'a', isEnabled: true, name: 'Work', circle: { location: '42.1,23.1', radius: 300 }, address: 'x' };
const asObject = { ...circle, id: 'b', circle: { location: { latitude: 1, longitude: 2 }, radius: 500 } };
const box = { id: 'c', isEnabled: true, name: 'Box', rectangle: { topLeft: '1,1', bottomRight: '2,2' } };
const limits = { maxAlarms: 4, minSize: 100, maxSize: 1000000 };
const input = { name: ' Home ', isEnabled: true, latitude: 42.7, longitude: 23.3, radius: 250 };
it('keeps the other location alarms in the format of the command', () => {
  expect(changeLocationAlarms([circle, asObject, box], { remove: 'a' }, limits)).toStrictEqual([{ id: 'b', isEnabled: true, name: 'Work', circle: { location: '1,2', radius: 500 } }, box]);
  expect(changeLocationAlarms([circle], input, limits)).toStrictEqual([{ id: 'a', isEnabled: true, name: 'Work', circle: circle.circle }, { isEnabled: true, name: 'Home', circle: { location: '42.7,23.3', radius: 250 } }]);
});
it('keeps the area when the change has no position', () => {
  expect(changeLocationAlarms([box], { id: 'c', name: 'Box', isEnabled: false }, limits)).toStrictEqual([{ ...box, isEnabled: false }]);
  expect(changeLocationAlarms([box], { ...input, id: 'c' }, limits)[0]).not.toHaveProperty('rectangle');
});
it('refuses an impossible location alarm', () => {
  for (const change of [undefined, { remove: 'z' }, { ...input, id: 'z' }, { ...input, radius: 50 }, { ...input, radius: 2e6 }, { ...input, radius: 250.5 }, { ...input, name: ' ' }, { name: 'New', isEnabled: true }, { ...input, latitude: 100 }]) {
    expect(changeLocationAlarms([circle], change, limits)).toBeNull();
  }
  expect(changeLocationAlarms([1, 2, 3, 4].map(id => ({ ...circle, id })), input, limits)).toBeNull();
});

async function send(body, measurements) {
  const sent = [];
  vi.stubGlobal('fetch', async (url, { body: content }) => {
    if (content) sent.push(JSON.parse(content));
    return { ok: true, status: 200, json: async () => (content ? { status: { id: 'c', result: 'ACCEPTED' } } : { measurements }) };
  });
  const out = { status: 200 };
  const res = { setHeader() {}, status(code) { out.status = code; return res; }, json() { return res; } };
  const session = Buffer.from(JSON.stringify({ accessToken: 'T', expiresAt: Date.now() + 9e6 })).toString('base64');
  await handler({ method: 'POST', headers: { 'x-session-id': session }, query: { vin: 'AAAAAAAAAAAAAAAA2' }, body }, res);
  return { ...out, sent };
}
it('starts from the list that the car has now, and sends nothing without it', async () => {
  const remove = { key: 'DESTINATIONS_EDIT', options: { remove: 'u2' } };
  expect(await send(remove, [{ key: 'DESTINATIONS', value: saved }])).toEqual({ status: 200, sent: [{ key: 'DESTINATIONS_DELETE', payload: { uuid: 'u2', snapshotId: 'S1' } }] });
  expect(await send(remove, [{ key: 'DESTINATIONS', value: { destinationEntries: saved.destinationEntries } }])).toEqual({ status: 422, sent: [] });
  expect(await send({ key: 'LOCATION_ALARMS_EDIT', options: input }, [])).toEqual({ status: 422, sent: [] });
  expect((await send({ key: 'LOCATION_ALARMS_EDIT', options: input }, [{ key: 'LOCATION_ALARMS', value: { list: [] } }])).sent[0].payload.list).toHaveLength(1);
});

it('reads destinations, alarms and events', () => {
  expect(parseDestinations(saved)[0]).toEqual({ id: 'u1', title: 'Main St 1, 1000 Sofia', types: ['Home'] });
  expect(parseDestinations(undefined)).toBeNull();
  expect(parseLocationAlarms({ list: [asObject, box] })).toMatchObject([{ position: { latitude: 1, longitude: 2 }, radius: 500 }, { position: null, radius: null }]);
  expect(parseLocationAlarms(undefined)).toBeNull();
  expect(parseAlarmEvents({ list: [{ id: 1, triggeredDateTime: '2026-12-01T00:00:00Z', type: 'LOCATION_EXITED_VIOLATION' }, { id: 2, triggeredDateTime: '2026-12-02T00:00:00Z' }, { id: 3 }] }).map(e => [e.id, e.hasLeft])).toEqual([[2, false], [1, true]]);
  expect(toPosition('42.1, 23.1')).toEqual({ latitude: 42.1, longitude: 23.1 });
  expect(toPosition(undefined)).toBeNull();
  expect(toPosition('')).toBeNull();
});
it('knows whether the car shows the change', () => {
  const list = [{ id: 'a', name: 'Home', isEnabled: true, radius: 250 }];
  expect(isPlaceChangeVisible(list, { id: 'a', name: 'Home', isEnabled: true, radius: 250 }, 1)).toBe(true);
  expect(isPlaceChangeVisible(list, { id: 'a', name: 'Home', isEnabled: false }, 1)).toBe(false);
  expect(isPlaceChangeVisible(list, { name: 'New' }, 1)).toBe(false);
  expect(isPlaceChangeVisible(list, { remove: 'a' }, 1)).toBe(false);
  expect(isPlaceChangeVisible([], { remove: 'a' }, 1)).toBe(true);
});
it('turns an OpenStreetMap place into an address for Porsche', async () => {
  vi.stubGlobal('fetch', async () => ({ ok: true, json: async () => [{ display_name: 'High St 5, Sofia', lat: '42.7', lon: '23.3', name: 'High St', address: { road: 'High St', house_number: '5', city: 'Sofia', country_code: 'bg' } }] }));
  expect(await searchPlaces('high')).toMatchObject([{ latitude: 42.7, address: { name: '', street: 'High St', houseNumber: '5', countryAbbreviation: 'BG' } }]);
});
