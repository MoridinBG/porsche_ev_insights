import { useState } from 'react';
import { STORAGE_KEYS } from '../../constants/storageKeys';
import { useTranslation } from '../../i18n';
import { NETWORKS } from '../../utils/breakdown';
import { safeStorage } from '../../utils/storage';
import { CommandDialog } from './CommandDialog';
import { CommandMessage } from './CommandMessage';

function BreakdownForm({ carPosition, darkMode, onCancel, onSend }) {
  const { t } = useTranslation();
  const [saved] = useState(() => safeStorage.get(STORAGE_KEYS.BREAKDOWN_NETWORK) ?? {});
  const [type, setType] = useState('BREAKDOWN');
  const [operatorId, setOperatorId] = useState(saved.operatorId ?? '');
  const [isOther, setIsOther] = useState(!!saved.operatorId && !NETWORKS[saved.operatorId]);
  const [country, setCountry] = useState(saved.country ?? 'BG');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [sendLocation, setSendLocation] = useState(!!carPosition);
  const [sendCarData, setSendCarData] = useState(true);
  const [isReal, setIsReal] = useState(false);

  const submit = () => {
    safeStorage.set(STORAGE_KEYS.BREAKDOWN_NETWORK, { operatorId, country }); // Not the phone number
    onSend({ type, operatorId, country, phoneNumber: phoneNumber.trim() || null, sendCarData, location: sendLocation ? carPosition : null });
  };
  const textClass = darkMode ? 'text-zinc-300' : 'text-zinc-700';
  const labelClass = `block text-sm mb-3 ${textClass}`;
  const checkClass = `flex items-start gap-2 text-sm mb-2 ${textClass}`;
  const inputClass = `mt-1 w-full px-3 py-2 rounded-lg border ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`;

  return (
    <CommandDialog title={t('myCar.breakdown')} text={t('myCar.confirmBreakdown')} sendLabel={t('myCar.breakdownSend')} isRisky darkMode={darkMode} onCancel={onCancel} onSubmit={submit}>
      <label className={labelClass}>
        {t('myCar.breakdownType')}
        <select value={type} onChange={event => setType(event.target.value)} className={inputClass}>
          {['BREAKDOWN', 'INCIDENT'].map(name => <option key={name} value={name}>{t(`myCar.breakdownTypes.${name}`)}</option>)}
        </select>
      </label>
      <label className={labelClass}>
        {t('myCar.breakdownNetwork')}
        <select
          required value={isOther ? 'other' : operatorId} className={inputClass}
          onChange={event => { const other = event.target.value === 'other'; setIsOther(other); setOperatorId(other ? '' : event.target.value); }}
        >
          <option value="">{t('myCar.breakdownChoose')}</option>
          {Object.entries(NETWORKS).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          <option value="other">{t('myCar.breakdownOther')}</option>
        </select>
      </label>
      {isOther && (
        <label className={labelClass}>
          {t('myCar.breakdownNetworkCode')}
          <input type="text" required pattern="\d{3}_\d{2,3}" placeholder="262_01" value={operatorId} onChange={event => setOperatorId(event.target.value)} className={inputClass} />
        </label>
      )}
      <label className={labelClass}>
        {t('myCar.breakdownCountry')}
        <input type="text" required pattern="[A-Z]{2}" maxLength={2} value={country} onChange={event => setCountry(event.target.value.toUpperCase())} className={inputClass} />
      </label>
      <label className={labelClass}>
        {t('myCar.breakdownPhone')}
        <input type="tel" autoComplete="off" pattern="\+?\d[\d \(\)\-]{3,28}\d" value={phoneNumber} onChange={event => setPhoneNumber(event.target.value)} className={inputClass} />
      </label>
      {carPosition && (
        <label className={checkClass}>
          <input type="checkbox" className="mt-1 accent-sky-500" checked={sendLocation} onChange={event => setSendLocation(event.target.checked)} />
          {t('myCar.breakdownLocation')}
        </label>
      )}
      <label className={checkClass}>
        <input type="checkbox" className="mt-1 accent-sky-500" checked={sendCarData} onChange={event => setSendCarData(event.target.checked)} />
        {t('myCar.breakdownCarData')}
      </label>
      <label className={`${checkClass} font-medium`}>
        <input type="checkbox" required className="mt-1 accent-red-500" checked={isReal} onChange={event => setIsReal(event.target.checked)} />
        {t('myCar.breakdownReal')}
      </label>
    </CommandDialog>
  );
}

/** Asks Porsche for help, then shows the phone number of the service center. */
export function BreakdownCall({ carPosition, command, darkMode }) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const last = command.last?.name === 'breakdown' ? command.last : null;
  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`font-medium mb-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.breakdown')}</h3>
      <p className="text-sm mb-3 text-zinc-500">{t('myCar.breakdownHint')}</p>
      <button onClick={() => setIsOpen(true)} disabled={command.isBusy} className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        {t('myCar.breakdownOpen')}
      </button>
      <CommandMessage last={last} darkMode={darkMode} />
      {last?.center && (
        <p className={`mt-3 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
          {last.center.name ?? t('myCar.breakdownCenter')}: <a href={`tel:${last.center.phone.replace(/[^\d+]/g, '')}`} className="font-semibold underline text-sky-500">{last.center.phone}</a>
        </p>
      )}
      {last && !['sending', 'done'].includes(last.state) && <p className="text-sm mt-2 text-amber-500">{t('myCar.breakdownFailed')}</p>}
      {isOpen && (
        <BreakdownForm
          carPosition={carPosition} darkMode={darkMode} onCancel={() => setIsOpen(false)}
          onSend={options => { setIsOpen(false); command.send('breakdown', { key: 'B_CALL_TRIGGER', options }); }}
        />
      )}
    </section>
  );
}
