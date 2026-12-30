import { useEffect, useMemo, useState } from 'react';
import { readJson, removeSaved, saveJson } from '../../shared/storage';
import { STORAGE_KEYS } from '../../shared/storageKeys';
import { mergeChargeHistory, type ChargeHistory, type ChargeReport, type ChargeSession } from './chargeSessions';
import type { Cars } from './useCars';
import type { CarStatus } from './vehicleStatus';

const NONE: ChargeSession[] = [];
const readHistory = (): ChargeHistory => ({
  chargeSessions: readJson<ChargeSession[]>(STORAGE_KEYS.CHARGE_HISTORY) ?? NONE,
  chargeCurves: readJson<ChargeHistory['chargeCurves']>(STORAGE_KEYS.CHARGE_CURVES) ?? {}
});

/** Adds sessions to the saved ones. It reads them again first, because they can belong to several cars. */
function saveSessions(report: ChargeReport) {
  const history = mergeChargeHistory(readHistory(), report);
  if (report.added.length > 0) saveJson(STORAGE_KEYS.CHARGE_HISTORY, history.chargeSessions);
  if (report.curve) saveJson(STORAGE_KEYS.CHARGE_CURVES, history.chargeCurves);
  return history;
}

/** Past charges of a car: the saved ones plus those that the car reports now. */
export function useChargeHistory({ cars, currentCar }: Cars, status?: CarStatus) {
  const [saved, setSaved] = useState(readHistory);
  const vin = currentCar?.id ?? '';
  const suffix = vin.slice(-6);
  const legacyId = vin.length > 6 && cars.filter(car => car.id.endsWith(suffix)).length === 1 ? suffix : null;
  const current = useMemo(() => ({
    vin, legacyId,
    added: (status?.chargeSessions ?? NONE).map(session => ({ ...session, car: vin })),
    curve: status?.chargeCurve ?? null
  }), [status, vin, legacyId]);
  // The shown sessions keep what each report added, because the next report of the car may leave older sessions out
  const history = useMemo(() => mergeChargeHistory(saved, current), [saved, current]);
  const [lastReport, setLastReport] = useState(current);
  if (lastReport !== current) {
    setLastReport(current);
    setSaved(history);
  }
  useEffect(() => {
    if (current.added.length || current.curve) saveSessions(current);
  }, [current]);

  const sessions = useMemo(() => history.chargeSessions.filter(session => session.car === vin).map(session => ({
    ...session, curve: history.chargeCurves[vin]?.[Date.parse(session.start)]
  })), [history, vin]);

  return {
    sessions,
    readHistory,
    addSessions: (added: ChargeSession[]) => setSaved(saveSessions({ added, vin, legacyId, curve: null })),
    replaceSessions({ chargeSessions, chargeCurves }: ChargeHistory) {
      saveJson(STORAGE_KEYS.CHARGE_HISTORY, chargeSessions);
      saveJson(STORAGE_KEYS.CHARGE_CURVES, chargeCurves);
      setSaved({ chargeSessions, chargeCurves });
    },
    clearSessions() {
      removeSaved(STORAGE_KEYS.CHARGE_HISTORY);
      removeSaved(STORAGE_KEYS.CHARGE_CURVES);
      setSaved({ chargeSessions: NONE, chargeCurves: {} });
    }
  };
}
