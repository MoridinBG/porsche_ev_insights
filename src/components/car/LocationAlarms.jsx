import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { InfoTip } from '../common/InfoTip';
import { ALARM_ACTIONS, isPlaceChangeVisible } from '../../utils/places';
import { CommandDialog } from './CommandDialog';
import { CommandMessage } from './CommandMessage';
import { PlaceSearch } from './PlaceSearch';

const DEFAULT_RADIUS = 500;
const MAX_EVENTS = 5;

function AlarmForm({ alarm, limits, carPosition, darkMode, onCancel, onSend }) {
  const { t } = useTranslation();
  const min = limits.minSize ?? 100;
  const max = limits.maxSize ?? 100000;
  const [name, setName] = useState(alarm?.name ?? '');
  const [place, setPlace] = useState(null);
  const [radius, setRadius] = useState(String(alarm?.radius ?? Math.max(min, DEFAULT_RADIUS)));
  const [isEnabled, setIsEnabled] = useState(alarm?.isEnabled ?? true);
  const [isMissing, setIsMissing] = useState(false);

  const position = place ?? alarm?.position; // An area that is not a circle stays as it was, unless the user chooses a new place
  const submit = () => {
    if (!alarm && !place) return setIsMissing(true);
    onSend({ id: alarm?.id, name: name.trim(), isEnabled, ...(position && { latitude: position.latitude, longitude: position.longitude, radius: Number(radius) }) });
  };
  const labelClass = `block text-sm mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`;
  const inputClass = `mt-1 w-full px-3 py-2 rounded-lg border ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`;

  return (
    <CommandDialog title={t(alarm ? 'myCar.alarmEdit' : 'myCar.alarmAdd')} text={t('myCar.confirmAlarm')} darkMode={darkMode} onCancel={onCancel} onSubmit={submit}>
      <label className={labelClass}>
        {t('myCar.alarmName')}
        <input type="text" required maxLength={100} pattern=".*\S.*" value={name} onChange={event => setName(event.target.value)} className={inputClass} />
      </label>
      {alarm && <p className="text-xs mb-2 text-zinc-500">{t('myCar.alarmKeepsPlace')}</p>}
      <PlaceSearch value={place} onChange={setPlace} carPosition={carPosition} darkMode={darkMode} />
      {(position || !alarm) && (
        <label className={labelClass}>
          {t('myCar.alarmRadius', { min, max })}
          <input type="number" required min={min} max={max} step={1} value={radius} onChange={event => setRadius(event.target.value)} className={inputClass} />
        </label>
      )}
      <label className={`flex items-center gap-2 text-sm ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
        <input type="checkbox" className="accent-sky-500" checked={isEnabled} onChange={event => setIsEnabled(event.target.checked)} />
        {t('myCar.alarmEnabled')}
      </label>
      {isMissing && !place && <p role="alert" className="text-sm mt-3 text-amber-500">{t('myCar.placeMissing')}</p>}
    </CommandDialog>
  );
}

/** Location alarms of the car and their last events. alarms is null when the car does not report them. limits come from the car. */
export function LocationAlarms({ alarms, events, limits, carPosition, command, darkMode }) {
  const { t, language } = useTranslation();
  const [open, setOpen] = useState(null); // { form: alarm or null } or { remove: alarm }
  if (!alarms) return null;
  const { last, isBusy, send } = command;

  const sendChange = (name, options) => { setOpen(null); send(name, { key: 'LOCATION_ALARMS_EDIT', options }, status => isPlaceChangeVisible(status.locationAlarms, options, alarms.length)); };
  const describe = ({ name, address, radius, isEnabled }) => [name, address, radius != null && `${radius} m`, !isEnabled && t('myCar.alarmOff')].filter(Boolean).join(' · ');
  const describeEvent = ({ name, time, hasLeft, hasEntered }) =>
    [new Date(time).toLocaleString(language), name, hasLeft ? t('myCar.alarmLeft') : hasEntered ? t('myCar.alarmEntered') : null].filter(Boolean).join(' · ');
  const buttonClass = `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'}`;

  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`relative font-medium mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.alarms')}<InfoTip text={t('myCar.tips.alarms')} darkMode={darkMode} /></h3>
      {alarms.length === 0 && <p className="text-sm mb-3 text-zinc-500">{t('myCar.alarmsNone')}</p>}
      <ul className="space-y-2 mb-3">
        {alarms.map(alarm => (
          <li key={alarm.id} className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-sm ${alarm.isEnabled ? (darkMode ? 'text-white' : 'text-zinc-900') : 'text-zinc-500'}`}>{describe(alarm)}</span>
            <span className="flex gap-2">
              <button className={buttonClass} disabled={isBusy} onClick={() => setOpen({ form: alarm })}>{t('myCar.edit')}</button>
              <button className={buttonClass} disabled={isBusy} onClick={() => setOpen({ remove: alarm })}>{t('myCar.delete')}</button>
            </span>
          </li>
        ))}
      </ul>
      {alarms.length < (limits.maxAlarms ?? Infinity) && <button className={buttonClass} disabled={isBusy} onClick={() => setOpen({ form: null })}>{t('myCar.alarmAdd')}</button>}
      <CommandMessage last={ALARM_ACTIONS.includes(last?.name) ? last : null} darkMode={darkMode} />
      {events?.length > 0 && (
        <>
          <h4 className={`text-sm font-medium mt-4 mb-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.alarmEvents')}</h4>
          <ul className="space-y-1 text-sm text-zinc-500">{events.slice(0, MAX_EVENTS).map(event => <li key={event.id}>{describeEvent(event)}</li>)}</ul>
        </>
      )}
      {open?.remove && (
        <CommandDialog
          title={t('myCar.alarmDelete')} text={describe(open.remove)} isRisky darkMode={darkMode}
          onCancel={() => setOpen(null)} onSubmit={() => sendChange('alarmDelete', { remove: open.remove.id })}
        />
      )}
      {open && !open.remove && (
        <AlarmForm
          alarm={open.form} limits={limits} carPosition={carPosition} darkMode={darkMode} onCancel={() => setOpen(null)}
          onSend={change => sendChange(open.form ? 'alarmEdit' : 'alarmAdd', change)}
        />
      )}
    </section>
  );
}
