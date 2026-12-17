import { useTranslation, type Translate } from '../../../shared/i18n';
import { getAlertText, getClimateText, getServiceTone } from '../carSummary';
import { readable } from '../../../shared/format';
import type { Units } from '../../../shared/units';
import { getChargeTarget, type CarStatus } from '../vehicleStatus';
import { InfoTip } from '../../../shared/components/InfoTip';
import { toneClass, type Tone } from '../tones';
import type { FindAction } from './CarActions';
import { ValueButton, type ValueAction } from './ValueButton';

const UPDATE_TONES: Record<string, Tone> = { available: 'warn', failed: 'bad' };
const ENERGY_TONES: Record<string, Tone> = { NORMAL: 'good', WARNING: 'warn', CRITICAL: 'bad' };

interface Row {
  label: string;
  tip?: string;
  value?: string | null;
  tone?: Tone;
  action?: ValueAction;
}

/** List of values. Rows without a value are left out. A row with an action shows its value as a button. */
function Rows({ rows, darkMode }: { rows: (Row | false | null | undefined)[]; darkMode: boolean }) {
  return (
    <dl className="space-y-2 max-w-xl">
      {rows.map(row => row && row.value != null && (
        <div key={row.label} className="relative flex items-baseline justify-between gap-4">
          <dt className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{row.label}{row.tip && <InfoTip text={row.tip} darkMode={darkMode} />}</dt>
          <dd className={`text-sm font-medium text-right ${toneClass(row.tone, darkMode)}`}>{row.action ? <ValueButton {...row.action} value={row.value} darkMode={darkMode} /> : row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const onOff = (value: boolean | null | undefined, t: Translate) => (value == null ? null : t(value ? 'myCar.on' : 'myCar.off'));

interface DetailsProps {
  status: CarStatus;
  units: Units;
  darkMode: boolean;
}

/** A value with an action can be changed. */
export function ChargingDetails({ status, units, darkMode, find }: DetailsProps & { find: FindAction }) {
  const { t } = useTranslation();
  const { chargingSummary, chargingSettings, chargingRate } = status;
  const target = getChargeTarget(chargingSummary, chargingSettings);
  const setTarget = find('setTarget');
  return (
    <Rows darkMode={darkMode} rows={[
      { label: t('myCar.chargeTarget'), value: target != null ? `${target}%` : setTarget ? '-' : null, action: setTarget },
      // Porsche sends the charging speed in km per minute
      { label: t('myCar.chargingSpeed'), value: chargingSummary?.status === 'CHARGING' && chargingRate.kmPerMinute ? units.dist(chargingRate.kmPerMinute * 60).formatted : null },
      { label: t('myCar.batteryCare'), tip: t('myCar.tips.batteryCare'), value: onOff(chargingSettings?.batteryCareMode, t), action: find('batteryCareOn', 'batteryCareOff') },
      { label: t('myCar.plugLock'), tip: t('myCar.tips.plugLock'), value: chargingSettings?.automaticPlugState ? onOff(chargingSettings.automaticPlugState !== 'LOCK', t) : null, action: find('plugReleaseOn', 'plugReleaseOff') }
    ]} />
  );
}

export function ClimateDetails({ climate, units, darkMode }: Omit<DetailsProps, 'status'> & { climate: NonNullable<CarStatus['climate']> }) {
  const { t } = useTranslation();
  const isRunning = climate.status !== 'OFF';
  const text = getClimateText(climate, t);
  return (
    <Rows darkMode={darkMode} rows={[
      { label: t('myCar.state'), value: isRunning && climate.remainingMinutes ? t('myCar.minutesLeft', { status: text, minutes: climate.remainingMinutes }) : text },
      isRunning && climate.targetC != null && { label: t('myCar.climateTarget'), value: units.temp(climate.targetC) },
      climate.outdoorC != null && { label: t('myCar.outsideTemperature'), value: units.temp(climate.outdoorC) }
    ]} />
  );
}

export function DoorDetails({ status: { openings, parkingBrake, parkingLight }, darkMode }: Omit<DetailsProps, 'units'>) {
  const { t } = useTranslation();
  return (
    <Rows darkMode={darkMode} rows={[
      openings && {
        label: t('myCar.openings'),
        value: openings.open.length > 0 ? t('myCar.openParts', { parts: openings.open.map(part => t(`myCar.parts.${part}`)).join(', ') }) : t('myCar.allClosed'),
        tone: openings.open.length > 0 ? 'warn' : 'good'
      },
      { label: t('myCar.parkingBrake'), value: onOff(parkingBrake, t) },
      { label: t('myCar.parkingLight'), value: onOff(parkingLight, t) }
    ]} />
  );
}

export function ServiceDetails({ status: { service, alerts, energy, softwareUpdate, softwareUpdateWarning }, units, darkMode }: DetailsProps) {
  const { t } = useTranslation();
  const serviceRow = (label: string, item: CarStatus['service']['main']): Row | null => {
    if (!item) return null;
    const tone = getServiceTone(item);
    const parts = [
      item.days != null && t('myCar.inDays', { days: item.days }),
      item.kilometers != null && units.dist(item.kilometers).formatted
    ].filter(Boolean);
    return { label, value: tone === 'bad' ? t('myCar.overdue') : parts.join(` ${t('myCar.or')} `), tone };
  };
  const allAlerts = alerts && [...alerts.critical, ...alerts.warning, ...alerts.info];
  return (
    <Rows darkMode={darkMode} rows={[
      serviceRow(t('myCar.mainService'), service.main),
      serviceRow(t('myCar.intermediateService'), service.intermediate),
      serviceRow(t('myCar.oilService'), service.oil),
      allAlerts && {
        label: t('myCar.warnings'),
        tip: t('myCar.tips.warnings'),
        value: allAlerts.length > 0 ? allAlerts.map(alert => getAlertText(alert, t)).join(', ') : t('myCar.noWarnings'),
        tone: alerts.critical.length > 0 ? 'bad' : allAlerts.length > 0 ? 'warn' : 'good'
      },
      energy && {
        label: t('myCar.energy'),
        tip: t('myCar.tips.energy'),
        value: energy.actions.length > 0 ? energy.actions.map(readable).join(', ') : energy.status === 'NORMAL' ? t('myCar.noWarnings') : readable(energy.status),
        tone: ENERGY_TONES[energy.status]
      },
      !!softwareUpdate && { label: t('myCar.softwareUpdate'), value: t(`myCar.updates.${softwareUpdate}`), tone: UPDATE_TONES[softwareUpdate] },
      { label: t('myCar.softwareUpdateWarning'), value: softwareUpdateWarning, tone: 'warn' }
    ]} />
  );
}
