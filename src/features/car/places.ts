/** Saved destinations and location alarms of the car, and the search for an address. */
import type { Address, AlarmChange, DestinationChange, Position } from '../../../api/porsche/_types';
import type { Readings, ReportedLocation } from './readings';

export const DESTINATION_ACTIONS = ['destinationAdd', 'destinationDelete'];
export const ALARM_ACTIONS = ['alarmAdd', 'alarmEdit', 'alarmDelete'];

const first = <T>(list?: T[]) => list?.[0] || '';
const join = (parts: string[], separator: string) => parts.filter(Boolean).join(separator);

/** Returns null when the car does not report destinations. types are codes such as Home or Favorite. */
export function parseDestinations(value?: Readings['DESTINATIONS']) {
  return value?.destinationEntries?.map(({ uuid, destination, attributes }) => {
    const tokens = destination?.tokens ?? {};
    const address = join([join([first(tokens.street), first(tokens.houseNumber)], ' '), join([first(tokens.postCode), first(tokens.city)], ' ')], ', ');
    const name = first(tokens.name) || first(attributes?.aliases);
    return { id: uuid, title: join([name, address], ', ') || destination?.locationTokens?.geoLocation?.[0]?.name || null, types: (attributes?.attributes ?? []).map(a => a.type) };
  }) ?? null;
}

export const toPosition = (location?: ReportedLocation): Position | null => {
  const [latitude, longitude] = typeof location === 'object' ? [location.latitude, location.longitude] : (location ?? '').split(',').map(Number);
  return latitude !== undefined && longitude !== undefined && Number.isFinite(latitude) && Number.isFinite(longitude) ? { latitude, longitude } : null;
};

/** Returns null when the car does not report location alarms. radius is in meters, and null for an area that is not a circle. */
export function parseLocationAlarms(value?: Readings['LOCATION_ALARMS']) {
  return value?.list?.map(({ id, name, isEnabled, circle, address }) => ({
    id, name, isEnabled, address: address || null, position: toPosition(circle?.location), radius: circle?.radius ?? null
  })) ?? null;
}

export type Destination = NonNullable<ReturnType<typeof parseDestinations>>[number];
export type LocationAlarm = NonNullable<ReturnType<typeof parseLocationAlarms>>[number];
export type AlarmEvent = ReturnType<typeof parseAlarmEvents>[number];

/** Times that the car entered or left an area, newest first. */
export function parseAlarmEvents(value?: Readings['LOCATION_ALARMS_HISTORY']) {
  return (value?.list ?? [])
    .map(event => ({ ...event, time: event.triggeredDateTime ?? '' }))
    .filter(({ time }) => Number.isFinite(Date.parse(time)))
    .map(event => ({ id: event.id ?? event.time, name: event.name ?? null, time: event.time, hasLeft: event.type === 'LOCATION_EXITED_VIOLATION', hasEntered: event.type === 'LOCATION_ENTERED_VIOLATION' }))
    .sort((a, b) => Date.parse(b.time) - Date.parse(a.time));
}

/** Whether the list from the car contains the change. Works for both lists. */
export function isPlaceChangeVisible(list: (Pick<LocationAlarm, 'id'> & Partial<LocationAlarm>)[] | null, change: AlarmChange | DestinationChange, countBefore: number) {
  if (!list) return false;
  if ('remove' in change) return !list.some(({ id }) => id === change.remove);
  if (!('name' in change) || change.id === undefined) return list.length > countBefore;
  const alarm = list.find(({ id }) => id === change.id);
  return !!alarm && alarm.name === change.name && alarm.isEnabled === change.isEnabled && (change.radius === undefined || alarm.radius === change.radius);
}

export interface Place extends Position {
  title: string;
  address: Address;
}

interface NominatimPlace {
  display_name: string;
  lat: string;
  lon: string;
  name?: string;
  address?: Record<string, string>;
}

/**
 * Finds places with Nominatim, the free OpenStreetMap service. Its rules forbid a search on each key press.
 */
export async function searchPlaces(text: string): Promise<Place[]> {
  const query = new URLSearchParams({ format: 'jsonv2', addressdetails: '1', limit: '5', 'accept-language': 'en', q: text });
  const response = await fetch(`https://nominatim.openstreetmap.org/search?${query}`);
  if (!response.ok) throw new Error('Search failed');
  return (await response.json() as NominatimPlace[]).map(({ display_name: title, lat, lon, name, address: a = {} }) => ({
    title, latitude: Number(lat), longitude: Number(lon),
    address: {
      name: name && name !== a.road ? name : '', street: a.road ?? '', houseNumber: a.house_number ?? '', postCode: a.postcode ?? '',
      city: a.city ?? a.town ?? a.village ?? a.municipality ?? '', country: a.country ?? '', state: a.state ?? '', countryAbbreviation: a.country_code?.toUpperCase() ?? ''
    }
  }));
}
