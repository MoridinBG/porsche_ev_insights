import { useState, type ReactNode } from 'react';
import type { Command, Seat } from '../../../../api/porsche/_types';
import { useTranslation } from '../../../shared/i18n';
import type { Units } from '../../../shared/units';
import { getChangeCheck } from '../carActions';
import type { AcceptedCommands } from '../readings';
import type { CarCommand } from '../useCarCommand';
import { getChargeTarget, type CarStatus } from '../vehicleStatus';
import { ActionButton } from './ActionButton';
import { CommandDialog } from './CommandDialog';
import { CommandMessage } from './CommandMessage';
import type { ValueAction } from './ValueButton';

const SEATS: Seat[] = ['frontLeft', 'frontRight', 'rearLeft', 'rearRight'];
const toC = (kelvin: number) => Math.round((kelvin - 273.15) * 2) / 2;
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** A finished command, or a form that asks for its options. */
type Action = { name: string; confirm: string; isRisky?: boolean } & (
  | { form?: undefined; command: Command }
  | { form: 'pin'; key: 'LOCK' | 'UNLOCK' }
  | { form: 'climate' | 'target' }
);

/** Actions that this car accepts. */
function getActions(commands: AcceptedCommands, status: CarStatus): Action[] {
  const climate = commands.REMOTE_CLIMATIZER_START;
  const honkModes = commands.HONK_FLASH?.supportedModes || [];
  const target = commands.CHARGING_SETTINGS_EDIT;
  const isCharging = status.chargingSummary?.status === 'CHARGING';
  // With HIDDEN, Porsche confirms these commands, but charging does not change (seen on a Panamera).
  // A Macan shows HIDDEN while it has no departure timer: it then always charges directly
  const hasDirectCharging = status.directCharging !== 'HIDDEN';
  const isClimateOn = status.climate && status.climate.status !== 'OFF';
  const canStopCharging = commands.CHARGING_STOP?.allowedInChargingStates?.includes(status.chargingSummary?.status ?? '');
  const batteryCare = commands.CHARGING_SETTINGS_BATTERYCAREMODE_EDIT && status.chargingSettings?.batteryCareMode;
  const plug = commands.CHARGING_SETTINGS_AUTOPLUG_EDIT && status.chargingSettings?.automaticPlugState;
  const actions: (Action | false | null | undefined)[] = [
    commands.LOCK && { name: 'lock', confirm: 'confirmLock', ...(commands.LOCK.requiresSpin ? { form: 'pin', key: 'LOCK' } : { command: { key: 'LOCK' } }) },
    commands.UNLOCK && { name: 'unlock', confirm: 'confirmUnlock', key: 'UNLOCK', form: 'pin', isRisky: true },
    climate && !isClimateOn && { name: 'climateStart', confirm: 'confirmClimateStart', form: 'climate' },
    commands.REMOTE_CLIMATIZER_STOP && isClimateOn && { name: 'climateStop', confirm: 'confirmClimateStop', command: { key: 'REMOTE_CLIMATIZER_STOP' } },
    commands.DIRECT_CHARGING_START && hasDirectCharging && !isCharging && { name: 'chargeStart', confirm: 'confirmChargeStart', command: { key: 'DIRECT_CHARGING_START' } },
    commands.DIRECT_CHARGING_STOP && hasDirectCharging && isCharging && { name: 'chargeStop', confirm: 'confirmChargeStop', command: { key: 'DIRECT_CHARGING_STOP' } },
    canStopCharging && { name: 'chargingStop', confirm: 'confirmChargingStop', command: { key: 'CHARGING_STOP' }, isRisky: true },
    target && { name: 'setTarget', confirm: 'confirmTarget', form: 'target' },
    batteryCare === true && { name: 'batteryCareOff', confirm: 'confirmBatteryCareOff', command: { key: 'CHARGING_SETTINGS_BATTERYCAREMODE_EDIT', options: { isOn: false } } },
    batteryCare === false && { name: 'batteryCareOn', confirm: 'confirmBatteryCareOn', command: { key: 'CHARGING_SETTINGS_BATTERYCAREMODE_EDIT', options: { isOn: true } } },
    plug === 'UNLOCK' && { name: 'plugReleaseOff', confirm: 'confirmPlugReleaseOff', command: { key: 'CHARGING_SETTINGS_AUTOPLUG_EDIT', options: { isOn: false } } },
    plug === 'LOCK' && { name: 'plugReleaseOn', confirm: 'confirmPlugReleaseOn', command: { key: 'CHARGING_SETTINGS_AUTOPLUG_EDIT', options: { isOn: true } } },
    honkModes.includes('FLASH') && { name: 'flash', confirm: 'confirmFlash', command: { key: 'HONK_FLASH', options: { mode: 'FLASH' } } },
    honkModes.includes('HONK_AND_FLASH') && { name: 'honk', confirm: 'confirmHonk', command: { key: 'HONK_FLASH', options: { mode: 'HONK_AND_FLASH' } } }
  ];
  return actions.filter(action => !!action);
}

interface ActionDialogProps {
  action: Action;
  commands: AcceptedCommands;
  status: CarStatus;
  units: Units;
  darkMode: boolean;
  onCancel: () => void;
  onSend: (command: Command) => void;
}

/** Confirmation with the options of the action. The PIN exists only while this dialog is open. */
function ActionDialog({ action, commands, status, units, darkMode, onCancel, onSend }: ActionDialogProps) {
  const { t } = useTranslation();
  const climate = commands.REMOTE_CLIMATIZER_START || {};
  const minC = toC(climate.minTemperature ?? 289.15);
  const maxC = toC(climate.maxTemperature ?? 302.65);
  const seats = SEATS.filter(seat => climate.climateZonesAvailable?.[seat]);
  const minTarget = commands.CHARGING_SETTINGS_EDIT?.minSoc ?? 50;
  const maxTarget = commands.CHARGING_SETTINGS_EDIT?.maxSoc ?? 100;

  const [pin, setPin] = useState('');
  const [targetC, setTargetC] = useState(clamp(status.climate?.targetC ?? toC(climate.defaultTemperature ?? 294.15), minC, maxC));
  const [chosenSeats, setChosenSeats] = useState(seats.filter(seat => status.climate?.seats.includes(seat))); // As the car used them last
  const [targetSoc, setTargetSoc] = useState(clamp(getChargeTarget(status.chargingSummary, status.chargingSettings) ?? 80, minTarget, maxTarget));

  const getCommand = (): Command => {
    switch (action.form) {
      case 'pin': return { key: action.key, pin };
      case 'climate': return { key: 'REMOTE_CLIMATIZER_START', options: { targetC, seats: chosenSeats } };
      case 'target': return { key: 'CHARGING_SETTINGS_EDIT', options: { targetSoc } };
      default: return action.command;
    }
  };

  const labelClass = `block text-sm mb-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`;

  return (
    <CommandDialog
      title={t(`myCar.${action.name}`)} text={t(`myCar.${action.confirm}`)} isRisky={action.isRisky} focusCancel={action.form !== 'pin'}
      darkMode={darkMode} onCancel={onCancel} onSubmit={() => onSend(getCommand())}
    >
      {action.form === 'pin' && (
        <label className={labelClass}>
          {t('myCar.pin')}
          <input
            type="password" inputMode="numeric" autoComplete="off" pattern="\d{4}" maxLength={4} required autoFocus
            value={pin} onChange={event => setPin(event.target.value.replace(/\D/g, ''))}
            className={`mt-1 w-full px-3 py-2 rounded-lg border tracking-widest ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`}
          />
          <span className="block text-xs mt-1 text-zinc-500">{t('myCar.pinHint')}</span>
        </label>
      )}

      {action.form === 'climate' && (
        <>
          <label className={labelClass}>
            {t('myCar.temperature')}: <strong>{units.temp(targetC)}</strong>
            <input type="range" min={minC} max={maxC} step={0.5} value={targetC} onChange={event => setTargetC(Number(event.target.value))} className="w-full mt-1 accent-sky-500" />
          </label>
          {seats.length > 0 && (
            <fieldset className="mb-2">
              <legend className={labelClass}>{t('myCar.heatedSeats')}</legend>
              <div className="grid grid-cols-2 gap-2">
                {seats.map(seat => (
                  <label key={seat} className={`flex items-center gap-2 text-sm ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    <input
                      type="checkbox" className="accent-sky-500" checked={chosenSeats.includes(seat)}
                      onChange={event => setChosenSeats(prev => event.target.checked ? [...prev, seat] : prev.filter(s => s !== seat))}
                    />
                    {t(`myCar.seats.${seat}`)}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
        </>
      )}

      {action.form === 'target' && (
        <label className={labelClass}>
          {t('myCar.chargeTarget')}: <strong>{targetSoc}%</strong>
          <input type="range" min={minTarget} max={maxTarget} step={1} value={targetSoc} onChange={event => setTargetSoc(Number(event.target.value))} className="w-full mt-1 accent-sky-500" />
        </label>
      )}
    </CommandDialog>
  );
}

/** Gives the first of these actions that the car accepts now. */
export type FindAction = (...names: string[]) => ValueAction | undefined;

interface CarActionsProps {
  /** Actions with a button, see carActions.ts */
  names: string[];
  /** Actions that children shows as a value that opens the dialog */
  valueNames?: string[];
  children?: (find: FindAction) => ReactNode;
  commands: AcceptedCommands;
  command: CarCommand;
  status: CarStatus;
  units: Units;
  darkMode: boolean;
}

/** Some of the remote commands, and the result of the last one. Every command needs a confirmation. */
export function CarActions({ names, valueNames = [], children, commands, command, status, units, darkMode }: CarActionsProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState<Action | null>(null);
  const accepted = getActions(commands, status);
  const actions = accepted.filter(action => names.includes(action.name));
  const { last, isBusy, send } = command;
  const message = last && [...names, ...valueNames].includes(last.name) ? last : null;
  const find: FindAction = (...wanted) => {
    const action = accepted.find(({ name }) => wanted.includes(name) && valueNames.includes(name));
    return action && { title: t(`myCar.${action.name}`), onClick: () => setOpen(action), disabled: isBusy };
  };
  if (actions.length === 0 && !message && !children) return null;

  return (
    <div>
      {children?.(find)}
      {actions.length > 0 && (
        <div className={`flex flex-wrap gap-2 ${children ? 'mt-4' : ''}`}>
          {actions.map(action => <ActionButton key={action.name} darkMode={darkMode} onClick={() => setOpen(action)} disabled={isBusy}>{t(`myCar.${action.name}`)}</ActionButton>)}
        </div>
      )}
      <CommandMessage last={message} darkMode={darkMode} />
      {open && (
        <ActionDialog
          action={open} commands={commands} status={status} units={units} darkMode={darkMode}
          onCancel={() => setOpen(null)}
          onSend={content => { setOpen(null); send(open.name, content, getChangeCheck(content)); }}
        />
      )}
    </div>
  );
}
