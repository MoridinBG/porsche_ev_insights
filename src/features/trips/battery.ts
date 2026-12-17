import { TAYCAN_SPECS } from './referenceValues';
import { MI_TO_KM } from '../../shared/unitSystems';
import { precise } from '../../shared/precise';
import { unitConvert } from '../../shared/unitConvert';

/** Real range and consumption compared with the official values. */
export function analyzeBattery(data, { batteryCapacity, unitSystem }, selectedVehicle) {
  if (!data) return null;

  // Use EPA values for imperial_us, WLTP for metric/imperial_uk
  const useEpa = unitSystem === 'imperial_us';

  // Get official range and consumption based on unit system
  // For EPA: range is in miles, consumption will be converted to user's format
  // For WLTP: range is in km, consumption is kWh/100km
  const officialRangeKm = useEpa
    ? (selectedVehicle?.epaRange ? precise.mul(selectedVehicle.epaRange, MI_TO_KM) : TAYCAN_SPECS.officialRange)
    : (selectedVehicle?.wltpRange || TAYCAN_SPECS.officialRange);

  // For consumption comparison, we need kWh/100km internally
  // EPA MPGe can be converted: kWh/100km = 3370 / (MPGe * 1.60934)
  const officialConsumption = useEpa
    ? (selectedVehicle?.epaMpge ? unitConvert.mpgeToKwh100km(selectedVehicle.epaMpge) : TAYCAN_SPECS.officialConsumption)
    : (selectedVehicle?.wltpConsumption || TAYCAN_SPECS.officialConsumption);

  // Store the display values (in user's preferred units)
  const officialRangeMiles = useEpa
    ? (selectedVehicle?.epaRange || Math.round(unitConvert.kmToMi(TAYCAN_SPECS.officialRange)))
    : null;
  const officialMpge = useEpa ? (selectedVehicle?.epaMpge || 80) : null;

  const usableBattery = batteryCapacity; // Use user-configurable battery capacity

  const realWorldRange = data.summary.avgConsumption > 0
    ? precise.div(precise.mul(usableBattery, 100), data.summary.avgConsumption)
    : 0;
  const rangeEfficiency = officialRangeKm > 0 ? Math.round((realWorldRange / officialRangeKm) * 100) : 0;
  const energyPerTrip = data.summary.totalTrips > 0 ? precise.div(data.summary.totalEnergy, data.summary.totalTrips) : 0;
  const tripsPerFullCharge = energyPerTrip > 0 ? Math.floor(usableBattery / energyPerTrip) : 0;
  const distancePerCharge = data.summary.totalChargeCycles > 0 ? precise.div(data.summary.totalDistance, data.summary.totalChargeCycles) : 0;
  const batteryPerTrip = usableBattery > 0 ? precise.round(precise.div(energyPerTrip, usableBattery) * 100, 1) : 0;
  const consumptionVsOfficial = officialConsumption > 0 ? Math.round(((data.summary.avgConsumption / officialConsumption) - 1) * 100) : 0;
  const monthlyConsumptions = data.monthlyData.filter(m => m.consumption > 0).map(m => m.consumption);
  const bestMonth = monthlyConsumptions.length > 0 ? Math.min(...monthlyConsumptions) : 0;
  const worstMonth = monthlyConsumptions.length > 0 ? Math.max(...monthlyConsumptions) : 0;
  const seasonalVariation = bestMonth > 0 ? Math.round(((worstMonth / bestMonth) - 1) * 100) : 0;

  return {
    realWorldRange: Math.round(realWorldRange),
    officialRange: officialRangeKm, // Always in km internally
    officialRangeMiles, // EPA range in miles (null if not using EPA)
    officialConsumption, // Always in kWh/100km internally
    officialMpge, // EPA MPGe (null if not using EPA)
    useEpa, // Flag to indicate which standard is being used
    rangeEfficiency,
    energyPerTrip: precise.round(energyPerTrip, 2),
    tripsPerFullCharge,
    distancePerCharge: Math.round(distancePerCharge),
    batteryPerTrip,
    consumptionVsOfficial,
    bestMonth,
    worstMonth,
    seasonalVariation
  };
}
