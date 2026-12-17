import { TAYCAN_SPECS } from './referenceValues';
import { MI_TO_KM } from '../../shared/unitSystems';
import { precise } from '../../shared/precise';
import { unitConvert } from '../../shared/unitConvert';

/** Comparison with the official values and with other electric cars. */
export function calculateBenchmarks(data, { batteryAnalysis, vehicleDisplayName, selectedVehicle, unitSystem, t }) {
  if (!data) return null;

  const { taycanBenchmark } = TAYCAN_SPECS;
  const useEpa = unitSystem === 'imperial_us';

  // Use selected vehicle's EPA/WLTP consumption for comparison based on unit system
  const officialConsumption = useEpa
    ? (selectedVehicle?.epaMpge ? unitConvert.mpgeToKwh100km(selectedVehicle.epaMpge) : taycanBenchmark.avgConsumption)
    : (selectedVehicle?.wltpConsumption || taycanBenchmark.avgConsumption);

  // % above official (WLTP/EPA): negative = better, 0 = at official, positive = worse
  const pctAboveOfficial = data.summary.avgConsumption > 0 && officialConsumption > 0
    ? Math.round(((data.summary.avgConsumption / officialConsumption) - 1) * 100)
    : 0;

  // 1–5 star rating: performance vs vehicle's WLTP/EPA (better = 5, within 10% = 4, 20% = 3, 30% = 2, >30% = 1)
  let efficiencyRating;
  if (pctAboveOfficial < 0) efficiencyRating = 5;
  else if (pctAboveOfficial <= 10) efficiencyRating = 4;
  else if (pctAboveOfficial <= 20) efficiencyRating = 3;
  else if (pctAboveOfficial <= 30) efficiencyRating = 2;
  else efficiencyRating = 1;
  const shortTripPenalty = data.summary.shortTripsPct > 50 ? 'High' : data.summary.shortTripsPct > 30 ? 'Moderate' : 'Low';
  const microTripPct = data.tripTypes.find(t => t.type === 'Micro (<5km)')?.count || 0;
  const microTripRatio = data.summary.totalTrips > 0 ? precise.round(precise.div(microTripPct, data.summary.totalTrips) * 100, 1) : 0;

  // Build vehicle names for comparison chart
  // Extract short model name and translation key from selected vehicle
  const getVehicleTranslationKey = (vehicleName) => {
    if (!vehicleName) return { key: 'yourPorsche', shortName: 'Porsche' };
    const nameLower = vehicleName.toLowerCase();
    if (nameLower.includes('audi') || nameLower.includes('e-tron gt')) return { key: 'yourEtronGT', shortName: 'e-tron GT' };
    if (nameLower.includes('cross turismo')) return { key: 'yourTaycanCT', shortName: 'Taycan Cross Turismo' };
    if (nameLower.includes('sport turismo')) return { key: 'yourTaycanST', shortName: 'Taycan Sport Turismo' };
    if (nameLower.includes('macan')) return { key: 'yourMacan', shortName: 'Macan Electric' };
    if (nameLower.includes('cayenne')) return { key: 'yourCayenne', shortName: 'Cayenne Electric' };
    if (nameLower.includes('taycan')) return { key: 'yourTaycan', shortName: 'Taycan' };
    return { key: 'yourPorsche', shortName: 'Porsche' };
  };

  const { key: translationKey, shortName: shortModelName } = selectedVehicle
    ? getVehicleTranslationKey(selectedVehicle.name)
    : { key: 'yourPorsche', shortName: vehicleDisplayName?.modelShort || 'Porsche' };
  const yourVehicleName = t(`benchmark.${translationKey}`);

  // Use EPA or WLTP label based on unit system
  const officialLabel = useEpa ? 'EPA' : 'WLTP';
  const benchmarkLabel = selectedVehicle ? `${shortModelName} ${officialLabel}` : (vehicleDisplayName?.avgLabel || 'Porsche Avg');

  // Build competitors list: Your real-world data vs official rating + other EVs for context
  // Use EPA values for US, WLTP for others
  const officialBenchmarkConsumption = useEpa
    ? (selectedVehicle?.epaMpge ? unitConvert.mpgeToKwh100km(selectedVehicle.epaMpge) : 24.8)
    : (selectedVehicle?.wltpConsumption || 24.8);
  const officialBenchmarkRange = useEpa
    ? (selectedVehicle?.epaRange ? precise.mul(selectedVehicle.epaRange, MI_TO_KM) : TAYCAN_SPECS.officialRange)
    : (selectedVehicle?.wltpRange || TAYCAN_SPECS.officialRange);

  // Competitor EVs - use EPA values for US, WLTP for others
  // EPA: Model S ~120 MPGe, 405 mi; EQS ~97 MPGe, 350 mi; i7 ~85 MPGe, 318 mi
  // WLTP: Model S ~18.5 kWh/100km, 652 km; EQS ~20.5 kWh/100km, 640 km; i7 ~22 kWh/100km, 610 km
  const modelSConsumption = useEpa ? unitConvert.mpgeToKwh100km(120) : 18.5;
  const modelSRange = useEpa ? precise.mul(405, MI_TO_KM) : 652;
  const eqsConsumption = useEpa ? unitConvert.mpgeToKwh100km(97) : 20.5;
  const eqsRange = useEpa ? precise.mul(350, MI_TO_KM) : 640;
  const i7Consumption = useEpa ? unitConvert.mpgeToKwh100km(85) : 22.0;
  const i7Range = useEpa ? precise.mul(318, MI_TO_KM) : 610;

  const competitors = [
    { name: yourVehicleName, consumption: data.summary.avgConsumption, range: batteryAnalysis?.realWorldRange || 0 },
    { name: benchmarkLabel, consumption: officialBenchmarkConsumption, range: officialBenchmarkRange },
    { name: 'Model S', consumption: modelSConsumption, range: modelSRange },
    { name: 'EQS', consumption: eqsConsumption, range: eqsRange },
    { name: 'BMW i7', consumption: i7Consumption, range: i7Range }
  ];

  return {
    pctAboveOfficial,
    efficiencyRating,
    shortTripPenalty,
    microTripRatio,
    competitors,
    useEpa,
    officialLabel,
    benchmarkLabel,
    officialConsumption: officialBenchmarkConsumption,
    officialMpge: useEpa ? (selectedVehicle?.epaMpge || 80) : null,
    drivingProfile: data.summary.avgTripDistance < 15 ? t('drivingProfiles.urbanCommuter')
      : data.summary.avgTripDistance < 30 ? t('drivingProfiles.mixedUse')
      : t('drivingProfiles.highwayCruiser')
  };
}
