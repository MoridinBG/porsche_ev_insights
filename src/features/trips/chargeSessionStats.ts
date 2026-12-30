import type { ChargeSession } from '../car/chargeSessions';
import type { Preferences } from '../settings/preferences';

// AC charging reaches 22 kW at most, so a faster session without a type was DC
const MAX_AC_KW = 22;
const MIN_SESSIONS = 3;

type CompleteSession = { start: string; end: string; seconds: number; energy: number };

/** kWh during active charging. Porsche's reported total can exceed peak power times net charging time. */
export function sessionEnergy({ averageKw, seconds }: ChargeSession) {
  if (averageKw == null || seconds == null || averageKw < 0 || seconds < 0) return null;
  return averageKw * seconds / 3600;
}

function isAc({ type, averageKw }: ChargeSession) {
  return type === 'AC' || (type === null && averageKw != null && averageKw <= MAX_AC_KW);
}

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

/**
 * Cost of the sessions with the off-peak tariff. Porsche reports when charging started and how long it had power, but not its pauses, so
 * each session is taken to charge at even power from its start for its net time. Null without a session that charged.
 */
function estimateOffPeak(sessions: CompleteSession[], { electricityPrice, offPeakPrice, offPeakStart, offPeakEnd }: Preferences) {
  const timed = sessions.flatMap(session => {
    const [start, end] = [Date.parse(session.start), Date.parse(session.end)];
    const chargingEnd = Math.min(end, start + session.seconds * 1000);
    const span = chargingEnd - start;
    return span > 0 ? [{ energy: session.energy, fraction: overlapWithWindow(start, chargingEnd, offPeakStart, offPeakEnd) / span }] : [];
  });
  if (timed.length === 0) return null;
  const energy = timed.reduce((sum, session) => sum + session.energy, 0);
  const offPeakEnergy = timed.reduce((sum, { energy, fraction }) => sum + energy * fraction, 0);
  const estimatedCost = offPeakEnergy * offPeakPrice + (energy - offPeakEnergy) * electricityPrice;
  const allOffPeakCost = energy * offPeakPrice;
  return {
    /** Fraction of the kWh */
    share: energy > 0 ? offPeakEnergy / energy : 0,
    estimatedCost,
    allOffPeakCost,
    potentialSaving: estimatedCost - allOffPeakCost
  };
}

/** The AC statistics need at least 3 completed sessions with average power and net charging time. */
export function analyzeSessions(sessions: ChargeSession[], preferences: Preferences) {
  const kept = sessions.filter(isAc).flatMap(session => {
    const { start, end, seconds, type } = session;
    const energy = sessionEnergy(session);
    return end != null && seconds != null && energy != null ? [{ start, end, seconds, type, energy }] : [];
  });
  if (kept.length < MIN_SESSIONS) return null;
  const energies = kept.map(({ energy }) => energy);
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
