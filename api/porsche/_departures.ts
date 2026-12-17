/**
 * Changes to the departure timers. Porsche accepts only the complete list, so each change starts from the
 * list that the car has now. Format: My Porsche for iOS 21.26.48, and ha-porscheconnect pull request 475.
 */
import type { DepartureChange, DepartureInput, Weekday } from './_types.ts';

/** A departure as Porsche reports it. Fields that are not here stay as they are. */
type Departure = Record<string, unknown> & { id?: number; repeatOn?: string[] };

const DAYS: Weekday[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
const DEFAULT_MAX = 5;
// Porsche reports more fields, but refuses the list when they are sent back
const FIELDS = ['id', 'isEnabled', 'triggerDateTimeWithOffset', 'repeatOn', 'chargingOption', 'preferredChargingTimes', 'circle', 'isClimatizationEnabled'];
const WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/;

// Cars leave repeatOn out for a departure without repetition, but the My Porsche app always sends it
const toPorsche = (departure: Departure): Departure => ({
  ...Object.fromEntries(FIELDS.filter(name => departure[name] != null).map(name => [name, departure[name]])),
  repeatOn: departure.repeatOn ?? []
});
const toUtc = (trigger: string) => new Date(trigger).toISOString().replace('.000Z', 'Z'); // As the My Porsche app sends it

/** Only the fields that the app can change, or null when one is invalid. */
function readInput({ trigger = '', repeatOn, isEnabled, isClimatizationEnabled }: Partial<DepartureInput>) {
  const isValid = WITH_OFFSET.test(trigger) && Number.isFinite(Date.parse(trigger))
    && Array.isArray(repeatOn) && repeatOn.every(day => DAYS.includes(day))
    && typeof isEnabled === 'boolean' && typeof isClimatizationEnabled === 'boolean';
  return isValid ? {
    triggerDateTimeWithOffset: toUtc(trigger), repeatOn: DAYS.filter(day => repeatOn.includes(day)), isEnabled, isClimatizationEnabled
  } : null;
}

/**
 * @param list - The departures that the car has now
 * @param max - How many departures the car can have
 * @returns The complete new list, or null when the change is not possible
 */
export function changeDepartures(list: Departure[], change: Partial<DepartureChange> | null | undefined, max = DEFAULT_MAX): Departure[] | null {
  const { remove, ...values }: Partial<DepartureInput> & { remove?: number } = change ?? {};
  const id = remove ?? values.id;
  if (id !== undefined && !list.some(departure => departure.id === id)) return null;
  if (remove !== undefined) return list.filter(departure => departure.id !== id).map(toPorsche);

  const input = readInput(values);
  if (!input) return null;
  // Charging times and the place stay as they were
  if (id !== undefined) return list.map(departure => toPorsche(departure.id === id ? { ...departure, ...input } : departure));

  if (list.length >= max) return null;
  // Without an id: Porsche confirmed a new departure with an id of our own, but the car did not add it
  return [...list, { chargingOption: 'OFF', ...input }].map(toPorsche);
}
