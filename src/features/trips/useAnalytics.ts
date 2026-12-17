import { useMemo, useState } from 'react';
import { analyzeBattery } from './battery';
import { calculateBenchmarks } from './benchmarks';
import { convertDayData, convertSpeedEfficiency, convertTripTypes, getTimeViewData } from './chartData';
import { analyzeCharging } from './charging';
import { calculateCosts } from './costs';
import { calculateEnvironmental } from './environmental';
import { getDrivingInsights } from './insights';
import { calculatePredictions } from './predictions';
import { getVehicleById } from '../car/models';
import { useTranslation } from '../../shared/i18n';
import { createUnits, getElecConsDomain, getSpeedRangeLabels, getTripTypeLabels } from '../../shared/units';
import { getVehicleDisplayName } from './vehicleNames';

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
