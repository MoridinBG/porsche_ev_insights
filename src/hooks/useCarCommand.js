import { useCallback, useRef, useState } from 'react';
import { getCommandProgress, getVehicleStatus, sendCommand } from '../services/porscheConnect';
import { parseVehicleStatus } from '../utils/vehicleStatus';

const CHECK_EVERY_MS = 3000;
const MAX_CHECKS = 40; // 2 minutes

const MAX_STATUS_READS = 4; // The status can be a few seconds behind the command

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Sends one command and waits for the car. It never sends the command twice.
 * Returns { state, cause, center }. cause is a code from Porsche, or missing. center is the answer to a breakdown call. state is 'done', 'failed', 'rejected' (wrong PIN), 'not_allowed' or 'unknown' (the car may still do it).
 */
export async function runCommand(vin, command, pause = wait) {
  let progress;
  try {
    progress = await sendCommand(vin, command);
  } catch (error) {
    if (error.message === 'PIN_REJECTED') return { state: 'rejected' };
    if (error.status === 403) return { state: 'not_allowed' };
    // After a lost connection or a server error, nobody knows if the command reached Porsche
    return { state: error instanceof TypeError || error.status >= 500 ? 'unknown' : 'failed' };
  }
  const { id } = progress;
  for (let check = 0; check <= MAX_CHECKS; check++) {
    if (progress?.result === 'ERROR') return { state: 'failed', cause: progress.cause };
    if (progress?.center) return { state: 'done', center: progress.center }; // Do not let a person in need wait for the rest
    if (progress?.result === 'PERFORMED') return { state: 'done' };
    if (!id || check === MAX_CHECKS) break;
    await pause(CHECK_EVERY_MS);
    progress = await getCommandProgress(vin, id).catch(() => null); // One failed check does not stop the wait
  }
  return { state: 'unknown' };
}

/**
 * Reads the car until it shows the change. Without isVisible, it reads once.
 * @returns {Promise<{ status: object | null, isShown: boolean }>}
 */
async function readStatus(vin, isVisible = () => true) {
  let status = null;
  for (let read = 0; read < MAX_STATUS_READS; read++) {
    if (read > 0) await wait(CHECK_EVERY_MS);
    const response = await getVehicleStatus(vin).catch(() => null);
    if (response) status = parseVehicleStatus(response);
    if (status && isVisible(status)) return { status, isShown: true };
  }
  return { status, isShown: false };
}

/** Remote control. Only one command runs at a time. last is { vin, name, state, cause, center }. */
export function useCarCommand(vin, onStatus) {
  const [last, setLast] = useState(null);
  const running = useRef(false);

  const send = useCallback(async (name, command, isVisible) => {
    if (!vin || running.current) return;
    running.current = true;
    setLast({ vin, name, state: 'sending' });
    try {
      const { state, cause, center } = await runCommand(vin, command);
      const { status, isShown } = await readStatus(vin, state === 'done' ? isVisible : undefined);
      if (status) onStatus(vin, status);
      setLast({ vin, name, state: state === 'done' && isVisible && !isShown ? 'not_shown' : state, cause, center });
    } finally {
      running.current = false;
    }
  }, [vin, onStatus]);

  return { send, last: last?.vin === vin ? last : null, isBusy: last?.state === 'sending' };
}
