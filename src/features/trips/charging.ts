import { precise } from '../../shared/precise';
import type { Costs } from './costs';
import type { TripTotals } from './statistics';

const CHARGING_EFFICIENCY = 0.9;
const OFF_PEAK_DISCOUNT = 0.3;

/** Charging habits and losses. */
export function analyzeCharging({ summary, monthlyData }: TripTotals, costs: Costs, batteryKwh: number) {
  const energyPerCharge = precise.div(summary.totalEnergy, summary.totalChargeCycles);
  return {
    chargesPerWeek: precise.round(precise.div(summary.totalChargeCycles * 7, monthlyData.length * 30), 1),
    energyPerCharge: precise.round(energyPerCharge, 1),
    socUsedPerCycle: Math.round(precise.div(energyPerCharge, batteryKwh) * 100),
    chargingLosses: precise.round(summary.totalEnergy / CHARGING_EFFICIENCY - summary.totalEnergy, 1),
    potentialOffPeakSavings: precise.round(costs.electricCost * OFF_PEAK_DISCOUNT, 2),
    batteryFullCycles: precise.round(precise.div(summary.totalEnergy, batteryKwh), 1)
  };
}

export type ChargingAnalysis = ReturnType<typeof analyzeCharging>;
