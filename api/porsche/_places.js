/**
 * Saved destinations and location alarms. Format: My Porsche for iOS 21.26.48 and Android 22.26.51.
 * A change to a destination needs the snapshotId of the current list. Location alarms need the complete list, as departures do.
 */
const isText = (value, max) => typeof value === 'string' && value.length <= max;
const isPosition = ({ latitude, longitude }) =>
  Number.isFinite(latitude) && Math.abs(latitude) <= 90 && Number.isFinite(longitude) && Math.abs(longitude) <= 180;

const TOKENS = ['name', 'city', 'street', 'postCode', 'cityPart', 'houseNumber', 'country', 'category', 'brand', 'state'];
const META_TOKENS = ['countryAbbreviation', 'stateAbbreviation', 'countryCode', 'categoryId', 'icon', 'uri'];
// Porsche sends every token as a list, with an empty list for an unknown one
const toLists = (names, values) => Object.fromEntries(names.map(name => [name, values[name] ? [values[name]] : []]));

const getOrder = entry => entry.attributes?.attributes?.find(a => a.type === 'Favorite')?.order ?? -1;

/**
 * @param {{ destinationEntries: object[], snapshotId: string }} saved - The destinations that the car has now
 * @param {{ remove: string } | { address: object, latitude, longitude, isFavorite }} change - remove is a uuid
 * @returns {{ key, payload } | null} The command, or null when the change is not possible
 */
export function buildDestinationCommand({ destinationEntries: entries, snapshotId }, change, now = new Date()) {
  if (change?.remove !== undefined) {
    return entries.some(entry => entry.uuid === change.remove) ? { key: 'DESTINATIONS_DELETE', payload: { uuid: change.remove, snapshotId } } : null;
  }
  const { address, latitude, longitude, isFavorite } = change ?? {};
  const values = address && Object.values(address);
  if (!isPosition({ latitude, longitude }) || typeof isFavorite !== 'boolean' || !values?.some(Boolean) || !values.every(value => value == null || isText(value, 200))) return null;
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
          locationTokens: { geoLocation: [{ location: { latitude, longitude, altitude: 0 }, name: '' }], accessPoints: [], imprecise: [] },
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
function toPorsche({ id, isEnabled, name, circle, rectangle }) {
  const location = typeof circle?.location === 'object' ? `${circle.location.latitude},${circle.location.longitude}` : circle?.location;
  return { ...(id != null && { id }), isEnabled, name, ...(circle && { circle: { location, radius: circle.radius } }), ...(rectangle && { rectangle }) };
}

/**
 * @param {object[]} list - The location alarms that the car has now
 * @param {{ remove: string } | { id?: string, name, isEnabled, latitude?, longitude?, radius? }} change - Without id: a new alarm.
 *   Without a position: the area stays as it was
 * @param {{ maxAlarms?: number, minSize?: number, maxSize?: number }} limits - From the car. Sizes are in meters
 * @returns {object[] | null} The complete new list, or null when the change is not possible
 */
export function changeLocationAlarms(list, change, limits = {}) {
  const id = change?.remove ?? change?.id;
  if (id !== undefined && !list.some(alarm => alarm.id === id)) return null;
  if (change?.remove !== undefined) return list.filter(alarm => alarm.id !== id).map(toPorsche);

  const { name, isEnabled, latitude, longitude, radius } = change ?? {};
  if (!isText(name, 100) || !name.trim() || typeof isEnabled !== 'boolean') return null;
  const hasArea = latitude !== undefined;
  if (hasArea && !(isPosition({ latitude, longitude }) && Number.isInteger(radius) && radius >= (limits.minSize ?? 1) && radius <= (limits.maxSize ?? Infinity))) return null;
  const input = { name: name.trim(), isEnabled, ...(hasArea && { circle: { location: `${latitude},${longitude}`, radius }, rectangle: null }) };

  if (id !== undefined) return list.map(alarm => toPorsche(alarm.id === id ? { ...alarm, ...input } : alarm));
  return hasArea && list.length < (limits.maxAlarms ?? Infinity) ? [...list, input].map(toPorsche) : null;
}
