import { useState, type ReactNode } from 'react';
import { DEFAULT_BATTERY_KWH, getCarLabel, getCarModel, type Car } from '../../car/car';
import { findModel, getModelsByLine } from '../../car/models';
import { useIsConnected } from '../../connection/useIsConnected';
import { logout } from '../../connection/session';
import { useTranslation, SUPPORTED_LANGUAGES } from '../../../shared/i18n';
import { CURRENCIES, ELECTRIC_FORMATS, FUEL_FORMATS, UNIT_SYSTEMS, type UnitSystem } from '../../../shared/unitSystems';
import { petrolConsumption, petrolPrice } from '../../../shared/units';
import { changeUnitSystem, type Preferences } from '../preferences';
import { getGridIntensity, getRegionName, GRID_INTENSITY } from '../../trips/gridIntensity';
import { ConvertedInput } from './ConvertedInput';
import type { ThemeMode } from '../useTheme';

interface SettingsPageProps {
  /** Model and battery size belong to this car. */
  car: Car | null;
  onCarChange: (changes: Pick<Car, 'modelId' | 'batteryKwh'>) => void;
  preferences: Preferences;
  onPreferencesChange: (preferences: Preferences) => void;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  darkMode: boolean;
  onUpload: () => void;
  onConnect: () => void;
  /** Null when the current car is not in the connected account. */
  onDownload: (() => void) | null;
  onClear: () => void;
  onBackup: () => void;
  onRestore: (file: File) => void;
}

export function SettingsPage({
  car, onCarChange, preferences, onPreferencesChange, themeMode, setThemeMode, darkMode, onUpload, onConnect, onDownload, onClear, onBackup, onRestore
}: SettingsPageProps) {
  const { t, language, setLanguage } = useTranslation();
  const porscheConnected = useIsConnected();
  const [loggingOut, setLoggingOut] = useState(false);
  const { unitSystem, currency, fuelConsFormat, elecConsFormat, pressureUnit, electricityPrice, petrolPricePerLiter, petrolLitersPer100Km } = preferences;
  const change = (changes: Partial<Preferences>) => onPreferencesChange({ ...preferences, ...changes });
  const themes: { value: ThemeMode; label: string; icon: ReactNode }[] = [
    { value: 'auto', label: t('settings.themeAuto'), icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )},
    { value: 'light', label: t('settings.themeLight'), icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    )},
    { value: 'dark', label: t('settings.themeDark'), icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
      </svg>
    )}
  ];

  const handlePorscheLogout = async () => {
    setLoggingOut(true);
    await logout();
    setLoggingOut(false);
  };

  const selectedVehicle = getCarModel(car);
  const countries = Object.keys(GRID_INTENSITY).map(code => ({ code, name: getRegionName(code, language) })).sort((a, b) => a.name.localeCompare(b.name, language));
  const fieldClass = `w-full px-3 py-1.5 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`;
  const labelClass = 'block text-xs mb-1 text-zinc-500';

  return (
    <div className="space-y-6">
      <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.title')}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {/* Vehicle Settings */}
        {car && <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
          <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.vehicleSettings')}: {getCarLabel(car)}</h3>
          <div className="space-y-3">
            <div>
              <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.vehicleModel')}</label>
              <select
                aria-label={t('settings.vehicleModel')} value={car.modelId ?? ''}
                onChange={event => onCarChange({ modelId: event.target.value || null, batteryKwh: findModel(event.target.value)?.usableBattery ?? car.batteryKwh })}
                className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
              >
                <option value="">{t('settings.selectVehicle')}</option>
                {Object.entries(getModelsByLine()).map(([groupName, vehicles]) => (
                  vehicles.length > 0 && (
                    <optgroup key={groupName} label={groupName}>
                      {vehicles.map(v => (
                        <option key={v.id} value={v.id}>{v.name}</option>
                      ))}
                    </optgroup>
                  )
                ))}
              </select>
            </div>
            {selectedVehicle && (
              <div className={`p-2 rounded-lg text-xs ${darkMode ? 'bg-zinc-800/50 text-zinc-400' : 'bg-zinc-100 text-zinc-600'}`}>
                <div className="flex justify-between mb-1">
                  <span>{t('settings.grossBattery')}:</span>
                  <span className="font-medium">{selectedVehicle.grossBattery} kWh</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>{t('settings.usableBatterySpec')}:</span>
                  <span className="font-medium">{selectedVehicle.usableBattery} kWh</span>
                </div>
                {unitSystem === 'imperial_us' ? (
                  <>
                    <div className="flex justify-between mb-1">
                      <span>{t('settings.epaRange')}:</span>
                      <span className="font-medium">{selectedVehicle.epaRange} mi</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('settings.epaMpge')}:</span>
                      <span className="font-medium">{selectedVehicle.epaMpge} MPGe</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between mb-1">
                      <span>{t('settings.wltpRange')}:</span>
                      <span className="font-medium">{selectedVehicle.wltpRange} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('settings.wltpConsumption')}:</span>
                      <span className="font-medium">{selectedVehicle.wltpConsumption} kWh/100km</span>
                    </div>
                  </>
                )}
              </div>
            )}
            <div>
              <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.batteryCapacity')}</label>
              <input type="number" step="0.1" aria-label={t('settings.batteryCapacity')} value={car.batteryKwh} onChange={event => onCarChange({ modelId: car.modelId, batteryKwh: parseFloat(event.target.value) || DEFAULT_BATTERY_KWH })} className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`} />
            </div>
            <p className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
              {t('settings.batteryCapacityHelp')}
            </p>
          </div>
        </div>}

        {/* Language & Units */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
          <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.languageAndUnits')}</h3>
          <div className="space-y-3">
            <div>
              <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.languageLabel')}</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
              >
                {SUPPORTED_LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.nativeName} ({lang.name})</option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.unitSystem')}</label>
              <select value={unitSystem} onChange={event => onPreferencesChange(changeUnitSystem(preferences, event.target.value as UnitSystem))} className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}>
                {Object.entries(UNIT_SYSTEMS).map(([key]) => (
                  <option key={key} value={key}>{t(`unitSystems.${key}`)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.currency')}</label>
              <select value={currency} onChange={event => change({ currency: event.target.value })} className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}>
                {Object.entries(CURRENCIES).map(([key, curr]) => (
                  <option key={key} value={key}>{curr.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.fuelConsumption')}</label>
              <select
                value={fuelConsFormat}
                onChange={event => change({ fuelConsFormat: event.target.value })}
                className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
                disabled={FUEL_FORMATS[unitSystem].length === 1}
              >
                {FUEL_FORMATS[unitSystem].map(format => <option key={format} value={format}>{format}</option>)}
              </select>
            </div>
            <div>
              <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.electricConsumption')}</label>
              <select
                value={elecConsFormat}
                onChange={event => change({ elecConsFormat: event.target.value })}
                className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
              >
                {ELECTRIC_FORMATS[unitSystem].map(format => <option key={format} value={format}>{format}</option>)}
              </select>
            </div>
            <div>
              <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.pressureUnit')}</label>
              <select
                value={pressureUnit}
                onChange={event => change({ pressureUnit: event.target.value })}
                className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
              >
                <option value="bar">bar</option>
                <option value="psi">PSI</option>
              </select>
            </div>
            <p className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
              {t('settings.distanceUnit')}: {UNIT_SYSTEMS[unitSystem].distance} | {t('settings.speedUnit')}: {UNIT_SYSTEMS[unitSystem].speed}
            </p>
          </div>
        </div>

        {/* Environment */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
          <h3 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.environment')}</h3>
          <div className="space-y-2">
            <div>
              <label className={labelClass}>{t('settings.country')}</label>
              <select
                aria-label={t('settings.country')} value={preferences.country} className={fieldClass}
                onChange={event => change(event.target.value === 'custom'
                  ? { country: 'custom', customGridCo2: getGridIntensity(preferences) }
                  : { country: event.target.value, customGridCo2: null })}
              >
                {countries.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
                <option value="custom">{t('settings.customCountry')}</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>{t('settings.gridCo2')}</label>
              <input
                type="number" step="1" aria-label={t('settings.gridCo2')} value={getGridIntensity(preferences)} className={fieldClass}
                onChange={event => change({ country: 'custom', customGridCo2: parseFloat(event.target.value) || 0 })}
              />
            </div>
            <p className="text-xs text-zinc-500">{t('settings.gridSource')}</p>
          </div>
        </div>

        {/* Cost Settings + Theme (stacked) */}
        <div className="flex flex-col gap-4 h-full">
          {/* Cost Settings */}
          <div className={`flex-1 p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
            <h3 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.costSettings')}</h3>
            <div className="space-y-2">
              <div>
                <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.electricityPrice')} ({CURRENCIES[currency].symbol}/kWh)</label>
                <input type="number" step="0.01" value={electricityPrice} onChange={event => change({ electricityPrice: parseFloat(event.target.value) || 0 })} className={`w-full px-3 py-1.5 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`} />
              </div>
              <div>
                <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.petrolPrice')} ({CURRENCIES[currency].symbol}/{unitSystem === 'imperial_us' ? 'gal' : 'L'})</label>
                <ConvertedInput
                  label={t('settings.petrolPrice')} step="0.01" value={petrolPricePerLiter}
                  toShown={price => petrolPrice.fromLiter(price, unitSystem)} toStored={price => petrolPrice.toLiter(price, unitSystem)}
                  onChange={price => change({ petrolPricePerLiter: price })}
                  className={`w-full px-3 py-1.5 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
                />
              </div>
              <div>
                <label className={`block text-xs mb-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{t('settings.petrolConsumption')} ({fuelConsFormat})</label>
                <ConvertedInput
                  label={t('settings.petrolConsumption')} step="0.1" value={petrolLitersPer100Km}
                  toShown={liters => petrolConsumption.fromLiters(liters, unitSystem, fuelConsFormat)}
                  toStored={value => petrolConsumption.toLiters(value, unitSystem, fuelConsFormat)}
                  onChange={liters => change({ petrolLitersPer100Km: liters })}
                  className={`w-full px-3 py-1.5 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
                />
              </div>
              <div>
                <label className={labelClass}>{t('settings.chargingEfficiency')}</label>
                <input
                  type="number" step="1" min="50" max="100" aria-label={t('settings.chargingEfficiency')} value={preferences.chargingEfficiency}
                  onChange={event => change({ chargingEfficiency: parseFloat(event.target.value) || 0 })} className={fieldClass}
                />
              </div>
              <label className={`flex items-center gap-2 text-sm ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                <input type="checkbox" role="switch" checked={preferences.offPeakEnabled} onChange={event => change({ offPeakEnabled: event.target.checked })} />
                {t('settings.offPeakTariff')}
              </label>
              {preferences.offPeakEnabled && (
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className={labelClass}>{t('settings.offPeakStart')}</label>
                    <input type="time" aria-label={t('settings.offPeakStart')} value={preferences.offPeakStart} onChange={event => event.target.value && change({ offPeakStart: event.target.value })} className={fieldClass} />
                  </div>
                  <div>
                    <label className={labelClass}>{t('settings.offPeakEnd')}</label>
                    <input type="time" aria-label={t('settings.offPeakEnd')} value={preferences.offPeakEnd} onChange={event => event.target.value && change({ offPeakEnd: event.target.value })} className={fieldClass} />
                  </div>
                  <div>
                    <label className={labelClass}>{t('settings.offPeakPrice')} ({CURRENCIES[currency].symbol}/kWh)</label>
                    <input type="number" step="0.01" aria-label={t('settings.offPeakPrice')} value={preferences.offPeakPrice} onChange={event => change({ offPeakPrice: parseFloat(event.target.value) || 0 })} className={fieldClass} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Theme Settings */}
          <div className={`flex-1 p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
            <h3 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.theme')}</h3>
            <div className="space-y-2">
              {themes.map(option => (
                <button
                  key={option.value}
                  onClick={() => setThemeMode(option.value)}
                  className={`w-full px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-3 transition-colors ${
                    themeMode === option.value
                      ? 'bg-sky-500 text-white'
                      : darkMode
                        ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {option.icon}
                  <span>{option.label}</span>
                  {themeMode === option.value && (
                    <svg className="w-4 h-4 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
          <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.dataManagement')}</h3>
          <div className="space-y-3">
            <button onClick={onUpload} className="w-full px-3 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium transition-colors"><span className="inline-flex items-center gap-2"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>{t('settings.uploadCsvFiles')}</span></button>
            {car && (
              <button onClick={onClear} className="w-full px-3 py-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 text-sm font-medium border border-red-500/20 transition-colors">{t('settings.clearAllData')}</button>
            )}
          </div>
        </div>

        {/* Porsche Connect */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
          <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.porscheConnect')}</h3>
          <div className="space-y-3">
            {porscheConnected ? (
              <>
                <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${darkMode ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-50 text-emerald-600'}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm">{t('settings.porscheConnected')}</span>
                </div>
                <button
                  onClick={onDownload ?? undefined} disabled={!onDownload}
                  className={`w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'}`}
                >
                  <span className="inline-flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>
                    {t('settings.syncData')}
                  </span>
                </button>
                <button
                  onClick={handlePorscheLogout}
                  disabled={loggingOut}
                  className="w-full px-3 py-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 text-sm font-medium border border-red-500/20 transition-colors disabled:opacity-50"
                >
                  {loggingOut ? t('common.loading') : t('settings.porscheLogout')}
                </button>
              </>
            ) : (
              <>
                <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  {t('settings.porscheConnectDesc')}
                </p>
                <button
                  onClick={onConnect}
                  className="w-full px-3 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                    </svg>
                    {t('settings.connectToPorsche')}
                  </span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Backup & Restore */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
          <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t('settings.backupRestore')}</h3>
          <div className="space-y-3">
            <button onClick={onBackup} disabled={!car} className={`w-full px-3 py-2.5 rounded-lg disabled:opacity-50 text-sm font-medium transition-colors ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'}`}><span className="inline-flex items-center gap-2"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>{t('settings.downloadBackupWithVin')}</span></button>
            <label className={`w-full px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center cursor-pointer transition-colors ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'}`}>
              <span className="inline-flex items-center gap-2"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>{t('settings.restoreBackup')}</span>
              <input type="file" accept=".json" className="hidden" onChange={event => event.target.files?.[0] && onRestore(event.target.files[0])} />
            </label>
          </div>
        </div>
      </div>

      {/* Vehicle Specs Notes */}
      <div className={`p-4 rounded-xl ${darkMode ? 'bg-sky-500/5 border-sky-500/20' : 'bg-sky-500/10 border-sky-500/30'} border`}>
        <div className="flex items-start gap-3">
          <span className={`${darkMode ? 'text-sky-400' : 'text-sky-600'}`}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
          </span>
          <div>
            <h4 className={`font-semibold text-sm mb-2 ${darkMode ? 'text-sky-400' : 'text-sky-700'}`}>{t('settings.vehicleNotesTitle')}</h4>
            <ul className={`text-xs space-y-1 ${darkMode ? 'text-sky-400/80' : 'text-sky-600'}`}>
              {unitSystem === 'imperial_us' ? (
                <>
                  <li><span className="font-medium">EPA</span>: {t('settings.noteEpa')}</li>
                  <li><span className="font-medium">MPGe</span>: {t('settings.noteMpge')}</li>
                </>
              ) : (
                <li><span className="font-medium">WLTP</span>: {t('settings.noteWltp')}</li>
              )}
              <li><span className="font-medium">PB</span>: {t('settings.notePb')}</li>
              <li><span className="font-medium">PB+</span>: {t('settings.notePbPlus')}</li>
              <li><span className="font-medium">J1.1</span>: {t('settings.noteJ11')}</li>
              <li><span className="font-medium">J1.2</span>: {t('settings.noteJ12')}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className={`p-4 rounded-xl ${darkMode ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-emerald-500/10 border-emerald-500/30'} border`}>
        <div className="flex items-start gap-3">
          <span className={`${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg></span>
          <div>
            <h4 className={`font-semibold text-sm mb-1 ${darkMode ? 'text-emerald-400' : 'text-emerald-700'}`}>{t('settings.privacyNoticeTitle')}</h4>
            <p className={`text-xs ${darkMode ? 'text-emerald-400/80' : 'text-emerald-600'}`}>{t('settings.privacyNoticeText')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
