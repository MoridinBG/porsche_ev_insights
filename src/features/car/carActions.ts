import type { Command } from '../../../api/porsche/_types';
import { getChargeTarget, type CarStatus } from './vehicleStatus';

/** Names of the actions in each part of My Car, see getActions in CarActions. */
export const QUICK_ACTIONS = ['lock', 'unlock', 'climateStart', 'climateStop', 'flash', 'honk'];
export const CHARGING_ACTIONS = ['chargeStart', 'chargeStop', 'chargingStop'];
/** These have no button of their own: the value in the list opens them. */
export const CHARGING_SETTINGS = ['setTarget', 'batteryCareOn', 'batteryCareOff', 'plugReleaseOn', 'plugReleaseOff'];

/** Whether the car shows the result of a command, for the commands whose result it reports. A value that the car does not send proves nothing. */
export function getChangeCheck(command: Command): ((status: CarStatus) => boolean) | undefined {
  const isUnknownOr = <T>(value: T | null | undefined, wanted: T) => value == null || value === wanted;
  switch (command.key) {
    case 'LOCK':
    case 'UNLOCK':
      return ({ lockState }) => isUnknownOr(lockState?.isLocked, command.key === 'LOCK');
    case 'CHARGING_SETTINGS_EDIT':
      return ({ chargingSummary, chargingSettings }) => isUnknownOr(getChargeTarget(chargingSummary, chargingSettings), command.options.targetSoc);
    case 'CHARGING_SETTINGS_BATTERYCAREMODE_EDIT':
      return ({ chargingSettings }) => isUnknownOr(chargingSettings?.batteryCareMode, command.options.isOn);
    case 'CHARGING_SETTINGS_AUTOPLUG_EDIT':
      return ({ chargingSettings }) => isUnknownOr(chargingSettings?.automaticPlugState, command.options.isOn ? 'UNLOCK' : 'LOCK');
    default:
      return undefined;
  }
}
