import type { Readings } from './readings';

/** A compact format for the many samples saved in the browser. */
export type PowerSample = [seconds: number, powerKw: number, percent?: number];

export interface ChargeHistory {
  chargeSessions: ChargeSession[];
  /** Car ID, then start time in milliseconds. The two readings can arrive in either order. */
  chargeCurves: Record<string, Record<number, PowerSample[]>>;
}

export interface ChargeReport {
  vin: string;
  legacyId: string | null;
  added: ChargeSession[];
  curve: ReturnType<typeof parseChargeCurve>;
}

/** A past charge. Times are ISO texts with an offset. */
export interface ChargeSession {
  id: string;
  /** Car ID. Backups through version 6 used only the last six characters. */
  car?: string;
  start: string;
  end: string | null;
  plugIn?: string;
  plugOut?: string;
  startPercent: number | null;
  endPercent: number | null;
  /** Porsche's reported total, kept for comparison in Charging History. */
  energyKwh: number | null;
  averageKw: number | null;
  peakKw: number | null;
  /** Time with power, not the time with the cable plugged in */
  seconds: number | null;
  /** AC or DC */
  type: string | null;
  curve?: PowerSample[];
}

const numberOrNull = (value?: number) => (value !== undefined && Number.isFinite(value) ? value : null);

/** A curve belongs to the charge that started at this instant, regardless of the UTC offset. */
export function parseChargeCurve(value?: Readings['CHARGING_SESSION']) {
  const start = Date.parse(value?.startChargingDateTimeWithOffset ?? '');
  if (!Number.isFinite(start) || !Array.isArray(value?.timeBasedPowerCurve)) return null;

  const points = new Map<number, PowerSample>();
  for (const { durationSinceStartS: seconds, chargingPowerkW: kw, soc } of value.timeBasedPowerCurve) {
    if (!Number.isInteger(seconds) || seconds < 0 || !Number.isFinite(kw)) continue;
    const sample: PowerSample = [seconds, kw];
    if (soc != null && Number.isInteger(soc) && soc >= 0 && soc <= 100) sample.push(soc);
    points.set(seconds, sample);
  }
  if (points.size < 2) return null;
  return { start, samples: [...points.values()].sort(([a], [b]) => a - b) };
}

/** Turns the answer from Porsche into the sessions that the app saves. */
export function parseChargeSessions(value?: Readings['CHARGING_SESSION_HISTORY']): ChargeSession[] {
  return (value?.list || []).flatMap(session => {
    const start = session.startChargingDateTimeWithOffset;
    if (!start || Number.isNaN(Date.parse(start))) return [];
    return [{
      id: session.id || start,
      start,
      end: session.endChargingDateTimeWithOffset ?? null,
      plugIn: session.plugInDateTimeWithOffset ?? undefined,
      plugOut: session.plugOutDateTimeWithOffset ?? undefined,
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
  const byId = new Map([...saved, ...added].map(session => [`${session.car}:${session.id}`, session]));
  return [...byId.values()].sort((a, b) => Date.parse(b.start) - Date.parse(a.start));
}

/** Keep the latest curve while the car is still charging, even if the history only lists completed sessions. */
export function mergeChargeHistory(saved: ChargeHistory, { added, vin, legacyId, curve }: ChargeReport) {
  const previous = legacyId ? saved.chargeSessions.map(session => session.car === legacyId ? { ...session, car: vin } : session) : saved.chargeSessions;
  const chargeSessions = mergeSessions(previous, added);
  const { chargeCurves } = saved;
  if (!curve) return { chargeSessions, chargeCurves };

  const curves = { ...chargeCurves[vin] };
  const starts = new Set(chargeSessions.filter(session => session.car === vin).map(session => Date.parse(session.start)));
  for (const time of Object.keys(curves).map(Number)) {
    if (time < curve.start && !starts.has(time)) delete curves[time];
  }
  const oldSamples = curves[curve.start];
  if (!oldSamples || oldSamples.at(-1)![0] <= curve.samples.at(-1)![0]) {
    curves[curve.start] = curve.samples;
  }
  return { chargeSessions, chargeCurves: { ...chargeCurves, [vin]: curves } };
}
