/**
 * Battery level (%) at which charging stops, or null when the car does not say.
 * Newer cars send a target and also report mode DIRECT, so DIRECT alone does not mean 100%.
 */
export function getChargeTarget(summary, settings) {
  return summary?.targetSoC
    ?? settings?.targetSoc
    ?? (summary?.mode === 'DIRECT' ? 100 : summary?.chargingProfile?.minSoC)
    ?? null;
}

/** Distance in km. The field name differs between cars. */
export const getKilometers = (value) => value?.kilometers ?? value?.valueInKilometers ?? null;
