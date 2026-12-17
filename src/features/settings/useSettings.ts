import { useCallback, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../../shared/storageKeys';
import { safeStorage } from '../../shared/storage';

export const DEFAULT_SETTINGS = {
  electricityPrice: 0.25,
  petrolPrice: 1.80,
  petrolConsumption: 8.0,
  batteryCapacity: 83.7,
  unitSystem: 'metric',
  currency: 'EUR',
  fuelConsFormat: 'L/100km',
  elecConsFormat: 'kWh/100km',
  selectedVehicleId: null,
  pressureUnit: 'bar'
};

// The first format of each list is the default for the unit system
const UNIT_DEFAULTS = {
  metric: { currency: 'EUR', fuel: ['L/100km', 'km/L'], electric: ['kWh/100km', 'km/kWh'] },
  imperial_uk: { currency: 'GBP', fuel: ['mpg'], electric: ['mi/kWh', 'kWh/mi', 'kWh/100mi'] },
  imperial_us: { currency: 'USD', fuel: ['mpg'], electric: ['MPGe', 'mi/kWh', 'kWh/mi', 'kWh/100mi'] }
};

/** Fills in missing values, and replaces formats that do not fit the unit system. */
export function completeSettings(saved, fallback = DEFAULT_SETTINGS) {
  const settings = {};
  for (const key of Object.keys(DEFAULT_SETTINGS)) settings[key] = saved?.[key] ?? fallback[key];
  if (!UNIT_DEFAULTS[settings.unitSystem]) settings.unitSystem = DEFAULT_SETTINGS.unitSystem;
  const { fuel, electric } = UNIT_DEFAULTS[settings.unitSystem];
  if (!fuel.includes(settings.fuelConsFormat)) settings.fuelConsFormat = fuel[0];
  if (!electric.includes(settings.elecConsFormat)) settings.elecConsFormat = electric[0];
  return settings;
}

/** A new unit system also selects its usual currency. */
export function changeUnitSystem(settings, unitSystem) {
  return completeSettings({ ...settings, unitSystem, currency: UNIT_DEFAULTS[unitSystem].currency });
}

/** User settings, saved in the browser. Returns the values, and one setter for each value. */
export function useSettings() {
  const [settings, setSettings] = useState(() => completeSettings(safeStorage.get(STORAGE_KEYS.SETTINGS)));

  useEffect(() => {
    safeStorage.set(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  const setters = useMemo(() => {
    const result = {};
    for (const key of Object.keys(DEFAULT_SETTINGS)) {
      result[`set${key[0].toUpperCase()}${key.slice(1)}`] = value => setSettings(prev => ({ ...prev, [key]: value }));
    }
    result.setUnitSystem = value => setSettings(prev => changeUnitSystem(prev, value));
    return result;
  }, []);

  /** Replaces the settings with those of a backup. The backup may come from an older version. */
  const restoreSettings = useCallback(saved => setSettings(prev => completeSettings(saved, {
    ...DEFAULT_SETTINGS, selectedVehicleId: prev.selectedVehicleId, pressureUnit: prev.pressureUnit
  })), []);

  return { settings, setters, restoreSettings };
}
