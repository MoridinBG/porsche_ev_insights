/**
 * Changes to the departure timers. Porsche accepts only the complete list, so each change starts from the
 * list that the car has now. Format: My Porsche for iOS 21.26.48, and ha-porscheconnect pull request 475.
 */
const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
const DEFAULT_MAX = 5;
// Porsche reports more fields, but refuses the list when they are sent back
const FIELDS = ['id', 'isEnabled', 'triggerDateTimeWithOffset', 'repeatOn', 'chargingOption', 'preferredChargingTimes', 'circle', 'isClimatizationEnabled'];
const WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/;

// Cars leave repeatOn out for a departure without repetition, but the My Porsche app always sends it
const toPorsche = departure => ({
  ...Object.fromEntries(FIELDS.filter(name => departure[name] != null).map(name => [name, departure[name]])),
  repeatOn: departure.repeatOn ?? []
});
const toUtc = trigger => new Date(trigger).toISOString().replace('.000Z', 'Z'); // As the My Porsche app sends it

/** Only the fields that the app can change, or null when one is invalid. */
function readInput({ trigger, repeatOn, isEnabled, isClimatizationEnabled }) {
  const isValid = WITH_OFFSET.test(trigger) && Number.isFinite(Date.parse(trigger))
    && Array.isArray(repeatOn) && repeatOn.every(day => DAYS.includes(day))
    && typeof isEnabled === 'boolean' && typeof isClimatizationEnabled === 'boolean';
  return isValid ? {
    triggerDateTimeWithOffset: toUtc(trigger), repeatOn: DAYS.filter(day => repeatOn.includes(day)), isEnabled, isClimatizationEnabled
  } : null;
}

/**
 * @param {object[]} list - The departures that the car has now
 * @param {{ remove: number } | { id?: number, trigger, repeatOn, isEnabled, isClimatizationEnabled }} change - Without id: a new departure
 * @param {number} max - How many departures the car can have
 * @returns {object[] | null} The complete new list, or null when the change is not possible
 */
export function changeDepartures(list, change, max = DEFAULT_MAX) {
  const id = change?.remove ?? change?.id;
  if (id !== undefined && !list.some(departure => departure.id === id)) return null;
  if (change?.remove !== undefined) return list.filter(departure => departure.id !== id).map(toPorsche);

  const input = readInput(change ?? {});
  if (!input) return null;
  // Charging times and the place stay as they were
  if (id !== undefined) return list.map(departure => toPorsche(departure.id === id ? { ...departure, ...input } : departure));

  if (list.length >= max) return null;
  // Without an id: Porsche confirmed a new departure with an id of our own, but the car did not add it
  return [...list, { chargingOption: 'OFF', ...input }].map(toPorsche);
}
