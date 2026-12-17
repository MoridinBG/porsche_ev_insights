import { useMemo, useState } from 'react';
import { analyzeBattery } from '../analytics/battery';
import { calculateBenchmarks } from '../analytics/benchmarks';
import { convertDayData, convertSpeedEfficiency, convertTripTypes, getTimeViewData } from '../analytics/chartData';
import { analyzeCharging } from '../analytics/charging';
import { calculateCosts } from '../analytics/costs';
import { calculateEnvironmental } from '../analytics/environmental';
import { getDrivingInsights } from '../analytics/insights';
import { calculatePredictions } from '../analytics/predictions';
import { getVehicleById } from '../constants/porscheEvModels';
import { useTranslation } from '../i18n';
import { createUnits, getElecConsDomain, getSpeedRangeLabels, getTripTypeLabels } from '../utils/units';
import { getVehicleDisplayName } from '../utils/vehicleNames';

/** Everything that the tabs show, calculated from the trip totals and the settings. */
export function useAnalytics(data, settings, vehicleModel) {
  const { t } = useTranslation();
  const [timeView, setTimeView] = useState('month');
  const units = useMemo(() => createUnits(settings), [settings]);

  const results = useMemo(() => {
    const { unitSystem, elecConsFormat, selectedVehicleId } = settings;
    const selectedVehicle = selectedVehicleId ? getVehicleById(selectedVehicleId) : null;
    const vehicleDisplayName = getVehicleDisplayName(vehicleModel, t);
    const speedRangeLabels = getSpeedRangeLabels(unitSystem);
    const costs = calculateCosts(data, settings);
    const batteryAnalysis = analyzeBattery(data, settings, selectedVehicle);
    return {
      costs,
      batteryAnalysis,
      environmental: calculateEnvironmental(data, settings),
      predictions: calculatePredictions(data, costs),
      chargingOptimization: analyzeCharging(data, costs, settings),
      benchmarks: calculateBenchmarks(data, { batteryAnalysis, vehicleDisplayName, selectedVehicle, unitSystem, t }),
      drivingInsights: getDrivingInsights(data, { unitSystem, units, speedRangeLabels, t }),
      convertedTripTypes: convertTripTypes(data, getTripTypeLabels(unitSystem, t), units),
      convertedSpeedEfficiency: convertSpeedEfficiency(data, speedRangeLabels, units),
      convertedDayData: convertDayData(data, units, t),
      elecConsDomain: getElecConsDomain(elecConsFormat)
    };
  }, [data, settings, vehicleModel, units, t]);

  const timeViewData = useMemo(() => getTimeViewData(data, timeView, units, t), [data, timeView, units, t]);

  return { ...results, units, timeView, setTimeView, timeViewData };
}
