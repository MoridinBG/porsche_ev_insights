import { precise } from '../../shared/precise';

/** Charging habits and losses. */
export function analyzeCharging(data, costs, { batteryCapacity }) {
  if (!data) return null;

  const usableBattery = batteryCapacity; // Use user-configurable battery capacity
  const daysOfData = data.monthlyData.length * 30;
  const chargesPerWeek = daysOfData > 0 ? precise.round(precise.div(data.summary.totalChargeCycles * 7, daysOfData), 1) : 0;
  const energyPerCharge = data.summary.totalChargeCycles > 0 ? precise.div(data.summary.totalEnergy, data.summary.totalChargeCycles) : 0;
  const socUsedPerCycle = usableBattery > 0 ? Math.round((energyPerCharge / usableBattery) * 100) : 0;
  const optimalChargeRange = 60;
  const optimalEnergyPerCharge = precise.mul(usableBattery, optimalChargeRange / 100);
  const optimalDistancePerCharge = data.summary.avgConsumption > 0 ? precise.div(precise.mul(optimalEnergyPerCharge, 100), data.summary.avgConsumption) : 0;
  const chargingEfficiency = 0.90;
  const actualEnergyFromGrid = precise.div(data.summary.totalEnergy, chargingEfficiency);
  const chargingLosses = precise.sub(actualEnergyFromGrid, data.summary.totalEnergy);
  const offPeakDiscount = 0.30;
  const potentialOffPeakSavings = costs ? precise.mul(costs.electricCost, offPeakDiscount) : 0;
  const batteryFullCycles = usableBattery > 0 ? precise.round(precise.div(data.summary.totalEnergy, usableBattery), 1) : 0;

  return {
    chargesPerWeek,
    energyPerCharge: precise.round(energyPerCharge, 1),
    socUsedPerCycle,
    optimalDistancePerCharge: Math.round(optimalDistancePerCharge),
    chargingLosses: precise.round(chargingLosses, 1),
    potentialOffPeakSavings: precise.round(potentialOffPeakSavings, 2),
    batteryFullCycles,
    tripsPerCharge: data.summary.avgTripsPerCharge
  };
}
