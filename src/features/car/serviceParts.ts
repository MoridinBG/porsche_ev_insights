import type { Readings } from './readings';

/** Parts that the car watches for wear. The numbers and levels come from the My Porsche apps. */
export const ATTENTION_FROM = 3; // Medium
export const KNOWN_PARTS = [
  '0003', '0005', '0007', '0008', '0009', '0010', '0011', '0012', '0016', '0017', '0018', '0021', '0034', '0037', '0042', '0043', '0045', '0047',
  '0501', '0502', '0503', '0504', '0511', '0512', '0513', '0514'
];

/**
 * Most urgent first. Returns null when the car does not report parts. urgency is 0 (unknown) to 5 (very high).
 * Remaining values stay as Porsche sends them: 0 is used up, -1 is not available, null is not sent.
 */
export function parseServiceParts(value?: Readings['SERVICE_PREDICTIONS']) {
  if (!Array.isArray(value?.list)) return null;
  return value.list
    .filter(part => part.isVisible && part.isActive)
    .map(part => ({
      id: part.id,
      urgency: part.criticality && part.criticality >= 1 && part.criticality <= 5 ? part.criticality : 0,
      kilometers: part.remainingLifeTimeKm ?? null,
      percent: part.remainingLifeTimePercent ?? null,
      days: part.remainingLifeTimeDays ?? null,
      resetTime: part.timestampLastReset ?? null,
      resetKilometers: part.odometerLastReset ?? null
    }))
    .sort((a, b) => b.urgency - a.urgency || a.id.localeCompare(b.id));
}

export type ServicePart = NonNullable<ReturnType<typeof parseServiceParts>>[number];
