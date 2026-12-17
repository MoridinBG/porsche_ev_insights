import { useState } from 'react';
import { readJson, saveJson } from '../../shared/storage';
import { STORAGE_KEYS } from '../../shared/storageKeys';
import { wait } from '../../shared/wait';
import { getStatus, wakeVehicle } from './carApi';
import { parseVehicleStatus, type CarStatus } from './vehicleStatus';

export const WAKE_INTERVAL_MS = 10 * 60 * 1000; // Waking the car often drains its 12 V battery
const CHECK_EVERY_MS = 10 * 1000;
const MAX_CHECKS = 6;

type WakeTimes = Record<string, number>;

const readWakeTimes = () => readJson<WakeTimes>(STORAGE_KEYS.LAST_WAKE) ?? {};

export interface CarWake {
  wakeCar: () => void;
  state: 'waking' | 'no_answer' | 'failed' | null;
  nextWakeTime: number;
}

/** Wakes the car, then waits until Porsche has newer values than before. Returns null when the car did not answer in time. */
async function fetchCurrentStatus(vin: string, previousTime: number) {
  let status = parseVehicleStatus(await wakeVehicle(vin));
  for (let check = 0; (status.reportTime ?? 0) <= previousTime; check++) {
    if (check === MAX_CHECKS) return null;
    await wait(CHECK_EVERY_MS);
    status = parseVehicleStatus(await getStatus(vin));
  }
  return status;
}

/** Refresh button of the My Car tab. */
export function useCarWake(vin: string | undefined, reportTime: number | null, onStatus: (vin: string, status: CarStatus) => void): CarWake {
  const [wakeTimes, setWakeTimes] = useState(readWakeTimes);
  const [progress, setProgress] = useState<{ vin: string; state: CarWake['state'] } | null>(null);

  const wakeCar = async () => {
    if (!vin) return;
    const saved = readWakeTimes(); // Another browser tab may have woken the car
    if (Date.now() - (saved[vin] ?? 0) < WAKE_INTERVAL_MS) return setWakeTimes(saved);
    const updated = { ...saved, [vin]: Date.now() };
    saveJson(STORAGE_KEYS.LAST_WAKE, updated);
    setWakeTimes(updated);

    setProgress({ vin, state: 'waking' });
    let state: CarWake['state'] = null;
    try {
      const status = await fetchCurrentStatus(vin, reportTime ?? 0);
      if (status) onStatus(vin, status);
      else state = 'no_answer';
    } catch (error) {
      console.warn('Failed to wake the car:', error);
      state = 'failed';
    }
    setProgress({ vin, state });
  };

  return { wakeCar, state: progress?.vin === vin ? progress?.state ?? null : null, nextWakeTime: (wakeTimes[vin ?? ''] ?? 0) + WAKE_INTERVAL_MS };
}
