import { useState } from 'react';
import type { Command, ServiceCenter } from '../../../api/porsche/_types';
import { wait } from '../../shared/wait';
import { RequestError } from '../connection/requests';
import { getCommandProgress, getStatus, sendCommand } from './carApi';
import { parseVehicleStatus, type CarStatus } from './vehicleStatus';

const CHECK_EVERY_MS = 3000;
const MAX_CHECKS = 40; // 2 minutes
const MAX_STATUS_READS = 4; // The status can be a few seconds behind the command

interface CommandResult {
  /** rejected is a wrong PIN. unknown means that the car may still do it. not_shown means that the status did not change. */
  state: 'done' | 'failed' | 'rejected' | 'not_allowed' | 'unknown' | 'not_shown';
  /** Code from Porsche */
  cause?: string | null;
  /** Answer to a breakdown call */
  center?: ServiceCenter;
}

export interface LastCommand extends Omit<CommandResult, 'state'> {
  name: string;
  state: CommandResult['state'] | 'sending';
}

export interface CarCommand {
  /** isVisible tells whether the status of the car shows the change. */
  send: (name: string, command: Command, isVisible?: (status: CarStatus) => boolean) => void;
  last: LastCommand | null;
  isBusy: boolean;
}

function getSendingProblem(error: unknown): CommandResult {
  // After a lost connection or a server error, nobody knows if the command reached Porsche
  if (!(error instanceof RequestError)) return { state: error instanceof TypeError ? 'unknown' : 'failed' };
  if (error.message === 'PIN_REJECTED') return { state: 'rejected' };
  if (error.status === 403) return { state: 'not_allowed' };
  return { state: error.status >= 500 ? 'unknown' : 'failed' };
}

/** Sends one command and waits for the car. */
async function runCommand(vin: string, command: Command): Promise<CommandResult> {
  let progress;
  try {
    progress = await sendCommand(vin, command);
  } catch (error) {
    return getSendingProblem(error);
  }
  const { id } = progress;
  for (let check = 0; check <= MAX_CHECKS; check++) {
    if (progress?.result === 'ERROR') return { state: 'failed', cause: progress.cause };
    if (progress?.center) return { state: 'done', center: progress.center }; // Do not let a person in need wait for the rest
    if (progress?.result === 'PERFORMED') return { state: 'done' };
    if (!id || check === MAX_CHECKS) break;
    await wait(CHECK_EVERY_MS);
    progress = await getCommandProgress(vin, id).catch(() => null); // One failed check does not stop the wait
  }
  return { state: 'unknown' };
}

/** Reads the car until it shows the change. */
async function readStatus(vin: string, isVisible: (status: CarStatus) => boolean) {
  let status: CarStatus | null = null;
  for (let read = 0; read < MAX_STATUS_READS; read++) {
    if (read > 0) await wait(CHECK_EVERY_MS);
    const response = await getStatus(vin).catch(() => null);
    if (response) status = parseVehicleStatus(response);
    if (status && isVisible(status)) return { status, isShown: true };
  }
  return { status, isShown: false };
}

/** Remote control of one car. Only one command runs at a time. */
export function useCarCommand(vin: string | undefined, onStatus: (vin: string, status: CarStatus) => void): CarCommand {
  const [last, setLast] = useState<LastCommand & { vin: string } | null>(null);
  const isBusy = last?.state === 'sending';

  const send: CarCommand['send'] = async (name, command, isVisible) => {
    if (!vin || isBusy) return;
    setLast({ vin, name, state: 'sending' });
    const result = await runCommand(vin, command);
    const { status, isShown } = await readStatus(vin, (result.state === 'done' && isVisible) || (() => true));
    if (status) onStatus(vin, status);
    setLast({ vin, name, ...result, ...(result.state === 'done' && isVisible && !isShown && { state: 'not_shown' }) });
  };

  return { send, last: last?.vin === vin ? last : null, isBusy };
}
