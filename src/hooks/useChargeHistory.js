import { useCallback, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { mergeSessions } from '../utils/chargeSessions';
import { safeStorage } from '../utils/storage';

const NONE = [];
const readSessions = () => safeStorage.get(STORAGE_KEYS.CHARGE_HISTORY) || NONE;

/** Adds sessions to the saved ones. It reads them again first, because they can belong to several cars. */
function saveSessions(added) {
  const sessions = mergeSessions(readSessions(), added);
  if (sessions.length > 0) safeStorage.set(STORAGE_KEYS.CHARGE_HISTORY, sessions);
  return sessions;
}

/**
 * Past charges: the saved ones plus those that the car reports now.
 * Backups contain them, so each session has only the end of the VIN.
 */
export function useChargeHistory(liveData) {
  const [saved, setSaved] = useState(readSessions);
  const car = liveData?.vehicle.vin.slice(-6);
  const chargeSessions = liveData?.status?.chargeSessions;
  const reported = useMemo(() => (chargeSessions || NONE).map(session => ({ ...session, car })), [chargeSessions, car]);

  // A new report can come from another car, so also load what was saved since the start
  const [lastReported, setLastReported] = useState(reported);
  if (reported !== lastReported) {
    setLastReported(reported);
    setSaved(readSessions());
  }
  useEffect(() => { saveSessions(reported); }, [reported]);

  const carSessions = useMemo(() => mergeSessions(saved, reported).filter(session => session.car === car), [saved, reported, car]);
  const addSessions = useCallback(added => setSaved(saveSessions(added)), []);
  const clearSessions = useCallback(() => {
    safeStorage.remove(STORAGE_KEYS.CHARGE_HISTORY);
    setSaved(NONE);
  }, []);

  return { carSessions, readSessions, addSessions, clearSessions };
}
