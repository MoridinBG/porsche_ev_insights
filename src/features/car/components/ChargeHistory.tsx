import { useTranslation } from '../../../shared/i18n';
import type { ChargeSession } from '../chargeSessions';
import { Block } from './Block';

const formatTime = (text: string) => new Date(text).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

/** Past charges of the car, newest first. A long list scrolls, so it does not stretch the section. */
export function ChargeHistory({ sessions, darkMode }: { sessions: ChargeSession[]; darkMode: boolean }) {
  const { t } = useTranslation();
  if (sessions.length === 0) return null;

  const describe = ({ type, seconds, averageKw, peakKw }: ChargeSession) => {
    const minutes = seconds != null ? Math.round(seconds / 60) : null;
    return [
      type,
      minutes != null && t('myCar.chargeDuration', { hours: Math.floor(minutes / 60), minutes: minutes % 60 }),
      averageKw != null && peakKw != null && t('myCar.chargePower', { average: averageKw, peak: peakKw })
    ].filter(Boolean).join(' · ');
  };

  return (
    <Block title={t('myCar.chargeHistory')} darkMode={darkMode}>
      {/* The height cuts a row in half, to show that there is more. tabIndex lets the keyboard scroll it */}
      <ul tabIndex={0} aria-label={t('myCar.chargeHistory')} className={`max-h-48 overflow-y-auto pr-3 divide-y ${darkMode ? 'divide-zinc-800' : 'divide-zinc-200'}`}>
        {sessions.map(session => (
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
    </Block>
  );
}
