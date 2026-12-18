import type { ChargeSession } from '../car/chargeSessions';
import type { Preferences } from '../settings/preferences';

// AC charging reaches 22 kW at most, so a faster session without a type was DC
const MAX_AC_KW = 22;
const MIN_SESSIONS = 3;
// A session that charged for less of its time paused, so its power was not even
const MIN_CHARGING_SHARE = 0.8;

type CompleteSession = ChargeSession & { end: string; energyKwh: number };

const getPower = ({ averageKw, energyKwh, seconds }: ChargeSession) => averageKw ?? (energyKwh !== null && seconds ? energyKwh / (seconds / 3600) : null);

function isAc(session: ChargeSession) {
  if (session.type !== null) return session.type === 'AC';
  const power = getPower(session);
  return power !== null && power <= MAX_AC_KW;
}

const isComplete = (session: ChargeSession): session is CompleteSession => session.end !== null && session.energyKwh !== null;

function median(values: number[]) {
  const sorted = values.toSorted((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

/** Milliseconds of [start, end] inside the daily window, in local time. A window whose start is after its end wraps past midnight. */
function overlapWithWindow(start: number, end: number, windowStart: string, windowEnd: string) {
  const [from, to] = [toMinutes(windowStart), toMinutes(windowEnd)];
  const day = new Date(start);
  day.setHours(0, 0, 0, 0);
  day.setDate(day.getDate() - 1); // A wrapping window of the day before can reach into the start day
  let overlap = 0;
  while (day.getTime() <= end) {
    const windowStartTime = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, from).getTime();
    const windowEndTime = new Date(day.getFullYear(), day.getMonth(), day.getDate() + (to <= from ? 1 : 0), 0, to).getTime();
    overlap += Math.max(0, Math.min(end, windowEndTime) - Math.max(start, windowStartTime));
    day.setDate(day.getDate() + 1);
  }
  return overlap;
}

/** Cost of the sessions with the off-peak tariff, taking the power as even during each session. Null without a usable session. */
function estimateOffPeak(sessions: CompleteSession[], { electricityPrice, offPeakPrice, offPeakStart, offPeakEnd }: Preferences) {
  const timed = sessions.flatMap(session => {
    const [start, end] = [Date.parse(session.start), Date.parse(session.end)];
    const span = end - start;
    const isEven = span > 0 && session.seconds !== null && session.seconds * 1000 >= MIN_CHARGING_SHARE * span;
    return isEven ? [{ energy: session.energyKwh, fraction: overlapWithWindow(start, end, offPeakStart, offPeakEnd) / span }] : [];
  });
  if (timed.length === 0) return null;
  const energy = timed.reduce((sum, session) => sum + session.energy, 0);
  const offPeakEnergy = timed.reduce((sum, { energy, fraction }) => sum + energy * fraction, 0);
  const estimatedCost = offPeakEnergy * offPeakPrice + (energy - offPeakEnergy) * electricityPrice;
  const allOffPeakCost = energy * offPeakPrice;
  return {
    count: timed.length,
    /** Sessions that paused, left out of the estimate */
    leftOut: sessions.length - timed.length,
    /** Fraction of the kWh */
    share: energy > 0 ? offPeakEnergy / energy : 0,
    estimatedCost,
    allOffPeakCost,
    potentialSaving: estimatedCost - allOffPeakCost
  };
}

/**
 * The AC charging sessions of the car. Their energy is what Porsche reports, which is taken to include the charging losses. Trip costs
 * keep the configured price; the off-peak result is a separate estimate.
 * Null with fewer than 3 AC sessions.
 */
export function analyzeSessions(sessions: ChargeSession[], preferences: Preferences) {
  const kept = sessions.filter(isComplete).filter(isAc);
  if (kept.length < MIN_SESSIONS) return null;
  const energies = kept.map(({ energyKwh }) => energyKwh);
  return {
    count: kept.length,
    /** Sessions without a type, counted as AC by their power */
    inferredCount: kept.filter(({ type }) => type === null).length,
    since: new Date(Math.min(...kept.map(({ start }) => Date.parse(start)))),
    /** kWh */
    medianEnergy: median(energies),
    totalEnergy: energies.reduce((sum, energy) => sum + energy, 0),
    /** With the off-peak tariff, when it is enabled */
    offPeak: preferences.offPeakEnabled ? estimateOffPeak(kept, preferences) : null
  };
}

export type SessionAnalysis = NonNullable<ReturnType<typeof analyzeSessions>>;
