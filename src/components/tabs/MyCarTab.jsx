import { useOpenSections } from '../../hooks/useOpenSections';
import { useTranslation } from '../../i18n';
import { CHARGING_ACTIONS, CHARGING_SETTINGS, QUICK_ACTIONS } from '../../utils/carActions';
import { getChargingSummary, getClimateSummary, getDoorsSummary, getPlacesSummary, getServiceSummary } from '../../utils/carSummary';
import { toPosition } from '../../utils/places';
import { BatteryLevel } from '../car/BatteryLevel';
import { Block } from '../car/Block';
import { BreakdownCall } from '../car/BreakdownCall';
import { CarActions } from '../car/CarActions';
import { ChargeHistory } from '../car/ChargeHistory';
import { Charging } from '../car/Charging';
import { DataAge } from '../car/DataAge';
import { Departures } from '../car/Departures';
import { Destinations } from '../car/Destinations';
import { ChargingDetails, ClimateDetails, DoorDetails, ServiceDetails } from '../car/Details';
import { ImageCarousel } from '../car/ImageCarousel';
import { LocationAlarms } from '../car/LocationAlarms';
import { LocationMap } from '../car/LocationMap';
import { Section } from '../car/Section';
import { ServiceParts } from '../car/ServiceParts';
import { StatusCard } from '../car/StatusCard';
import { TirePressure } from '../car/TirePressure';

/** Porsche sends only "J1" for a Taycan, so the model year tells which version it is. Other models keep their code. */
function inferGeneration(apiGeneration, modelYear) {
  if (apiGeneration !== 'J1') return apiGeneration || null;
  const year = parseInt(modelYear, 10);
  if (year >= 2025) return 'J1.2';
  return year >= 2020 ? 'J1.1' : apiGeneration;
}

export function MyCarTab({
  darkMode,
  units,
  vehicleData, // Live vehicle data from API
  onConnect, // Callback to open Porsche Connect modal
  availableVehicles = [], // List of vehicles for multi-vehicle accounts
  selectedVin, // Currently selected VIN
  onVehicleChange, // Callback when user selects a different vehicle
  wake, // Refresh from the car, see useCarWake
  chargeSessions = [], // Past charges of this car, see useChargeHistory
  command, // Remote control, see useCarCommand
}) {
  const { t } = useTranslation();
  const { open, toggle } = useOpenSections();

  if (!vehicleData) {
    return (
      <div className={`p-8 rounded-2xl border text-center ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <svg className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-zinc-600' : 'text-zinc-300'}`} viewBox="0 0 381.678 381.678" fill="currentColor">
          <path d="M374.989,190.691l-10.216-6.854l-7.761-21.44c-1.352-3.734-4.785-6.315-8.749-6.575l-107.727-7.065l-31.874-22.369c-16.114-11.308-36.34-15.188-55.494-10.644l-23.529,5.583c-25.215,5.982-49.437,15.61-71.846,28.436c-0.313-0.03-0.629-0.048-0.95-0.048H29.985l-9.074-9.074c-3.905-3.905-10.237-3.905-14.143,0c-3.905,3.905-3.905,10.237,0,14.143l12.003,12.003c1.875,1.875,4.419,2.929,7.071,2.929h1.918c-5.84,4.469-11.506,9.177-16.971,14.122c-2.095,1.896-3.291,4.589-3.291,7.415v8.262L1.04,212.55c-0.684,1.38-1.04,2.9-1.04,4.44c0,12.406,10.093,22.499,22.499,22.499h36.258c4.41,16.286,19.31,28.304,36.971,28.304s32.562-12.018,36.971-28.304h123.539c4.41,16.286,19.31,28.304,36.971,28.304s32.562-12.018,36.971-28.304h24.834c10.034,0,18.94-6.746,21.659-16.406l4.435-15.768C382.881,201.017,380.422,194.336,374.989,190.691z M357.421,217.666c-0.302,1.073-1.291,1.823-2.406,1.823h-24.834c-4.41-16.286-19.31-28.304-36.971-28.304s-32.562,12.018-36.971,28.304H132.699c-4.41-16.286-19.31-28.304-36.971-28.304s-32.562,12.018-36.971,28.304H22.499c-0.846,0-1.596-0.423-2.048-1.068l6.009-12.126c0.684-1.38,1.04-2.9,1.04-4.44v-6.113c30.51-26.634,67.328-45.602,106.755-54.955l23.529-5.583c13.597-3.226,27.952-0.471,39.389,7.555l34.167,23.979c1.5,1.053,3.261,1.673,5.09,1.793l104,6.821l6.65,18.371c0.724,1.999,2.066,3.716,3.831,4.9l9.982,6.697L357.421,217.666z M311.514,229.489c0,10.093-8.211,18.304-18.304,18.304s-18.304-8.211-18.304-18.304s8.211-18.304,18.304-18.304S311.514,219.396,311.514,229.489z M114.032,229.489c0,10.093-8.211,18.304-18.304,18.304s-18.304-8.211-18.304-18.304s8.211-18.304,18.304-18.304S114.032,219.396,114.032,229.489z" />
        </svg>
        <h3 className={`text-lg font-medium mb-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
          {t('myCar.noDataTitle')}
        </h3>
        <p className={`text-sm mb-6 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
          {t('myCar.noDataDesc')}
        </p>
        {onConnect && (
          <button
            onClick={onConnect}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-shadow"
          >
            <span className="inline-flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
              </svg>
              {t('myCar.connectButton')}
            </span>
          </button>
        )}
      </div>
    );
  }

  const { vehicle, status, pictures, commands = {} } = vehicleData;
  const carPosition = toPosition(status?.gpsLocation?.location);
  const actions = { commands, command, status, units, darkMode };
  const section = name => ({ name, title: t(`myCar.sections.${name}`), isOpen: open.includes(name), onToggle: toggle, darkMode });

  // Infer generation from API data and model year
  const displayGeneration = inferGeneration(
    vehicle?.modelType?.generation,
    vehicle?.modelType?.year
  );

  return (
    <div className="space-y-5">
      {/* Vehicle Selector (for multi-vehicle accounts) */}
      {availableVehicles.length > 1 && (
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <label className={`block text-xs mb-2 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
            {t('myCar.selectVehicle')}
          </label>
          <select
            value={selectedVin || ''}
            onChange={(e) => onVehicleChange && onVehicleChange(e.target.value)}
            className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
          >
            {availableVehicles.map(v => (
              <option key={v.vin} value={v.vin}>
                {v.modelName || 'Porsche'} {v.modelType?.year ? `(${v.modelType.year})` : ''} - {v.vin.slice(-6)}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Vehicle Header Banner */}
      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
              {vehicle?.modelName || 'Porsche'}
            </h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {vehicle?.modelType?.year && `${vehicle.modelType.year} • `}
              {displayGeneration && `${t('myCar.generation')} ${displayGeneration}`}
            </p>
            <p className={`text-xs mt-2 font-mono ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
              VIN: {vehicle?.vin}
            </p>
          </div>

          {/* Lock Status */}
          {status?.lockState?.isLocked !== undefined && (
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              status.lockState.isLocked
                ? (darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-700')
                : (darkMode ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-700')
            }`}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {status.lockState.isLocked ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75M3.75 21.75h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H3.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                )}
              </svg>
              <span className="text-sm font-medium">
                {status.lockState.isLocked ? t('myCar.locked') : t('myCar.unlocked')}
              </span>
            </div>
          )}
        </div>
      </div>

      {wake && <DataAge reportTime={status?.reportTime} wake={wake} darkMode={darkMode} />}

      {/* Battery, Charging, Tire Pressure, Mileage - 1 col → 2 cols (md) → 4 cols (xl) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Battery Level Card */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <BatteryLevel
            percent={status?.batteryLevel?.percent}
            range={status?.range?.kilometers}
            darkMode={darkMode}
            units={units}
          />
        </div>

        {/* Charging Card */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <Charging
            chargingSummary={status?.chargingSummary}
            chargingSettings={status?.chargingSettings}
            chargingRate={status?.chargingRate}
            darkMode={darkMode}
          />
        </div>

        {/* Tire Pressure Card */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <TirePressure
            tirePressure={status?.tirePressure}
            darkMode={darkMode}
            units={units}
          />
        </div>

        {/* Mileage Card */}
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <StatusCard
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
              </svg>
            }
            label={t('myCar.totalMileage')}
            value={status?.mileage?.kilometers ? units.dist(status.mileage.kilometers).formatted : '-'}
            darkMode={darkMode}
          />
        </div>
      </div>

      {command && <CarActions names={QUICK_ACTIONS} {...actions} />}

      {status && (
        <div className="space-y-3">
          <Section {...section('charging')} summary={getChargingSummary(status, t)}>
            {command ? (
              <CarActions names={CHARGING_ACTIONS} valueNames={CHARGING_SETTINGS} {...actions}>
                {find => <ChargingDetails status={status} units={units} darkMode={darkMode} find={find} />}
              </CarActions>
            ) : <ChargingDetails status={status} units={units} darkMode={darkMode} />}
            <ChargeHistory sessions={chargeSessions} darkMode={darkMode} />
          </Section>

          {(status.climate || status.departures) && (
            <Section {...section('climate')} summary={getClimateSummary(status, t)}>
              {status.climate && <Block title={t('myCar.climate')} darkMode={darkMode}><ClimateDetails climate={status.climate} units={units} darkMode={darkMode} /></Block>}
              {command && commands.DEPARTURES_EDIT && <Departures departures={status.departures} limits={commands.DEPARTURES_EDIT} command={command} darkMode={darkMode} />}
            </Section>
          )}

          {(status.openings || status.parkingBrake != null || status.parkingLight != null) && (
            <Section {...section('doors')} summary={getDoorsSummary(status, t)}>
              <DoorDetails status={status} darkMode={darkMode} />
            </Section>
          )}

          <Section {...section('service')} summary={getServiceSummary(status, t)}>
            <Block title={t('myCar.serviceAndWarnings')} darkMode={darkMode}><ServiceDetails status={status} units={units} darkMode={darkMode} /></Block>
            <div className="space-y-6">
              <ServiceParts parts={status.serviceParts} units={units} darkMode={darkMode} />
              {command && commands.B_CALL_TRIGGER && <BreakdownCall carPosition={carPosition} command={command} darkMode={darkMode} />}
            </div>
          </Section>

          <Section {...section('places')} summary={getPlacesSummary(status, t)}>
            <Block title={t('myCar.lastKnownLocation')} darkMode={darkMode}>
              {status.gpsLocation
                ? <LocationMap location={status.gpsLocation} darkMode={darkMode} />
                : <p className="text-sm text-zinc-500">{t('myCar.locationUnavailable')}</p>}
            </Block>
            <div className="space-y-6">
              {command && <Destinations destinations={status.destinations} commands={commands} command={command} darkMode={darkMode} />}
              {command && commands.LOCATION_ALARMS_EDIT && (
                <LocationAlarms
                  alarms={status.locationAlarms} events={status.alarmEvents} limits={commands.LOCATION_ALARMS_EDIT}
                  carPosition={carPosition} command={command} darkMode={darkMode}
                />
              )}
            </div>
          </Section>

          {Object.keys(pictures ?? {}).length > 0 && (
            <Section {...section('photos')}>
              <div className="lg:col-span-2"><ImageCarousel images={pictures} darkMode={darkMode} /></div>
            </Section>
          )}
        </div>
      )}
    </div>
  );
}
