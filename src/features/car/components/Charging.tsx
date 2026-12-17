import { useTranslation } from '../../../shared/i18n';
import { getChargingText } from '../carSummary';
import { readable } from '../../../shared/format';
import { getChargeTarget, type CarStatus } from '../vehicleStatus';

type ChargingProps = Pick<CarStatus, 'chargingSummary' | 'chargingSettings' | 'chargingRate'> & { darkMode: boolean };

/** Charging power, target and end time. */
export function Charging({ chargingSummary, chargingSettings, chargingRate, darkMode }: ChargingProps) {
  const { t } = useTranslation();
  const isCharging = chargingSummary?.status === 'CHARGING';
  const powerKw = chargingRate.powerKw;
  const chargeToPercent = getChargeTarget(chargingSummary, chargingSettings);
  const targetDateTime = chargingSummary?.targetDateTimeWithOffset
    ? new Date(chargingSummary.targetDateTimeWithOffset)
    : null;

  const formatDoneAt = (date: Date | null) => {
    if (!date || isNaN(date.getTime())) return null;
    return date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  };

  const doneAtStr = formatDoneAt(targetDateTime);
  const doneAtLabel = doneAtStr ? t('myCar.doneAt', { time: doneAtStr }) : null;

  const { error, pause } = chargingSummary?.reason ?? {};
  const colorClasses = isCharging
    ? (darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600')
    : error || chargingSummary?.status === 'CHARGING_ERROR'
      ? (darkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-600')
      : (darkMode ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-100 text-zinc-500');

  const details = [
    isCharging && chargeToPercent != null && `${t('myCar.chargeTo')} ${chargeToPercent}%`,
    isCharging && doneAtLabel,
    error && t('myCar.chargingError', { reason: readable(error) }),
    pause && t('myCar.chargingPausedBy', { reason: readable(pause) })
  ].filter(Boolean);

  const mainValue = isCharging
    ? (powerKw != null ? `${powerKw.toFixed(1)} kW` : t('myCar.chargingStatus'))
    : getChargingText(chargingSummary, t);

  return (
    <div className="flex items-start gap-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClasses}`}>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{t('myCar.charging')}</p>
          <p className={`${isCharging ? 'text-lg font-semibold' : 'text-sm'} ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
            {mainValue}
          </p>
        </div>
        {details.length > 0 && (
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
            {details.join(' · ')}
          </p>
        )}
      </div>
    </div>
  );
}
