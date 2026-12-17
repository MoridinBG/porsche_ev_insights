import { useState } from 'react';
import type { DepartureChange, DepartureInput, Weekday } from '../../../../api/porsche/_types';
import { useTranslation } from '../../../shared/i18n';
import { DEFAULT_MAX_DAYS, DEPARTURE_ACTIONS, getDateLimits, getTrigger, isChangeVisible, toDateText, WEEKDAYS } from '../departures';
import type { CommandLimits, ReportedDeparture } from '../readings';
import type { CarCommand } from '../useCarCommand';
import type { CarStatus } from '../vehicleStatus';
import { ActionButton } from './ActionButton';
import { Block } from './Block';
import { CommandDialog } from './CommandDialog';
import { CommandMessage } from './CommandMessage';

const DEFAULT_MAX = 5;

const getTime = (departure: ReportedDeparture) => departure.triggerDateTimeWithOffset?.slice(11, 16) ?? '';
const getDate = (departure: ReportedDeparture) => departure.triggerDateTimeWithOffset?.slice(0, 10) ?? '';

interface DepartureFormProps {
  /** Null for a new departure */
  departure: ReportedDeparture | null;
  maxDays: number;
  darkMode: boolean;
  onCancel: () => void;
  onSend: (departure: DepartureInput) => void;
}

function DepartureForm({ departure, maxDays, darkMode, onCancel, onSend }: DepartureFormProps) {
  const { t } = useTranslation();
  const [openedAt] = useState(() => new Date());
  const [time, setTime] = useState(departure ? getTime(departure) : '08:00');
  const [repeatOn, setRepeatOn] = useState<Weekday[]>(departure?.repeatOn ?? []);
  const [date, setDate] = useState(departure ? getDate(departure) : toDateText(new Date(openedAt.getFullYear(), openedAt.getMonth(), openedAt.getDate() + 1)));
  const [isClimateOn, setIsClimateOn] = useState(departure?.isClimatizationEnabled ?? false);
  const [isEnabled, setIsEnabled] = useState(departure?.isEnabled ?? true);
  const [isTimeInvalid, setIsTimeInvalid] = useState(false);

  const submit = () => {
    const trigger = getTrigger({ time, repeatOn, date }, new Date(), maxDays);
    if (!trigger) return setIsTimeInvalid(true);
    onSend({ id: departure?.id, trigger, repeatOn, isEnabled, isClimatizationEnabled: isClimateOn });
  };

  const name = departure ? 'departureEdit' : 'departureAdd';
  const labelClass = `block text-sm mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`;
  const inputClass = `mt-1 w-full px-3 py-2 rounded-lg border ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white [color-scheme:dark]' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`;

  return (
    <CommandDialog title={t(`myCar.${name}`)} text={t('myCar.confirmDeparture')} darkMode={darkMode} onCancel={onCancel} onSubmit={submit}>
      <label className={labelClass}>
        {t('myCar.departureTime')}
        <input type="time" required value={time} onChange={event => setTime(event.target.value)} className={inputClass} />
      </label>
      <fieldset className="mb-3">
        <legend className={labelClass}>{t('myCar.departureRepeat')}</legend>
        <div className="grid grid-cols-4 gap-2">
          {WEEKDAYS.map(day => (
            <label key={day} className={`flex items-center gap-2 text-sm ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
              <input
                type="checkbox" className="accent-sky-500" checked={repeatOn.includes(day)}
                onChange={event => setRepeatOn(prev => event.target.checked ? [...prev, day] : prev.filter(d => d !== day))}
              />
              {t(`myCar.days.${day}`)}
            </label>
          ))}
        </div>
      </fieldset>
      {repeatOn.length === 0 && (
        <label className={labelClass}>
          {t('myCar.departureDate', { days: maxDays })}
          <input type="date" required {...getDateLimits(openedAt, maxDays)} value={date} onChange={event => setDate(event.target.value)} className={inputClass} />
        </label>
      )}
      <label className={`flex items-center gap-2 text-sm mb-1 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
        <input type="checkbox" className="accent-sky-500" checked={isClimateOn} onChange={event => setIsClimateOn(event.target.checked)} />
        {t('myCar.departureClimate')}
      </label>
      <p className="text-xs mb-3 text-zinc-500">{t('myCar.departureClimateHint')}</p>
      <label className={`flex items-center gap-2 text-sm ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
        <input type="checkbox" className="accent-sky-500" checked={isEnabled} onChange={event => setIsEnabled(event.target.checked)} />
        {t('myCar.departureEnabled')}
      </label>
      {isTimeInvalid && <p role="alert" className="text-sm mt-3 text-amber-500">{t('myCar.departureInvalid', { days: maxDays })}</p>}
    </CommandDialog>
  );
}

interface DeparturesProps {
  departures: CarStatus['departures'];
  limits: CommandLimits['DEPARTURES_EDIT'];
  command: CarCommand;
  darkMode: boolean;
}

/** Departure timers of the car. */
export function Departures({ departures, limits, command, darkMode }: DeparturesProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState<{ form: ReportedDeparture | null } | { remove: ReportedDeparture } | null>(null);
  if (!departures) return null;
  const { last, isBusy, send } = command;

  const describe = (departure: ReportedDeparture) => [
    getTime(departure),
    departure.repeatOn?.length ? WEEKDAYS.filter(day => departure.repeatOn?.includes(day)).map(day => t(`myCar.days.${day}`)).join(', ') : getDate(departure)
  ].join(' · ');
  const sendChange = (name: string, options: DepartureChange) => { setOpen(null); send(name, { key: 'DEPARTURES_EDIT', options }, status => isChangeVisible(status.departures, options, departures.length)); };

  return (
    <Block title={t('myCar.departures')} tip={t('myCar.tips.departures')} darkMode={darkMode}>
      {departures.length === 0 && <p className="text-sm mb-3 text-zinc-500">{t('myCar.departuresNone')}</p>}
      <ul className="space-y-2 mb-3">
        {departures.map(departure => (
          <li key={departure.id} className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-sm ${departure.isEnabled ? (darkMode ? 'text-white' : 'text-zinc-900') : 'text-zinc-500'}`}>
              {describe(departure)}
              {departure.isClimatizationEnabled && ` · ${t('myCar.departureWithClimate')}`}
              {!departure.isEnabled && ` · ${t('myCar.departureOff')}`}
            </span>
            <span className="flex gap-2">
              <ActionButton darkMode={darkMode} disabled={isBusy} onClick={() => setOpen({ form: departure })}>{t('myCar.edit')}</ActionButton>
              <ActionButton darkMode={darkMode} disabled={isBusy} onClick={() => setOpen({ remove: departure })}>{t('myCar.delete')}</ActionButton>
            </span>
          </li>
        ))}
      </ul>
      {departures.length < (limits.maxDeparturesCount ?? DEFAULT_MAX) && (
        <ActionButton darkMode={darkMode} disabled={isBusy} onClick={() => setOpen({ form: null })}>{t('myCar.departureAdd')}</ActionButton>
      )}
      <CommandMessage last={last && DEPARTURE_ACTIONS.includes(last.name) ? last : null} darkMode={darkMode} />
      {open && 'remove' in open && (
        <CommandDialog
          title={t('myCar.departureDelete')} text={describe(open.remove)} isRisky darkMode={darkMode}
          onCancel={() => setOpen(null)} onSubmit={() => sendChange('departureDelete', { remove: open.remove.id })}
        />
      )}
      {open && 'form' in open && (
        <DepartureForm
          departure={open.form} maxDays={limits.maxDaysAhead ?? DEFAULT_MAX_DAYS} darkMode={darkMode} onCancel={() => setOpen(null)}
          onSend={change => sendChange(open.form ? 'departureEdit' : 'departureAdd', change)}
        />
      )}
    </Block>
  );
}
