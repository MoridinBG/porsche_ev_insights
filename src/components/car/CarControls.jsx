import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { getChargeTarget } from '../../utils/vehicleStatus';

const SEATS = ['frontLeft', 'frontRight', 'rearLeft', 'rearRight'];
const toC = kelvin => Math.round((kelvin - 273.15) * 2) / 2;
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const MESSAGES = { sending: 'commandSending', done: 'commandDone', failed: 'commandFailed', unknown: 'commandUnknown', rejected: 'commandRejected', not_allowed: 'commandNotAllowed' };

/** Actions that this car accepts. Each has the command for Porsche, or a form for its options. */
function getActions(commands, status) {
  const climate = commands.REMOTE_CLIMATIZER_START;
  const honkModes = commands.HONK_FLASH?.supportedModes || [];
  const target = commands.CHARGING_SETTINGS_EDIT;
  const isCharging = status?.chargingSummary?.status === 'CHARGING';
  // With HIDDEN, Porsche confirms these commands, but charging does not change (seen on a Panamera)
  const hasDirectCharging = status?.directCharging !== 'HIDDEN';
  const isClimateOn = status?.climate && status.climate.status !== 'OFF';
  return [
    commands.LOCK && { name: 'lock', confirm: 'confirmLock', key: 'LOCK' },
    commands.UNLOCK && { name: 'unlock', confirm: 'confirmUnlock', key: 'UNLOCK', form: 'pin', isRisky: true },
    climate && !isClimateOn && { name: 'climateStart', confirm: 'confirmClimateStart', key: 'REMOTE_CLIMATIZER_START', form: 'climate' },
    commands.REMOTE_CLIMATIZER_STOP && isClimateOn && { name: 'climateStop', confirm: 'confirmClimateStop', key: 'REMOTE_CLIMATIZER_STOP' },
    commands.DIRECT_CHARGING_START && hasDirectCharging && !isCharging && { name: 'chargeStart', confirm: 'confirmChargeStart', key: 'DIRECT_CHARGING_START' },
    commands.DIRECT_CHARGING_STOP && hasDirectCharging && isCharging && { name: 'chargeStop', confirm: 'confirmChargeStop', key: 'DIRECT_CHARGING_STOP' },
    target && { name: 'setTarget', confirm: 'confirmTarget', key: 'CHARGING_SETTINGS_EDIT', form: 'target' },
    honkModes.includes('FLASH') && { name: 'flash', confirm: 'confirmFlash', key: 'HONK_FLASH', options: { mode: 'FLASH' } },
    honkModes.includes('HONK_AND_FLASH') && { name: 'honk', confirm: 'confirmHonk', key: 'HONK_FLASH', options: { mode: 'HONK_AND_FLASH' } }
  ].filter(Boolean);
}

/** Asks before anything is sent. The PIN exists only while this dialog is open. */
function CommandDialog({ action, commands, status, units, darkMode, onCancel, onSend }) {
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

  const submit = event => {
    event.preventDefault();
    const extra = {
      pin: { pin },
      climate: { options: { targetC, seats: chosenSeats } },
      target: { options: { targetSoc } }
    }[action.form] || { options: action.options };
    onSend(action.name, { key: action.key, ...extra });
  };

  const labelClass = `block text-sm mb-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`;

  return (
    <div className={`fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-sm ${darkMode ? 'bg-black/70' : 'bg-black/50'}`}>
      <form
        onSubmit={submit}
        onKeyDown={event => event.key === 'Escape' && onCancel()}
        role="dialog" aria-modal="true" aria-labelledby="command-title"
        className={`rounded-2xl border max-w-sm w-full p-5 shadow-2xl ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}
      >
        <h3 id="command-title" className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t(`myCar.${action.name}`)}</h3>
        <p className={`text-sm mb-4 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{t(`myCar.${action.confirm}`)}</p>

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

        <div className="flex gap-3 justify-end mt-4">
          <button type="button" onClick={onCancel} autoFocus={action.form !== 'pin'} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'}`}>
            {t('myCar.cancel')}
          </button>
          <button type="submit" className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors ${action.isRisky ? 'bg-red-500 hover:bg-red-600' : 'bg-sky-500 hover:bg-sky-600'}`}>
            {t('myCar.send')}
          </button>
        </div>
      </form>
    </div>
  );
}

/** Buttons for the remote commands. Every command needs a confirmation. */
export function CarControls({ commands = {}, command, status, units, darkMode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(null);
  const actions = getActions(commands, status);
  if (actions.length === 0) return null;
  const { last, isBusy, send } = command;
  const isProblem = last && !['sending', 'done'].includes(last.state);

  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`font-medium mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.control')}</h3>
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
      <p role="status" className={`text-sm mt-3 empty:hidden ${isProblem ? 'text-amber-500' : darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
        {last && t(`myCar.${MESSAGES[last.state]}`, { action: t(`myCar.${last.name}`) })}
      </p>
      {open && (
        <CommandDialog
          action={open} commands={commands} status={status} units={units} darkMode={darkMode}
          onCancel={() => setOpen(null)}
          onSend={(name, content) => { setOpen(null); send(name, content); }}
        />
      )}
    </section>
  );
}
