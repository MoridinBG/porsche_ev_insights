/** Departure timers. All times are in the time zone of the browser. */
import type { DepartureChange, Weekday } from '../../../api/porsche/_types';
import type { ReportedDeparture } from './readings';

export const WEEKDAYS: Weekday[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
/** Names of the actions, see useCarCommand. */
export const DEPARTURE_ACTIONS = ['departureAdd', 'departureEdit', 'departureDelete'];
export const DEFAULT_MAX_DAYS = 7; // How far ahead the first departure can be, when the car does not say

const two = (number: number) => String(number).padStart(2, '0');
export const toDateText = (date: Date) => `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** First and last day for a departure without repetition. */
export const getDateLimits = (now: Date, maxDays = DEFAULT_MAX_DAYS) => ({ min: toDateText(now), max: toDateText(addDays(now, maxDays)) });

function withOffset(date: Date) {
  const minutes = -date.getTimezoneOffset(); // For this date, so it includes summer time
  const size = Math.abs(minutes);
  return `${toDateText(date)}T${two(date.getHours())}:${two(date.getMinutes())}:00${minutes < 0 ? '-' : '+'}${two(Math.floor(size / 60))}:${two(size % 60)}`;
}

/** Next time of a departure, or null when it is in the past or too far ahead. date counts only without repetition. */
export function getTrigger({ time, repeatOn, date }: { time: string; repeatOn: Weekday[]; date: string }, now: Date, maxDays = DEFAULT_MAX_DAYS) {
  const [hours, minutes] = time.split(':').map(Number);
  const days = Array.from({ length: maxDays + 1 }, (_, i) => addDays(now, i));
  const isDay = (day: Date) => (repeatOn.length > 0 ? repeatOn.includes(WEEKDAYS[(day.getDay() + 6) % 7]) : toDateText(day) === date);
  const match = days
    .filter(isDay)
    .map(day => new Date(day.getFullYear(), day.getMonth(), day.getDate(), hours, minutes))
    .find(day => day > now && day.getTime() - now.getTime() <= maxDays * 864e5);
  return match ? withOffset(match) : null;
}

/**
 * Whether the list from the car contains the change. Porsche can confirm a change that the car does not show.
 */
export function isChangeVisible(list: ReportedDeparture[] | null, change: DepartureChange, countBefore: number) {
  if (!list) return false;
  if ('remove' in change) return !list.some(departure => departure.id === change.remove);
  if (change.id === undefined) return list.length > countBefore;
  const departure = list.find(({ id }) => id === change.id);
  return !!departure && Date.parse(departure.triggerDateTimeWithOffset ?? '') === Date.parse(change.trigger)
    && departure.isEnabled === change.isEnabled
    && departure.isClimatizationEnabled === change.isClimatizationEnabled
    && WEEKDAYS.every(day => (departure.repeatOn ?? []).includes(day) === change.repeatOn.includes(day));
}
