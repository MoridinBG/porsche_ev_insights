import { useCallback, useState } from 'react';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { getVehicleStatus, wakeVehicle } from '../services/porscheConnect';
import { safeStorage } from '../utils/storage';
import { parseVehicleStatus } from '../utils/vehicleStatus';

export const WAKE_INTERVAL_MS = 10 * 60 * 1000; // Waking the car often drains its 12 V battery
const CHECK_EVERY_MS = 10 * 1000;
const MAX_CHECKS = 6;

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Wakes the car, then waits until Porsche has newer values than before.
 * Returns the new status, or null when the car did not answer in time.
 */
export async function fetchCurrentStatus(vin, previousTime, pause = wait) {
  let status = parseVehicleStatus(await wakeVehicle(vin));
  for (let check = 0; !(status.reportTime > (previousTime ?? 0)); check++) {
    if (check === MAX_CHECKS) return null;
    await pause(CHECK_EVERY_MS);
    status = parseVehicleStatus(await getVehicleStatus(vin));
  }
  return status;
}

/** Refresh button of the My Car tab. state is 'waking', 'no_answer', 'failed' or null. */
export function useCarWake(liveData, onStatus) {
  const vin = liveData?.vehicle.vin;
  const reportTime = liveData?.status.reportTime;
  const [wakes, setWakes] = useState(() => safeStorage.get(STORAGE_KEYS.LAST_WAKE) || {});
  const [progress, setProgress] = useState({});

  const wakeCar = useCallback(async () => {
    const saved = safeStorage.get(STORAGE_KEYS.LAST_WAKE) || {}; // Another browser tab may have woken the car
    if (Date.now() - (saved[vin] || 0) < WAKE_INTERVAL_MS) { setWakes(saved); return; }
    const updated = { ...saved, [vin]: Date.now() };
    safeStorage.set(STORAGE_KEYS.LAST_WAKE, updated);
    setWakes(updated);

    setProgress({ vin, state: 'waking' });
    let state = null;
    try {
      const status = await fetchCurrentStatus(vin, reportTime);
      if (status) onStatus(vin, status);
      else state = 'no_answer';
    } catch (error) {
      console.warn('Failed to wake the car:', error);
      state = 'failed';
    }
    setProgress({ vin, state });
  }, [vin, reportTime, onStatus]);

  return { wakeCar, state: progress.vin === vin ? progress.state : null, nextWakeTime: (wakes[vin] || 0) + WAKE_INTERVAL_MS };
}
