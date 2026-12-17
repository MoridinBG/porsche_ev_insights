/** Short texts about the state of the car, for the closed sections of My Car. t is the translation function. Each returns { text, tone }. */
import { readable } from '../../shared/format';
import { ATTENTION_FROM, KNOWN_PARTS } from './serviceParts';
import { getChargeTarget } from './vehicleStatus';

const CHARGING_STATES = ['CHARGING_COMPLETED', 'CHARGING_SOC_REACHED', 'CHARGING_SOC_NOT_REACHABLE', 'CHARGING_ERROR', 'CHARGING_PAUSED', 'CHARGING_STOPPED', 'INITIALISING', 'NOT_PLUGGED', 'READY_TO_CHARGE', 'STANDBY'];

// Codes that are hard to read without a text of our own
const ALERT_TEXTS = [
  'OIL_LEVEL_MIN_WARNING', 'CHARGING_UNKNOWN', 'CHARGING_AC_RESTRICTED_DEFECT_TEMPERATURE_SENSOR', 'CHARGING_AC_RESTRICTED_DEFECT_LOCK',
  'CHARGING_AC_RESTRICTED_INFRASTRUCTURE', 'CHARGING_AC_RESTRICTED_PLUG_NOT_LOCKED'
];

export function getChargingText(summary, t) {
  if (summary?.status === 'CHARGING') return t('myCar.chargingStatus');
  return t(CHARGING_STATES.includes(summary?.status) ? `myCar.chargingStates.${summary.status}` : 'myCar.notCharging');
}

/** Cars send a code for each warning. Other formats were never seen, so use the first text in the entry. */
export const getAlertText = (alert, t) => (ALERT_TEXTS.includes(alert) ? t(`myCar.alertTexts.${alert}`) : typeof alert === 'string'
  ? readable(alert)
  : alert?.title || alert?.headline || alert?.text || alert?.description || alert?.message || readable(alert?.id) || '?');

export const getPartName = (id, t) => (KNOWN_PARTS.includes(id) ? t(`myCar.partNames.${id}`) : t('myCar.partUnnamed', { id }));

export const getClimateText = (climate, t) => (climate.status === 'OFF' ? t('myCar.off') : climate.status === 'ON' ? t('myCar.on') : readable(climate.status));

/** 'bad' when a service is overdue, 'warn' when it is near. */
export function getServiceTone(service) {
  if ((service.days ?? 1) < 0 || (service.kilometers ?? 1) < 0) return 'bad';
  return (service.days ?? 999) <= 30 || (service.kilometers ?? 99999) <= 1500 ? 'warn' : 'normal';
}

export function getChargingSummary({ chargingSummary, chargingSettings }, t) {
  const target = getChargeTarget(chargingSummary, chargingSettings);
  const hasError = chargingSummary?.status === 'CHARGING_ERROR' || !!chargingSummary?.reason?.error;
  return {
    text: [getChargingText(chargingSummary, t), target != null && t('myCar.summaryTarget', { target })].filter(Boolean).join(' · '),
    tone: hasError ? 'bad' : chargingSummary?.status === 'CHARGING' ? 'good' : 'quiet'
  };
}

export function getClimateSummary({ climate, departures }, t) {
  const active = departures?.filter(departure => departure.isEnabled).length;
  return {
    text: [climate && t('myCar.summaryClimate', { status: getClimateText(climate, t) }), departures && t('myCar.summaryTimers', { count: active })].filter(Boolean).join(' · '),
    tone: 'quiet'
  };
}

export function getDoorsSummary({ openings, lockState }, t) {
  const hasOpen = openings?.open.length > 0;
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
export function getServiceSummary({ alerts, energy, service, serviceParts, softwareUpdate, softwareUpdateWarning }, t) {
  const issues = [
    ...(alerts?.critical ?? []).map(alert => ({ text: getAlertText(alert, t), tone: 'bad' })),
    ...[...(alerts?.warning ?? []), ...(alerts?.info ?? [])].map(alert => ({ text: getAlertText(alert, t), tone: 'warn' })),
    energy && energy.status !== 'NORMAL' && { text: energy.actions.map(readable).join(', ') || t('myCar.energy'), tone: energy.status === 'CRITICAL' ? 'bad' : 'warn' },
    ...Object.entries(service).map(([type, item]) => {
      const tone = item && getServiceTone(item);
      return tone && tone !== 'normal' && { text: `${t(`myCar.${type}Service`)}: ${t(tone === 'bad' ? 'myCar.overdue' : 'myCar.summarySoon')}`, tone };
    }),
    ...(serviceParts ?? []).filter(part => part.urgency >= ATTENTION_FROM).map(part => ({ text: getPartName(part.id, t), tone: part.urgency > ATTENTION_FROM ? 'bad' : 'warn' })),
    softwareUpdate === 'failed' && { text: t('myCar.summaryUpdateFailed'), tone: 'bad' },
    (softwareUpdate === 'available' || softwareUpdateWarning) && { text: t('myCar.softwareUpdate'), tone: 'warn' }
  ].filter(Boolean);
  if (issues.length === 0) return { text: t('myCar.summaryNoIssues'), tone: 'quiet' };
  return { text: issues.map(issue => issue.text).join(', '), tone: issues.some(issue => issue.tone === 'bad') ? 'bad' : 'warn' };
}

export function getPlacesSummary({ destinations, locationAlarms }, t) {
  return {
    text: [destinations && t('myCar.summaryDestinations', { count: destinations.length }), locationAlarms && t('myCar.summaryAlarms', { count: locationAlarms.length })].filter(Boolean).join(' · '),
    tone: 'quiet'
  };
}
