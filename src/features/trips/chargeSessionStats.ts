import type { ChargeSession } from '../car/chargeSessions';

// AC charging reaches 22 kW at most, so a faster session without a type was DC
const MAX_AC_KW = 22;
const MIN_SESSIONS = 3;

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

/**
 * The AC charging sessions of the car. Their energy is what Porsche reports, which is taken to include the charging losses.
 * Null with fewer than 3 AC sessions.
 */
export function analyzeSessions(sessions: ChargeSession[]) {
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
    totalEnergy: energies.reduce((sum, energy) => sum + energy, 0)
  };
}

export type SessionAnalysis = NonNullable<ReturnType<typeof analyzeSessions>>;
