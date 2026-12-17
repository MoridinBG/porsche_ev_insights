import { useCallback, useState } from 'react';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { processUploadedData } from '../services/dataProcessor';
import { safeStorage } from '../utils/storage';
import { mergeTrips, reviveConnectDates } from '../utils/tripSync';

const EMPTY = { start: [], charge: [] };
const CHARGE_DEDUPE_KEY = 'taycan_charge_dedupe_v1';

const reviveRows = raw => ({ start: reviveConnectDates(raw?.start), charge: reviveConnectDates(raw?.charge) });

/** Trips saved in the browser. Read this after a download, because the user may have imported data meanwhile. */
export const readSavedRows = () => reviveRows(safeStorage.get(STORAGE_KEYS.RAW_DATA));

function loadSavedData() {
  let data = safeStorage.get(STORAGE_KEYS.DATA);
  let raw = safeStorage.get(STORAGE_KEYS.RAW_DATA);

  // One-time repair: older versions saved the same charge cycles several times
  if (raw?.charge?.length > 0 && !safeStorage.get(CHARGE_DEDUPE_KEY)) {
    const deduped = mergeTrips([], raw.charge).merged;
    if (deduped.length < raw.charge.length) {
      raw = { ...raw, charge: deduped };
      safeStorage.set(STORAGE_KEYS.RAW_DATA, raw);
      if (raw.start?.length > 0) {
        data = processUploadedData(raw.start, raw.charge);
        safeStorage.set(STORAGE_KEYS.DATA, data);
      }
    }
    safeStorage.set(CHARGE_DEDUPE_KEY, true);
  }
  return { appData: data, rawData: reviveRows(raw), vehicleModel: safeStorage.get(STORAGE_KEYS.VEHICLE_MODEL) };
}

/**
 * Trips and what is calculated from them, saved in the browser.
 * rawData holds the imported rows, for later merges. appData holds the totals that the tabs show.
 */
export function useTripData() {
  const [{ appData, rawData, vehicleModel }, setState] = useState(loadSavedData);

  const saveTrips = useCallback((start, charge) => {
    const raw = { start, charge };
    const data = processUploadedData(start, charge);
    safeStorage.set(STORAGE_KEYS.RAW_DATA, raw);
    safeStorage.set(STORAGE_KEYS.DATA, data);
    setState(prev => ({ ...prev, appData: data, rawData: raw }));
  }, []);

  const saveVehicleModel = useCallback(model => {
    safeStorage.set(STORAGE_KEYS.VEHICLE_MODEL, model);
    setState(prev => ({ ...prev, vehicleModel: model }));
  }, []);

  /** Puts back the parts that a backup contains, without calculating them again. */
  const restoreTrips = useCallback((data, raw) => {
    if (data) safeStorage.set(STORAGE_KEYS.DATA, data);
    if (raw) safeStorage.set(STORAGE_KEYS.RAW_DATA, raw);
    setState(prev => ({ ...prev, appData: data || prev.appData, rawData: raw ? reviveRows(raw) : prev.rawData }));
  }, []);

  const clearTrips = useCallback(() => {
    for (const key of [STORAGE_KEYS.DATA, STORAGE_KEYS.RAW_DATA, STORAGE_KEYS.VEHICLE_MODEL]) safeStorage.remove(key);
    setState({ appData: null, rawData: EMPTY, vehicleModel: null });
  }, []);

  return { appData, rawData, vehicleModel, saveTrips, saveVehicleModel, restoreTrips, clearTrips };
}
