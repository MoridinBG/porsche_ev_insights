import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { InfoTip } from '../common/InfoTip';
import { DEFAULT_MAX_DAYS, DEPARTURE_ACTIONS, getDateLimits, getTrigger, isChangeVisible, toDateText, WEEKDAYS } from '../../utils/departures';
import { CommandDialog } from './CommandDialog';
import { CommandMessage } from './CommandMessage';

const DEFAULT_MAX = 5;

const getTime = departure => departure.triggerDateTimeWithOffset?.slice(11, 16) ?? '';
const getDate = departure => departure.triggerDateTimeWithOffset?.slice(0, 10) ?? '';

function DepartureForm({ departure, maxDays, darkMode, onCancel, onSend }) {
  const { t } = useTranslation();
  const [openedAt] = useState(() => new Date());
  const [time, setTime] = useState(departure ? getTime(departure) : '08:00');
  const [repeatOn, setRepeatOn] = useState(departure?.repeatOn ?? []);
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

/** Departure timers of the car. departures is null when the car does not report them. limits come from the car. */
export function Departures({ departures, limits = {}, command, darkMode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(null); // { form: departure or null } or { remove: departure }
  if (!departures) return null;
  const { last, isBusy, send } = command;

  const describe = ({ repeatOn, ...departure }) => [
    getTime(departure),
    repeatOn?.length > 0 ? WEEKDAYS.filter(day => repeatOn.includes(day)).map(day => t(`myCar.days.${day}`)).join(', ') : getDate(departure)
  ].join(' · ');
  const sendChange = (name, options) => { setOpen(null); send(name, { key: 'DEPARTURES_EDIT', options }, status => isChangeVisible(status.departures, options, departures.length)); };
  const buttonClass = `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'}`;

  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`relative font-medium mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.departures')}<InfoTip text={t('myCar.tips.departures')} darkMode={darkMode} /></h3>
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
              <button className={buttonClass} disabled={isBusy} onClick={() => setOpen({ form: departure })}>{t('myCar.edit')}</button>
              <button className={buttonClass} disabled={isBusy} onClick={() => setOpen({ remove: departure })}>{t('myCar.delete')}</button>
            </span>
          </li>
        ))}
      </ul>
      {departures.length < (limits.maxDeparturesCount ?? DEFAULT_MAX) && (
        <button className={buttonClass} disabled={isBusy} onClick={() => setOpen({ form: null })}>{t('myCar.departureAdd')}</button>
      )}
      <CommandMessage last={DEPARTURE_ACTIONS.includes(last?.name) ? last : null} darkMode={darkMode} />
      {open && open.remove && (
        <CommandDialog
          title={t('myCar.departureDelete')} text={describe(open.remove)} isRisky darkMode={darkMode}
          onCancel={() => setOpen(null)} onSubmit={() => sendChange('departureDelete', { remove: open.remove.id })}
        />
      )}
      {open && !open.remove && (
        <DepartureForm
          departure={open.form} maxDays={limits.maxDaysAhead ?? DEFAULT_MAX_DAYS} darkMode={darkMode} onCancel={() => setOpen(null)}
          onSend={change => sendChange(open.form ? 'departureEdit' : 'departureAdd', change)}
        />
      )}
    </section>
  );
}
