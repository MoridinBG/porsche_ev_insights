/**
 * Saved destinations and location alarms. Format: My Porsche for iOS 21.26.48 and Android 22.26.51.
 * A change to a destination needs the snapshotId of the current list. Location alarms need the complete list, as departures do.
 */
import type { AlarmChange, AlarmInput, DestinationChange, DestinationInput, Position } from './_types.ts';

export interface SavedDestinations {
  destinationEntries: { uuid: string; attributes?: { attributes?: { type: string; order?: number }[] } }[];
  snapshotId: string;
}

/** A location alarm as Porsche reports it. */
export interface LocationAlarm {
  id?: string;
  name: string;
  isEnabled: boolean;
  circle?: { location: string | Position; radius: number };
  rectangle?: object | null;
}

const isText = (value: unknown, max: number): value is string => typeof value === 'string' && value.length <= max;
const isCoordinate = (value: unknown, max: number): value is number => typeof value === 'number' && Math.abs(value) <= max;
const isPosition = (place: Partial<Position>): place is Position => isCoordinate(place.latitude, 90) && isCoordinate(place.longitude, 180);

const TOKENS = ['name', 'city', 'street', 'postCode', 'cityPart', 'houseNumber', 'country', 'category', 'brand', 'state'];
const META_TOKENS = ['countryAbbreviation', 'stateAbbreviation', 'countryCode', 'categoryId', 'icon', 'uri'];
// Porsche sends every token as a list, with an empty list for an unknown one
const toLists = (names: string[], values: Record<string, string | undefined>) => Object.fromEntries(names.map(name => [name, values[name] ? [values[name]] : []]));

const getOrder = (entry: SavedDestinations['destinationEntries'][number]) => entry.attributes?.attributes?.find(a => a.type === 'Favorite')?.order ?? -1;

/**
 * @param saved - The destinations that the car has now
 * @returns The command, or null when the change is not possible
 */
export function buildDestinationCommand(saved: SavedDestinations, change: Partial<DestinationChange> | null | undefined, now = new Date()) {
  const { destinationEntries: entries, snapshotId } = saved;
  const { remove, address = {}, isFavorite, ...place }: Partial<DestinationInput> & { remove?: string } = change ?? {};
  if (remove !== undefined) {
    return entries.some(entry => entry.uuid === remove) ? { key: 'DESTINATIONS_DELETE', payload: { uuid: remove, snapshotId } } : null;
  }
  const values = Object.values(address ?? {});
  if (!isPosition(place) || typeof isFavorite !== 'boolean' || !values.some(Boolean) || !values.every(value => value == null || isText(value, 200))) return null;
  const time = now.toISOString().replace(/\.\d+Z$/, 'Z');
  return {
    key: 'DESTINATIONS_EDIT',
    payload: {
      snapshotId,
      destinationEntry: {
        destination: {
          entryType: 'ADDRESS',
          tokens: toLists(TOKENS, address),
          metaTokens: toLists(META_TOKENS, { countryAbbreviation: address.countryAbbreviation }),
          locationTokens: { geoLocation: [{ location: { latitude: place.latitude, longitude: place.longitude, altitude: 0 }, name: '' }], accessPoints: [], imprecise: [] },
          entryFlags: {},
          isFromOnlineSearch: true
        },
        attributes: {
          // Received is the type for a destination that a person sends to the car
          attributes: [isFavorite ? { type: 'Favorite', order: Math.max(-1, ...entries.map(getOrder)) + 1 } : { type: 'Received', notificationRequired: true }],
          phoneNumbers: [],
          aliases: []
        },
        createTime: time,
        lastModifiedTime: time,
        lastUsedTime: null
      }
    }
  };
}

// The car can report a position as an object, but accepts only a text. Other fields, such as the address, are not part of the command.
function toPorsche({ id, isEnabled, name, circle, rectangle }: LocationAlarm): LocationAlarm {
  const location = typeof circle?.location === 'object' ? `${circle.location.latitude},${circle.location.longitude}` : circle?.location;
  return { ...(id != null && { id }), isEnabled, name, ...(circle && location && { circle: { location, radius: circle.radius } }), ...(rectangle && { rectangle }) };
}

/**
 * @param list - The location alarms that the car has now
 * @param limits - From the car. Sizes are in meters
 * @returns The complete new list, or null when the change is not possible
 */
export function changeLocationAlarms(
  list: LocationAlarm[], change: Partial<AlarmChange> | null | undefined, limits: { maxAlarms?: number; minSize?: number; maxSize?: number } = {}
): LocationAlarm[] | null {
  const { remove, ...values }: Partial<AlarmInput> & { remove?: string } = change ?? {};
  const id = remove ?? values.id;
  if (id !== undefined && !list.some(alarm => alarm.id === id)) return null;
  if (remove !== undefined) return list.filter(alarm => alarm.id !== id).map(toPorsche);

  const { name, isEnabled, latitude, longitude, radius = NaN } = values;
  if (!isText(name, 100) || !name.trim() || typeof isEnabled !== 'boolean') return null;
  const hasArea = latitude !== undefined;
  if (hasArea && !(isPosition({ latitude, longitude }) && Number.isInteger(radius) && radius >= (limits.minSize ?? 1) && radius <= (limits.maxSize ?? Infinity))) return null;
  const input = { name: name.trim(), isEnabled, ...(hasArea && { circle: { location: `${latitude},${longitude}`, radius }, rectangle: null }) };

  if (id !== undefined) return list.map(alarm => toPorsche(alarm.id === id ? { ...alarm, ...input } : alarm));
  return hasArea && list.length < (limits.maxAlarms ?? Infinity) ? [...list, input].map(toPorsche) : null;
}
