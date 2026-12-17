import { useCallback, useRef, useState } from 'react';
import { getCommandProgress, getVehicleStatus, sendCommand } from '../services/porscheConnect';
import { parseVehicleStatus } from '../utils/vehicleStatus';

const CHECK_EVERY_MS = 3000;
const MAX_CHECKS = 40; // 2 minutes

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Sends one command and waits for the car. It never sends the command twice.
 * Returns 'done', 'failed', 'rejected' (wrong PIN), 'not_allowed' or 'unknown' (the car may still do it).
 */
export async function runCommand(vin, command, pause = wait) {
  let progress;
  try {
    progress = await sendCommand(vin, command);
  } catch (error) {
    if (error.message === 'UNLOCK_REJECTED') return 'rejected';
    if (error.status === 403) return 'not_allowed';
    // After a lost connection or a server error, nobody knows if the command reached Porsche
    return error instanceof TypeError || error.status >= 500 ? 'unknown' : 'failed';
  }
  const { id } = progress;
  for (let check = 0; check <= MAX_CHECKS; check++) {
    if (progress?.result === 'PERFORMED') return 'done';
    if (progress?.result === 'ERROR') return 'failed';
    if (!id || check === MAX_CHECKS) break;
    await pause(CHECK_EVERY_MS);
    progress = await getCommandProgress(vin, id).catch(() => null); // One failed check does not stop the wait
  }
  return 'unknown';
}

/** Remote control. Only one command runs at a time. last is { vin, name, state }. */
export function useCarCommand(vin, onStatus) {
  const [last, setLast] = useState(null);
  const running = useRef(false);

  const send = useCallback(async (name, command) => {
    if (!vin || running.current) return;
    running.current = true;
    setLast({ vin, name, state: 'sending' });
    try {
      const state = await runCommand(vin, command);
      const status = await getVehicleStatus(vin).catch(() => null);
      if (status) onStatus(vin, parseVehicleStatus(status));
      setLast({ vin, name, state });
    } finally {
      running.current = false;
    }
  }, [vin, onStatus]);

  return { send, last: last?.vin === vin ? last : null, isBusy: last?.state === 'sending' };
}
