import { useEffect, useMemo, useState } from 'react';
import { readJson, removeSaved, saveJson } from '../../shared/storage';
import { STORAGE_KEYS } from '../../shared/storageKeys';
import { mergeSessions, type ChargeSession } from './chargeSessions';

const NONE: ChargeSession[] = [];
const readSessions = () => readJson<ChargeSession[]>(STORAGE_KEYS.CHARGE_HISTORY) ?? NONE;

/** Adds sessions to the saved ones. It reads them again first, because they can belong to several cars. */
function saveSessions(added: ChargeSession[]) {
  const sessions = mergeSessions(readSessions(), added);
  if (added.length > 0) saveJson(STORAGE_KEYS.CHARGE_HISTORY, sessions);
  return sessions;
}

/** Past charges of a car: the saved ones plus those that the car reports now. */
export function useChargeHistory(vin: string, reported = NONE) {
  const [saved, setSaved] = useState(readSessions);
  const car = vin.slice(-6);
  const current = useMemo(() => reported.map(session => ({ ...session, car })), [reported, car]);
  // The shown sessions keep what each report added, because the next report of the car may leave older sessions out
  const [lastReport, setLastReport] = useState(current);
  if (lastReport !== current) {
    setLastReport(current);
    setSaved(previous => mergeSessions(previous, current));
  }
  useEffect(() => { saveSessions(current); }, [current]);

  const sessions = useMemo(() => mergeSessions(saved, current).filter(session => session.car === car), [saved, current, car]);

  return {
    sessions,
    readSessions,
    addSessions: (added: ChargeSession[]) => setSaved(saveSessions(added)),
    replaceSessions(sessions: ChargeSession[]) {
      saveJson(STORAGE_KEYS.CHARGE_HISTORY, sessions);
      setSaved(sessions);
    },
    clearSessions() {
      removeSaved(STORAGE_KEYS.CHARGE_HISTORY);
      setSaved(NONE);
    }
  };
}
