import { useTranslation } from '../../../shared/i18n';
import type { Units } from '../../../shared/units';

interface BatteryLevelProps {
  percent: number;
  /** Kilometers, or null when the car does not report it */
  range: number | null;
  units: Units;
  darkMode: boolean;
}

/** Charge level and range. */
export function BatteryLevel({ percent, range, darkMode, units }: BatteryLevelProps) {
  const { t } = useTranslation();

  const getBarColor = (pct: number) => {
    if (pct >= 60) return 'bg-emerald-500';
    if (pct >= 30) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getIconColor = (pct: number) => {
    if (pct >= 60) return darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600';
    if (pct >= 30) return darkMode ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-600';
    return darkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-600';
  };

  return (
    <div className="flex items-start gap-3">
      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getIconColor(percent)}`}>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5zM3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
        </svg>
      </div>
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{t('myCar.batteryLevel')}</p>
          <span className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{percent}%</span>
        </div>
        {/* Battery Bar */}
        <div className={`h-2 rounded-full overflow-hidden mt-1 ${darkMode ? 'bg-zinc-700' : 'bg-zinc-200'}`}>
          <div className={`h-full rounded-full transition-all duration-500 ${getBarColor(percent)}`} style={{ width: `${percent}%` }} />
        </div>
        {/* Range */}
        {range !== null && (
          <div className="flex items-center justify-between mt-1">
            <span className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{t('myCar.estimatedRange')}</span>
            <span className={`text-xs font-medium ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{units.dist(range).formatted}</span>
          </div>
        )}
      </div>
    </div>
  );
}
