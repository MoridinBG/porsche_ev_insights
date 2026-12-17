import { useTranslation } from '../../i18n';
import { InfoTip } from '../common/InfoTip';
import { readable } from '../../utils/format';
import { getChargeTarget } from '../../utils/vehicleStatus';

const TONES = {
  good: ['text-emerald-600', 'text-emerald-400'],
  warn: ['text-amber-600', 'text-amber-400'],
  bad: ['text-red-600', 'text-red-400'],
  normal: ['text-zinc-900', 'text-white']
};

/** Card with a list of values. Rows without a value are left out, and so is a card without rows. */
function InfoCard({ title, rows, darkMode }) {
  const shown = rows.filter(row => row && row.value != null);
  if (shown.length === 0) return null;
  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`font-medium mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{title}</h3>
      <dl className="space-y-2">
        {shown.map(({ label, tip, value, tone = 'normal' }) => (
          <div key={label} className="relative flex items-baseline justify-between gap-4">
            <dt className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{label}{tip && <InfoTip text={tip} darkMode={darkMode} />}</dt>
            <dd className={`text-sm font-medium text-right ${TONES[tone][darkMode ? 1 : 0]}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const UPDATE_TONES = { available: 'warn', failed: 'bad' };
const ENERGY_TONES = { NORMAL: 'good', WARNING: 'warn', CRITICAL: 'bad' };

// Codes that are hard to read without a text of our own
const ALERT_TEXTS = [
  'OIL_LEVEL_MIN_WARNING', 'CHARGING_UNKNOWN', 'CHARGING_AC_RESTRICTED_DEFECT_TEMPERATURE_SENSOR', 'CHARGING_AC_RESTRICTED_DEFECT_LOCK',
  'CHARGING_AC_RESTRICTED_INFRASTRUCTURE', 'CHARGING_AC_RESTRICTED_PLUG_NOT_LOCKED'
];

/** Cars send a code for each warning. Other formats were never seen, so use the first text in the entry. */
const alertText = (alert, t) => (ALERT_TEXTS.includes(alert) ? t(`myCar.alertTexts.${alert}`) : typeof alert === 'string'
  ? readable(alert)
  : alert?.title || alert?.headline || alert?.text || alert?.description || alert?.message || readable(alert?.id) || '?');

/** Charging, service and openings of the car. Cars that do not report a value do not show it. */
export function CarDetails({ status, units, darkMode }) {
  const { t } = useTranslation();
  if (!status) return null;
  const { chargingSummary, chargingSettings, chargingRate, service, alerts, energy, softwareUpdate, softwareUpdateWarning, openings, climate } = status;
  const onOff = value => (value == null ? null : t(value ? 'myCar.on' : 'myCar.off'));
  const percent = value => (value == null ? null : `${value}%`);

  const serviceRow = (label, item) => {
    if (!item) return null;
    const isOverdue = (item.days ?? 1) < 0 || (item.kilometers ?? 1) < 0;
    const isSoon = (item.days ?? 999) <= 30 || (item.kilometers ?? 99999) <= 1500;
    const parts = [
      item.days != null && t('myCar.inDays', { days: item.days }),
      item.kilometers != null && units.dist(item.kilometers).formatted
    ].filter(Boolean);
    return { label, value: isOverdue ? t('myCar.overdue') : parts.join(` ${t('myCar.or')} `), tone: isOverdue ? 'bad' : isSoon ? 'warn' : 'normal' };
  };

  const allAlerts = alerts && [...alerts.critical, ...alerts.warning, ...alerts.info];
  const climateStatus = climate && (climate.status === 'OFF' ? t('myCar.off') : climate.status === 'ON' ? t('myCar.on') : readable(climate.status));
  const isRunning = climate && climate.status !== 'OFF';
  // Porsche sends the charging speed in km per minute
  const speed = chargingSummary?.status === 'CHARGING' && chargingRate.kmPerMinute > 0 ? units.dist(chargingRate.kmPerMinute * 60).formatted : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <InfoCard darkMode={darkMode} title={t('myCar.chargingDetails')} rows={[
        { label: t('myCar.chargeTarget'), value: percent(getChargeTarget(chargingSummary, chargingSettings)) },
        { label: t('myCar.chargingSpeed'), value: speed },
        { label: t('myCar.batteryCare'), tip: t('myCar.tips.batteryCare'), value: onOff(chargingSettings?.batteryCareMode) },
        { label: t('myCar.plugLock'), tip: t('myCar.tips.plugLock'), value: chargingSettings?.automaticPlugState ? onOff(chargingSettings.automaticPlugState !== 'LOCK') : null }
      ]} />

      <InfoCard darkMode={darkMode} title={t('myCar.serviceAndWarnings')} rows={[
        serviceRow(t('myCar.mainService'), service.main),
        serviceRow(t('myCar.intermediateService'), service.intermediate),
        serviceRow(t('myCar.oilService'), service.oil),
        allAlerts && {
          label: t('myCar.warnings'),
          tip: t('myCar.tips.warnings'),
          value: allAlerts.length > 0 ? allAlerts.map(alert => alertText(alert, t)).join(', ') : t('myCar.noWarnings'),
          tone: alerts.critical.length > 0 ? 'bad' : allAlerts.length > 0 ? 'warn' : 'good'
        },
        energy && {
          label: t('myCar.energy'),
          tip: t('myCar.tips.energy'),
          value: energy.actions.length > 0 ? energy.actions.map(readable).join(', ') : energy.status === 'NORMAL' ? t('myCar.noWarnings') : readable(energy.status),
          tone: ENERGY_TONES[energy.status]
        },
        softwareUpdate && {
          label: t('myCar.softwareUpdate'),
          value: t(`myCar.updates.${softwareUpdate}`),
          tone: UPDATE_TONES[softwareUpdate]
        },
        { label: t('myCar.softwareUpdateWarning'), value: softwareUpdateWarning, tone: 'warn' }
      ]} />

      <InfoCard darkMode={darkMode} title={t('myCar.doorsAndClimate')} rows={[
        openings && {
          label: t('myCar.openings'),
          value: openings.open.length > 0 ? t('myCar.openParts', { parts: openings.open.map(part => t(`myCar.parts.${part}`)).join(', ') }) : t('myCar.allClosed'),
          tone: openings.open.length > 0 ? 'warn' : 'good'
        },
        { label: t('myCar.parkingBrake'), value: onOff(status.parkingBrake) },
        { label: t('myCar.parkingLight'), value: onOff(status.parkingLight) },
        climate && {
          label: t('myCar.climate'),
          value: isRunning && climate.remainingMinutes ? t('myCar.minutesLeft', { status: climateStatus, minutes: climate.remainingMinutes }) : climateStatus
        },
        isRunning && climate.targetC != null && { label: t('myCar.climateTarget'), value: units.temp(climate.targetC) },
        climate?.outdoorC != null && { label: t('myCar.outsideTemperature'), value: units.temp(climate.outdoorC) }
      ]} />
    </div>
  );
}
