import type { ChargeSession } from '../car/chargeSessions';
import type { Preferences } from '../settings/preferences';
import { analyzeCycles } from './chargeCycles';
import { analyzeSessions } from './chargeSessionStats';
import { gridEnergy } from './energy';
import type { TripTotals } from './statistics';
import type { TripHistory } from './trip';

/** Charging from the charge cycles, the AC sessions and the energy of the trips. */
export function analyzeCharging({ summary }: TripTotals, { trips, chargeCycles }: TripHistory, sessions: ChargeSession[], batteryKwh: number | null, preferences: Preferences) {
  const energy = summary.energyDistance > 0 ? summary.totalEnergy : null;
  return {
    cycles: analyzeCycles(chargeCycles, trips, batteryKwh),
    history: sessions.toSorted((a, b) => Date.parse(b.start) - Date.parse(a.start)),
    sessions: analyzeSessions(sessions, preferences),
    /** Battery capacities driven */
    fullEquivalentCycles: energy !== null && batteryKwh ? energy / batteryKwh : null,
    /** kWh, estimated with the charging efficiency */
    losses: energy !== null ? gridEnergy(energy, preferences.chargingEfficiency) - energy : null
  };
}

export type ChargingAnalysis = ReturnType<typeof analyzeCharging>;
