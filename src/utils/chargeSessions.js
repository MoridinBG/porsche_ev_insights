/** Past charges of the car. Times are ISO texts with an offset. */

const numberOrNull = value => (Number.isFinite(value) ? value : null);

/** Turns the answer from Porsche into the sessions that the app saves. */
export function parseChargeSessions(value) {
  return (value?.list || [])
    .filter(session => Number.isFinite(Date.parse(session.startChargingDateTimeWithOffset)))
    .map(session => ({
      id: session.id || session.startChargingDateTimeWithOffset,
      start: session.startChargingDateTimeWithOffset,
      end: session.endChargingDateTimeWithOffset ?? null,
      startPercent: numberOrNull(session.startSoC),
      endPercent: numberOrNull(session.endSoC),
      energyKwh: numberOrNull(session.totalChargedEnergykWh),
      averageKw: numberOrNull(session.averageChargingPowerkW),
      peakKw: numberOrNull(session.peakChargingPowerkW),
      seconds: numberOrNull(session.netDurationS), // Time with power, not the time with the cable plugged in
      type: session.chargeType ?? null // AC or DC
    }));
}

/** Adds sessions to the saved ones, newest first. A session that is already saved gets the new values. */
export function mergeSessions(saved, added) {
  if (added.length === 0) return saved;
  const byId = new Map([...saved, ...added].map(session => [session.id, session]));
  return [...byId.values()].sort((a, b) => Date.parse(b.start) - Date.parse(a.start));
}
