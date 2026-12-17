/** Short texts about the state of the car, for the closed sections of My Car. */
import { readable } from '../../shared/format';
import type { Translate } from '../../shared/i18n';
import type { Alert, ChargingSummary } from './readings';
import { ATTENTION_FROM, KNOWN_PARTS } from './serviceParts';
import type { Tone } from './tones';
import { getChargeTarget, type CarStatus } from './vehicleStatus';

export interface Summary {
  text: string;
  tone: Tone;
}

const CHARGING_STATES = ['CHARGING_COMPLETED', 'CHARGING_SOC_REACHED', 'CHARGING_SOC_NOT_REACHABLE', 'CHARGING_ERROR', 'CHARGING_PAUSED', 'CHARGING_STOPPED', 'INITIALISING', 'NOT_PLUGGED', 'READY_TO_CHARGE', 'STANDBY'];

// Codes that are hard to read without a text of our own
const ALERT_TEXTS = [
  'OIL_LEVEL_MIN_WARNING', 'CHARGING_UNKNOWN', 'CHARGING_AC_RESTRICTED_DEFECT_TEMPERATURE_SENSOR', 'CHARGING_AC_RESTRICTED_DEFECT_LOCK',
  'CHARGING_AC_RESTRICTED_INFRASTRUCTURE', 'CHARGING_AC_RESTRICTED_PLUG_NOT_LOCKED'
];

export function getChargingText(summary: ChargingSummary | undefined, t: Translate) {
  const status = summary?.status ?? '';
  if (status === 'CHARGING') return t('myCar.chargingStatus');
  return t(CHARGING_STATES.includes(status) ? `myCar.chargingStates.${status}` : 'myCar.notCharging');
}

/** Cars send a code for each warning. Other formats were never seen, so use the first text in the entry. */
export const getAlertText = (alert: Alert, t: Translate) => {
  if (typeof alert === 'string') return ALERT_TEXTS.includes(alert) ? t(`myCar.alertTexts.${alert}`) : readable(alert);
  return alert.title || alert.headline || alert.text || alert.description || alert.message || readable(alert.id ?? '?');
};

export const getPartName = (id: string, t: Translate) => (KNOWN_PARTS.includes(id) ? t(`myCar.partNames.${id}`) : t('myCar.partUnnamed', { id }));

export const getClimateText = ({ status = '' }: NonNullable<CarStatus['climate']>, t: Translate) =>
  (status === 'OFF' ? t('myCar.off') : status === 'ON' ? t('myCar.on') : readable(status));

/** 'bad' when a service is overdue, 'warn' when it is near. */
export function getServiceTone(service: NonNullable<CarStatus['service']['main']>): Tone {
  if ((service.days ?? 1) < 0 || (service.kilometers ?? 1) < 0) return 'bad';
  return (service.days ?? 999) <= 30 || (service.kilometers ?? 99999) <= 1500 ? 'warn' : 'normal';
}

export function getChargingSummary({ chargingSummary, chargingSettings }: CarStatus, t: Translate): Summary {
  const target = getChargeTarget(chargingSummary, chargingSettings);
  const hasError = chargingSummary?.status === 'CHARGING_ERROR' || !!chargingSummary?.reason?.error;
  return {
    text: [getChargingText(chargingSummary, t), target != null && t('myCar.summaryTarget', { target })].filter(Boolean).join(' · '),
    tone: hasError ? 'bad' : chargingSummary?.status === 'CHARGING' ? 'good' : 'quiet'
  };
}

export function getClimateSummary({ climate, departures }: CarStatus, t: Translate): Summary {
  const active = departures?.filter(departure => departure.isEnabled).length ?? 0;
  return {
    text: [climate && t('myCar.summaryClimate', { status: getClimateText(climate, t) }), departures && t('myCar.summaryTimers', { count: active })].filter(Boolean).join(' · '),
    tone: 'quiet'
  };
}

export function getDoorsSummary({ openings, lockState }: CarStatus, t: Translate): Summary {
  const hasOpen = !!openings && openings.open.length > 0;
  const isUnlocked = lockState?.isLocked === false;
  return {
    text: [
      openings && (hasOpen ? t('myCar.openParts', { parts: openings.open.map(part => t(`myCar.parts.${part}`)).join(', ') }) : t('myCar.allClosed')),
      lockState?.isLocked != null && t(isUnlocked ? 'myCar.unlocked' : 'myCar.locked')
    ].filter(Boolean).join(' · '),
    tone: hasOpen || isUnlocked ? 'warn' : 'quiet'
  };
}

/** Everything in the service section that needs attention. */
export function getServiceSummary({ alerts, energy, service, serviceParts, softwareUpdate, softwareUpdateWarning }: CarStatus, t: Translate): Summary {
  const issues: Summary[] = [];
  const add = (text: string, tone: Tone) => issues.push({ text, tone });
  for (const alert of alerts?.critical ?? []) add(getAlertText(alert, t), 'bad');
  for (const alert of [...(alerts?.warning ?? []), ...(alerts?.info ?? [])]) add(getAlertText(alert, t), 'warn');
  if (energy && energy.status !== 'NORMAL') add(energy.actions.map(readable).join(', ') || t('myCar.energy'), energy.status === 'CRITICAL' ? 'bad' : 'warn');
  for (const [type, item] of Object.entries(service)) {
    const tone = item && getServiceTone(item);
    if (tone && tone !== 'normal') add(`${t(`myCar.${type}Service`)}: ${t(tone === 'bad' ? 'myCar.overdue' : 'myCar.summarySoon')}`, tone);
  }
  for (const { id, urgency } of serviceParts ?? []) {
    if (urgency >= ATTENTION_FROM) add(getPartName(id, t), urgency > ATTENTION_FROM ? 'bad' : 'warn');
  }
  if (softwareUpdate === 'failed') add(t('myCar.summaryUpdateFailed'), 'bad');
  if (softwareUpdate === 'available' || softwareUpdateWarning) add(t('myCar.softwareUpdate'), 'warn');
  if (issues.length === 0) return { text: t('myCar.summaryNoIssues'), tone: 'quiet' };
  return { text: issues.map(issue => issue.text).join(', '), tone: issues.some(issue => issue.tone === 'bad') ? 'bad' : 'warn' };
}

export function getPlacesSummary({ destinations, locationAlarms }: CarStatus, t: Translate): Summary {
  return {
    text: [destinations && t('myCar.summaryDestinations', { count: destinations.length }), locationAlarms && t('myCar.summaryAlarms', { count: locationAlarms.length })].filter(Boolean).join(' · '),
    tone: 'quiet'
  };
}
