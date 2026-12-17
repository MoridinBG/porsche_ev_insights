import { useTranslation } from '../../i18n';
import { readable } from '../../utils/format';
import { getChargeTarget } from '../../utils/vehicleStatus';

const STATES = ['CHARGING_COMPLETED', 'CHARGING_SOC_REACHED', 'CHARGING_SOC_NOT_REACHABLE', 'CHARGING_ERROR', 'CHARGING_PAUSED', 'CHARGING_STOPPED', 'INITIALISING', 'NOT_PLUGGED', 'READY_TO_CHARGE', 'STANDBY'];

/** Charging power, target and end time. */
export function Charging({ chargingSummary, chargingSettings, chargingRate, darkMode }) {
  const { t } = useTranslation();
  const isCharging = chargingSummary?.status === 'CHARGING';
  const powerKw = chargingRate?.powerKw ?? null;
  const chargeToPercent = getChargeTarget(chargingSummary, chargingSettings);
  const targetDateTime = chargingSummary?.targetDateTimeWithOffset
    ? new Date(chargingSummary.targetDateTimeWithOffset)
    : null;

  const formatDoneAt = (date) => {
    if (!date || isNaN(date.getTime())) return null;
    return date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  };

  const doneAtStr = formatDoneAt(targetDateTime);
  const doneAtLabel = doneAtStr ? t('myCar.doneAt', { time: doneAtStr }) : null;

  const colorClasses = isCharging
    ? (darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600')
    : (darkMode ? 'bg-zinc-500/20 text-zinc-400' : 'bg-zinc-100 text-zinc-500');

  const { error, pause, warning } = chargingSummary?.reason ?? {};
  const details = [
    isCharging && chargeToPercent != null && `${t('myCar.chargeTo')} ${chargeToPercent}%`,
    isCharging && doneAtLabel,
    error && t('myCar.chargingError', { reason: readable(error) }),
    pause && t('myCar.chargingPausedBy', { reason: readable(pause) }),
    warning && t('myCar.chargingWarning', { reason: readable(warning) })
  ].filter(Boolean);

  const mainValue = isCharging
    ? (powerKw != null ? `${Number(powerKw).toFixed(1)} kW` : t('myCar.chargingStatus'))
    : t(STATES.includes(chargingSummary?.status) ? `myCar.chargingStates.${chargingSummary.status}` : 'myCar.notCharging');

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
