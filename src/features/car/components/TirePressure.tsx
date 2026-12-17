import { useTranslation } from '../../../shared/i18n';
import type { Units } from '../../../shared/units';
import type { CarStatus } from '../vehicleStatus';

/** Pressure of the four tires. */
export function TirePressure({ tirePressure, darkMode, units }: { tirePressure: CarStatus['tirePressure']; darkMode: boolean; units: Units }) {
  const { t } = useTranslation();

  const formatPressure = (valueInBar?: number) => {
    if (valueInBar === undefined) return '-';
    const psi = valueInBar * 14.5038;
    return units.pressure === 'psi' ? psi.toFixed(1) : valueInBar.toFixed(1);
  };

  const getPressureColor = (valueInBar?: number) => {
    if (valueInBar === undefined) return darkMode ? 'text-zinc-500' : 'text-zinc-400';
    if (valueInBar >= 2.0 && valueInBar <= 3.0) return darkMode ? 'text-emerald-400' : 'text-emerald-600';
    if (valueInBar >= 1.8 && valueInBar <= 3.2) return darkMode ? 'text-amber-400' : 'text-amber-600';
    return darkMode ? 'text-red-400' : 'text-red-600';
  };

  const fl = tirePressure?.frontLeft;
  const fr = tirePressure?.frontRight;
  const rl = tirePressure?.rearLeft;
  const rr = tirePressure?.rearRight;

  const pressureUnit = units.pressure === 'psi' ? 'PSI' : 'bar';

  return (
    <div className="flex items-start gap-3">
      {/* Icon - aligned with other status card icons */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
        darkMode ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-100 text-zinc-500'
      }`}>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </div>
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{t('myCar.tirePressure')}</p>
          <span className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{pressureUnit}</span>
        </div>
        <div className="grid grid-cols-2 gap-x-3 mt-0.5">
          <div className="flex items-center gap-1">
            <span className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{t('myCar.tireFL')}</span>
            <span className={`text-sm font-semibold ${getPressureColor(fl)}`}>{formatPressure(fl)}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{t('myCar.tireFR')}</span>
            <span className={`text-sm font-semibold ${getPressureColor(fr)}`}>{formatPressure(fr)}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{t('myCar.tireRL')}</span>
            <span className={`text-sm font-semibold ${getPressureColor(rl)}`}>{formatPressure(rl)}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{t('myCar.tireRR')}</span>
            <span className={`text-sm font-semibold ${getPressureColor(rr)}`}>{formatPressure(rr)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
