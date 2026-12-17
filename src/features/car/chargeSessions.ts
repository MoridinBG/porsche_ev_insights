import type { Readings } from './readings';

/** A past charge. Times are ISO texts with an offset. */
export interface ChargeSession {
  id: string;
  /** The last 6 characters of the VIN, because backups contain the charges */
  car?: string;
  start: string;
  end: string | null;
  startPercent: number | null;
  endPercent: number | null;
  energyKwh: number | null;
  averageKw: number | null;
  peakKw: number | null;
  /** Time with power, not the time with the cable plugged in */
  seconds: number | null;
  /** AC or DC */
  type: string | null;
}

const numberOrNull = (value?: number) => (value !== undefined && Number.isFinite(value) ? value : null);

/** Turns the answer from Porsche into the sessions that the app saves. */
export function parseChargeSessions(value?: Readings['CHARGING_SESSION_HISTORY']): ChargeSession[] {
  return (value?.list || []).flatMap(session => {
    const start = session.startChargingDateTimeWithOffset;
    if (!start || Number.isNaN(Date.parse(start))) return [];
    return [{
      id: session.id || start,
      start,
      end: session.endChargingDateTimeWithOffset ?? null,
      startPercent: numberOrNull(session.startSoC),
      endPercent: numberOrNull(session.endSoC),
      energyKwh: numberOrNull(session.totalChargedEnergykWh),
      averageKw: numberOrNull(session.averageChargingPowerkW),
      peakKw: numberOrNull(session.peakChargingPowerkW),
      seconds: numberOrNull(session.netDurationS),
      type: session.chargeType ?? null
    }];
  });
}

/** Adds sessions to the saved ones, newest first. A session that is already saved gets the new values. */
export function mergeSessions(saved: ChargeSession[], added: ChargeSession[]) {
  if (added.length === 0) return saved;
  const byId = new Map([...saved, ...added].map(session => [session.id, session]));
  return [...byId.values()].sort((a, b) => Date.parse(b.start) - Date.parse(a.start));
}
