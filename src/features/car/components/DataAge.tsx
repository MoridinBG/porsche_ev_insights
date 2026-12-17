import { WAKE_INTERVAL_MS, type CarWake } from '../useCarWake';
import { useNow } from '../useNow';
import { useTranslation, type Translate } from '../../../shared/i18n';

const MINUTE = 60000;

function formatAge(ms: number, t: Translate) {
  const minutes = Math.floor(ms / MINUTE);
  if (minutes < 1) return t('myCar.ageNow');
  if (minutes < 60) return t('myCar.ageMinutes', { count: minutes });
  if (minutes < 48 * 60) return t('myCar.ageHours', { count: Math.floor(minutes / 60) });
  return t('myCar.ageDays', { count: Math.floor(minutes / 1440) });
}

/** How old the values are, and the button that wakes the car to get new ones. */
export function DataAge({ reportTime, wake, darkMode }: { reportTime: number | null; wake: CarWake; darkMode: boolean }) {
  const { t } = useTranslation();
  const now = useNow();
  const waking = wake.state === 'waking';
  // "now" can be up to 30 s old, so limit the result
  const waitMinutes = Math.min(Math.ceil((wake.nextWakeTime - now) / MINUTE), WAKE_INTERVAL_MS / MINUTE);

  let label = t('myCar.refreshCar');
  if (waking) label = t('myCar.refreshing');
  else if (waitMinutes > 0) label = t('myCar.refreshWait', { minutes: waitMinutes });

  const problem = wake.state === 'no_answer' ? 'myCar.refreshNoAnswer' : wake.state === 'failed' ? 'myCar.refreshFailed' : null;

  return (
    <div className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <div>
        <p className={`text-sm ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`} title={reportTime ? new Date(reportTime).toLocaleString() : undefined}>
          {reportTime ? t('myCar.dataAge', { age: formatAge(now - reportTime, t) }) : '-'}
        </p>
        <p role="status" className={`text-xs mt-0.5 ${problem ? 'text-amber-500' : darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
          {t(problem || 'myCar.refreshHint')}
        </p>
      </div>
      <button
        onClick={wake.wakeCar}
        disabled={waking || waitMinutes > 0}
        className="px-4 py-2 rounded-lg text-sm font-medium bg-sky-500 hover:bg-sky-600 text-white transition-colors disabled:opacity-50 disabled:hover:bg-sky-500 disabled:cursor-not-allowed"
      >
        {label}
      </button>
    </div>
  );
}
