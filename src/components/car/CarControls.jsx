import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { InfoTip } from '../common/InfoTip';
import { DEPARTURE_ACTIONS } from '../../utils/departures';
import { ALARM_ACTIONS, DESTINATION_ACTIONS } from '../../utils/places';
import { getChargeTarget } from '../../utils/vehicleStatus';
import { CommandDialog } from './CommandDialog';
import { CommandMessage } from './CommandMessage';

const OTHER_CARDS = [...DEPARTURE_ACTIONS, ...DESTINATION_ACTIONS, ...ALARM_ACTIONS, 'breakdown']; // These show their own messages
const SEATS = ['frontLeft', 'frontRight', 'rearLeft', 'rearRight'];
const toC = kelvin => Math.round((kelvin - 273.15) * 2) / 2;
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/** Actions that this car accepts. Each has the command for Porsche, or a form for its options. */
function getActions(commands, status) {
  const climate = commands.REMOTE_CLIMATIZER_START;
  const honkModes = commands.HONK_FLASH?.supportedModes || [];
  const target = commands.CHARGING_SETTINGS_EDIT;
  const isCharging = status?.chargingSummary?.status === 'CHARGING';
  // With HIDDEN, Porsche confirms these commands, but charging does not change (seen on a Panamera).
  // A Macan shows HIDDEN while it has no departure timer: it then always charges directly
  const hasDirectCharging = status?.directCharging !== 'HIDDEN';
  const isClimateOn = status?.climate && status.climate.status !== 'OFF';
  const canStopCharging = commands.CHARGING_STOP?.allowedInChargingStates?.includes(status?.chargingSummary?.status);
  const batteryCare = commands.CHARGING_SETTINGS_BATTERYCAREMODE_EDIT && status?.chargingSettings?.batteryCareMode;
  const plug = commands.CHARGING_SETTINGS_AUTOPLUG_EDIT && status?.chargingSettings?.automaticPlugState;
  return [
    commands.LOCK && { name: 'lock', confirm: 'confirmLock', key: 'LOCK', form: commands.LOCK.requiresSpin ? 'pin' : undefined },
    commands.UNLOCK && { name: 'unlock', confirm: 'confirmUnlock', key: 'UNLOCK', form: 'pin', isRisky: true },
    climate && !isClimateOn && { name: 'climateStart', confirm: 'confirmClimateStart', key: 'REMOTE_CLIMATIZER_START', form: 'climate' },
    commands.REMOTE_CLIMATIZER_STOP && isClimateOn && { name: 'climateStop', confirm: 'confirmClimateStop', key: 'REMOTE_CLIMATIZER_STOP' },
    commands.DIRECT_CHARGING_START && hasDirectCharging && !isCharging && { name: 'chargeStart', confirm: 'confirmChargeStart', key: 'DIRECT_CHARGING_START' },
    commands.DIRECT_CHARGING_STOP && hasDirectCharging && isCharging && { name: 'chargeStop', confirm: 'confirmChargeStop', key: 'DIRECT_CHARGING_STOP' },
    canStopCharging && { name: 'chargingStop', confirm: 'confirmChargingStop', key: 'CHARGING_STOP', isRisky: true },
    target && { name: 'setTarget', confirm: 'confirmTarget', key: 'CHARGING_SETTINGS_EDIT', form: 'target' },
    batteryCare === true && { name: 'batteryCareOff', confirm: 'confirmBatteryCareOff', key: 'CHARGING_SETTINGS_BATTERYCAREMODE_EDIT', options: { isOn: false } },
    batteryCare === false && { name: 'batteryCareOn', confirm: 'confirmBatteryCareOn', key: 'CHARGING_SETTINGS_BATTERYCAREMODE_EDIT', options: { isOn: true } },
    plug === 'UNLOCK' && { name: 'plugReleaseOff', confirm: 'confirmPlugReleaseOff', key: 'CHARGING_SETTINGS_AUTOPLUG_EDIT', options: { isOn: false } },
    plug === 'LOCK' && { name: 'plugReleaseOn', confirm: 'confirmPlugReleaseOn', key: 'CHARGING_SETTINGS_AUTOPLUG_EDIT', options: { isOn: true } },
    honkModes.includes('FLASH') && { name: 'flash', confirm: 'confirmFlash', key: 'HONK_FLASH', options: { mode: 'FLASH' } },
    honkModes.includes('HONK_AND_FLASH') && { name: 'honk', confirm: 'confirmHonk', key: 'HONK_FLASH', options: { mode: 'HONK_AND_FLASH' } }
  ].filter(Boolean);
}

/** Confirmation with the options of the action. The PIN exists only while this dialog is open. */
function ActionDialog({ action, commands, status, units, darkMode, onCancel, onSend }) {
  const { t } = useTranslation();
  const climate = commands.REMOTE_CLIMATIZER_START || {};
  const minC = toC(climate.minTemperature ?? 289.15);
  const maxC = toC(climate.maxTemperature ?? 302.65);
  const seats = SEATS.filter(seat => climate.climateZonesAvailable?.[seat]);
  const minTarget = commands.CHARGING_SETTINGS_EDIT?.minSoc ?? 50;
  const maxTarget = commands.CHARGING_SETTINGS_EDIT?.maxSoc ?? 100;

  const [pin, setPin] = useState('');
  const [targetC, setTargetC] = useState(clamp(status?.climate?.targetC ?? toC(climate.defaultTemperature ?? 294.15), minC, maxC));
  const [chosenSeats, setChosenSeats] = useState(seats.filter(seat => status?.climate?.seats?.includes(seat))); // As the car used them last
  const [targetSoc, setTargetSoc] = useState(clamp(getChargeTarget(status?.chargingSummary, status?.chargingSettings) ?? 80, minTarget, maxTarget));

  const submit = () => {
    const extra = {
      pin: { pin },
      climate: { options: { targetC, seats: chosenSeats } },
      target: { options: { targetSoc } }
    }[action.form] || { options: action.options };
    onSend(action.name, { key: action.key, ...extra });
  };

  const labelClass = `block text-sm mb-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`;

  return (
    <CommandDialog
      title={t(`myCar.${action.name}`)} text={t(`myCar.${action.confirm}`)} isRisky={action.isRisky} focusCancel={action.form !== 'pin'}
      darkMode={darkMode} onCancel={onCancel} onSubmit={submit}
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
          <input type="range" min={minTarget} max={maxTarget} step={5} value={targetSoc} onChange={event => setTargetSoc(Number(event.target.value))} className="w-full mt-1 accent-sky-500" />
        </label>
      )}
    </CommandDialog>
  );
}

/** Buttons for the remote commands. Every command needs a confirmation. */
export function CarControls({ commands = {}, command, status, units, darkMode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(null);
  const actions = getActions(commands, status);
  if (actions.length === 0) return null;
  const { last, isBusy, send } = command;

  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`relative font-medium mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.control')}<InfoTip text={t('myCar.tips.control')} darkMode={darkMode} /></h3>
      <div className="flex flex-wrap gap-2">
        {actions.map(action => (
          <button
            key={action.name}
            onClick={() => setOpen(action)}
            disabled={isBusy}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'}`}
          >
            {t(`myCar.${action.name}`)}
          </button>
        ))}
      </div>
      <CommandMessage last={OTHER_CARDS.includes(last?.name) ? null : last} darkMode={darkMode} />
      {open && (
        <ActionDialog
          action={open} commands={commands} status={status} units={units} darkMode={darkMode}
          onCancel={() => setOpen(null)}
          onSend={(name, content) => { setOpen(null); send(name, content); }}
        />
      )}
    </section>
  );
}
