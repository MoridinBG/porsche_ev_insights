import { describe, expect, it } from 'vitest';
import { isPlaceChangeVisible, parseAlarmEvents, parseDestinations, parseLocationAlarms, searchPlaces, toPosition } from '../src/features/car/places';
import { createMacan, VIN } from './support/fixtures';
import { callApi, simulatePorsche } from './support/porsche';

async function change(key: string, options: unknown, values: Record<string, unknown>, limits: object = {}) {
  const porsche = simulatePorsche([createMacan(values, { [key]: limits })]);
  const { status } = await callApi('command', { method: 'POST', query: { vin: VIN }, body: { key, options } });
  return { status, commands: porsche.commands };
}

const entry = (uuid: string, type: { type: string; order?: number }) => ({
  uuid, destination: { entryType: 'ADDRESS', tokens: { name: [], street: ['Main St'], houseNumber: ['1'], postCode: ['1000'], city: ['Sofia'] }, isFromOnlineSearch: false },
  attributes: { attributes: [type], phoneNumbers: [], aliases: [] }
});
const saved = { snapshotId: 'S1', destinationEntries: [entry('u1', { type: 'Home' }), entry('u2', { type: 'Favorite', order: 2 })] };
const place = { address: { street: 'High St', houseNumber: '5', city: 'Sofia', name: '', countryAbbreviation: 'BG' }, latitude: 42.7, longitude: 23.3, isFavorite: false };

describe('destinations', () => {
  const edit = (options: unknown, destinations: object = saved) => change('DESTINATIONS_EDIT', options, { DESTINATIONS: destinations });

  it('are added with the snapshot of the current list', async () => {
    const { commands: [{ key, payload }] } = await edit(place);
    expect([key, payload.snapshotId]).toEqual(['DESTINATIONS_EDIT', 'S1']);
    expect(payload.destinationEntry).not.toHaveProperty('uuid');
    expect(payload.destinationEntry.attributes.attributes).toEqual([{ type: 'Received', notificationRequired: true }]);
    expect(payload.destinationEntry.destination.tokens).toMatchObject({ street: ['High St'], name: [], brand: [] });
  });
  it('become the last favorite', async () => {
    expect((await edit({ ...place, isFavorite: true })).commands[0].payload.destinationEntry.attributes.attributes).toEqual([{ type: 'Favorite', order: 3 }]);
  });
  it('are deleted only when the car has them', async () => {
    expect((await edit({ remove: 'u1' })).commands).toEqual([{ key: 'DESTINATIONS_DELETE', payload: { uuid: 'u1', snapshotId: 'S1' } }]);
    expect(await edit({ remove: 'x' })).toEqual({ status: 400, commands: [] });
  });
  it.each([
    undefined, {}, { ...place, latitude: 91 }, { ...place, longitude: '23' }, { ...place, address: { city: '' } }, { ...place, address: { city: ['Sofia'] } }, { ...place, isFavorite: 1 }
  ])('are refused for %j', async options => {
    expect(await edit(options)).toEqual({ status: 400, commands: [] });
  });
  it('are not changed without the snapshot of the current list', async () => {
    expect(await edit({ remove: 'u1' }, { destinationEntries: saved.destinationEntries })).toEqual({ status: 422, commands: [] });
  });
});

const circle = { id: 'a', isEnabled: true, name: 'Work', circle: { location: '42.1,23.1', radius: 300 }, address: 'x' };
const asObject = { ...circle, id: 'b', circle: { location: { latitude: 1, longitude: 2 }, radius: 500 } };
const box = { id: 'c', isEnabled: true, name: 'Box', rectangle: { topLeft: '1,1', bottomRight: '2,2' } };

describe('location alarms', () => {
  const limits = { maxAlarms: 4, minSize: 100, maxSize: 1_000_000 };
  const input = { name: ' Home ', isEnabled: true, latitude: 42.7, longitude: 23.3, radius: 250 };
  const edit = async (list: object[], options: unknown) => {
    const { status, commands } = await change('LOCATION_ALARMS_EDIT', options, { LOCATION_ALARMS: { list } }, limits);
    return { status, list: commands[0]?.payload.list };
  };

  it('keep the others in the format of the command', async () => {
    expect((await edit([circle, asObject, box], { remove: 'a' })).list).toEqual([{ id: 'b', isEnabled: true, name: 'Work', circle: { location: '1,2', radius: 500 } }, box]);
    expect((await edit([circle], input)).list).toEqual([{ id: 'a', isEnabled: true, name: 'Work', circle: circle.circle }, { isEnabled: true, name: 'Home', circle: { location: '42.7,23.3', radius: 250 } }]);
  });
  it('keep their area when the change has no position', async () => {
    expect((await edit([box], { id: 'c', name: 'Box', isEnabled: false })).list).toEqual([{ ...box, isEnabled: false }]);
    expect((await edit([box], { ...input, id: 'c' })).list[0]).not.toHaveProperty('rectangle');
  });
  it.each([
    undefined, { remove: 'z' }, { ...input, id: 'z' }, { ...input, radius: 50 }, { ...input, radius: 2e6 }, { ...input, radius: 250.5 }, { ...input, name: ' ' }, { name: 'New', isEnabled: true }, { ...input, latitude: 100 }
  ])('are refused for %j', async options => {
    expect(await edit([circle], options)).toEqual({ status: 400, list: undefined });
  });
  it('are refused when the car has no free one', async () => {
    expect((await edit(['1', '2', '3', '4'].map(id => ({ ...circle, id })), input)).status).toBe(400);
  });
  it('are not changed without the current list', async () => {
    expect(await change('LOCATION_ALARMS_EDIT', input, {})).toEqual({ status: 422, commands: [] });
  });
});

it('reads destinations, alarms and events', () => {
  expect(parseDestinations(saved)?.[0]).toEqual({ id: 'u1', title: 'Main St 1, 1000 Sofia', types: ['Home'] });
  expect(parseDestinations(undefined)).toBeNull();
  expect(parseLocationAlarms({ list: [asObject, box] })).toMatchObject([{ position: { latitude: 1, longitude: 2 }, radius: 500 }, { position: null, radius: null }]);
  expect(parseLocationAlarms(undefined)).toBeNull();
  expect(parseAlarmEvents({ list: [{ id: '1', triggeredDateTime: '2026-12-01T00:00:00Z', type: 'LOCATION_EXITED_VIOLATION' }, { id: '2', triggeredDateTime: '2026-12-02T00:00:00Z' }, { id: '3' }] }).map(event => [event.id, event.hasLeft])).toEqual([['2', false], ['1', true]]);
});
it('reads a position', () => {
  expect(toPosition('42.1, 23.1')).toEqual({ latitude: 42.1, longitude: 23.1 });
  expect(toPosition(undefined)).toBeNull();
  expect(toPosition('')).toBeNull();
});
it('knows whether the car shows the change', () => {
  const list = [{ id: 'a', name: 'Home', isEnabled: true, radius: 250 }];
  expect(isPlaceChangeVisible(list, { id: 'a', name: 'Home', isEnabled: true, radius: 250 }, 1)).toBe(true);
  expect(isPlaceChangeVisible(list, { id: 'a', name: 'Home', isEnabled: false }, 1)).toBe(false);
  expect(isPlaceChangeVisible(list, { name: 'New', isEnabled: true }, 1)).toBe(false);
  expect(isPlaceChangeVisible(list, { remove: 'a' }, 1)).toBe(false);
  expect(isPlaceChangeVisible([], { remove: 'a' }, 1)).toBe(true);
});
it('turns an OpenStreetMap place into an address for Porsche', async () => {
  const network = simulatePorsche([], () => [200, [{ display_name: 'High St 5, Sofia', lat: '42.7', lon: '23.3', name: 'High St', address: { road: 'High St', house_number: '5', city: 'Sofia', country_code: 'bg' } }]]);
  expect(await searchPlaces('high')).toMatchObject([{ latitude: 42.7, address: { name: '', street: 'High St', houseNumber: '5', countryAbbreviation: 'BG' } }]);
  expect(network.requests[0].url.hostname).toBe('nominatim.openstreetmap.org');
});
