import { useState } from 'react';
import { useTranslation } from '../../i18n';

const FIRST_COUNT = 5;

const formatTime = text => new Date(text).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

/** Past charges of the car, newest first. */
export function ChargeHistory({ sessions, darkMode }) {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  if (sessions.length === 0) return null;

  const describe = ({ type, seconds, averageKw, peakKw }) => {
    const minutes = seconds != null ? Math.round(seconds / 60) : null;
    return [
      type,
      minutes != null && t('myCar.chargeDuration', { hours: Math.floor(minutes / 60), minutes: minutes % 60 }),
      averageKw != null && peakKw != null && t('myCar.chargePower', { average: averageKw, peak: peakKw })
    ].filter(Boolean).join(' · ');
  };

  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`font-medium ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.chargeHistory')}</h3>
      <p className="text-xs mb-3 text-zinc-500">{t('myCar.chargeHistoryHint')}</p>
      <ul className={`divide-y ${darkMode ? 'divide-zinc-800' : 'divide-zinc-200'}`}>
        {(showAll ? sessions : sessions.slice(0, FIRST_COUNT)).map(session => (
          <li key={session.id} className="py-2 flex flex-wrap items-baseline justify-between gap-x-4">
            <span>
              <span className={`block text-sm ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{formatTime(session.start)}</span>
              <span className="block text-xs text-zinc-500">{describe(session)}</span>
            </span>
            <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
              {[
                session.startPercent != null && session.endPercent != null && `${session.startPercent}% → ${session.endPercent}%`,
                session.energyKwh != null && t('myCar.chargeEnergy', { energy: session.energyKwh })
              ].filter(Boolean).join(' · ')}
            </span>
          </li>
        ))}
      </ul>
      {sessions.length > FIRST_COUNT && !showAll && (
        <button onClick={() => setShowAll(true)} className="mt-2 text-sm font-medium text-sky-500 hover:text-sky-600">
          {t('myCar.showAllCharges', { count: sessions.length })}
        </button>
      )}
    </section>
  );
}
