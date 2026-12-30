import type { Weekday } from '../../../api/porsche/_types';
import type { CommandName } from './carApi';

/** The readings that the app uses, by their Porsche names. A car leaves out what it does not have, so every field is optional. */
interface Distance {
  kilometers?: number;
  valueInKilometers?: number;
}

interface Flag {
  isOn?: boolean;
}

export interface ReportedDeparture {
  id: number;
  isEnabled?: boolean;
  triggerDateTimeWithOffset?: string;
  repeatOn?: Weekday[];
  isClimatizationEnabled?: boolean;
}

/** Coordinates as "42.1,23.2" or as an object */
export type ReportedLocation = string | { latitude?: number; longitude?: number };

/** Other formats than a code were never seen. */
export type Alert = string | Partial<Record<'id' | 'title' | 'headline' | 'text' | 'description' | 'message', string>>;

export interface ChargingSummary {
  status?: string;
  mode?: string;
  targetSoC?: number;
  targetDateTimeWithOffset?: string;
  chargingProfile?: { minSoC?: number };
  reason?: { warning?: string; error?: string; pause?: string };
}

export interface ChargingSettings {
  targetSoc?: number;
  batteryCareMode?: boolean;
  /** LOCK or UNLOCK */
  automaticPlugState?: string;
}

/** Porsche sends more values, but the app shows only this one. */
type Tire = { actualPressureBar?: number };
type TireName = 'frontLeftTire' | 'frontRightTire' | 'rearLeftTire' | 'rearRightTire';

export interface Readings {
  GLOBAL_TIMESTAMP: { timestamp?: string };
  BATTERY_LEVEL: { percent?: number; lastModified?: string };
  E_RANGE: Distance;
  MILEAGE: Distance;
  LOCK_STATE_VEHICLE: { isLocked?: boolean };
  GPS_LOCATION: { location?: string; direction?: number };
  CHARGING_SUMMARY: ChargingSummary;
  CHARGING_SETTINGS: ChargingSettings;
  CHARGING_RATE: { chargingPowerkW?: number; chargingPower?: number; chargingRatekmPerMin?: number; chargingRate?: number };
  CHARGING_SESSION: {
    startChargingDateTimeWithOffset?: string | null;
    timeBasedPowerCurve?: { durationSinceStartS: number; chargingPowerkW: number; soc?: number | null }[] | null;
  };
  CHARGING_SESSION_HISTORY: { list?: ReportedCharge[] };
  DIRECT_CHARGING: { status?: string };
  TIRE_PRESSURE: Partial<Record<TireName, Tire>>;
  PARKING_BRAKE: Flag;
  PARKING_LIGHT: Flag;
  HVAC_SUMMARY: { status?: string; targetTemperature?: number; outdoorTemperature?: number; remainingTime?: number; climateZonesEnabled?: Record<string, boolean> };
  BEM_LEVEL: { status?: string; actions?: string[] };
  DEPARTURES: { list?: ReportedDeparture[] };
  DESTINATIONS: { destinationEntries?: ReportedDestination[] };
  LOCATION_ALARMS: { list?: ReportedAlarm[] };
  LOCATION_ALARMS_HISTORY: { list?: { id?: string; name?: string; type?: string; triggeredDateTime?: string }[] };
  SERVICE_PREDICTIONS: { list?: ReportedPart[] };
  INSTRUMENT_CLUSTER_ALERTS: { criticals?: Alert[]; warnings?: Alert[]; infos?: Alert[] };
  OIL_LEVEL_MIN_WARNING: { isEnabled?: boolean };
  OTA_UPDATE_DETAILS: { updateState?: string; warning?: string };
  [opening: `OPEN_STATE_${string}`]: { isOpen?: boolean };
  [tire: `TIRE_PRESSURE_${string}`]: Tire;
  [time: `${string}_SERVICE_TIME`]: { days?: number };
  [range: `${string}_SERVICE_RANGE`]: Distance;
}

interface ReportedCharge {
  id?: string;
  startChargingDateTimeWithOffset?: string;
  endChargingDateTimeWithOffset?: string;
  plugInDateTimeWithOffset?: string | null;
  plugOutDateTimeWithOffset?: string | null;
  startSoC?: number;
  endSoC?: number;
  totalChargedEnergykWh?: number;
  averageChargingPowerkW?: number;
  peakChargingPowerkW?: number;
  netDurationS?: number;
  chargeType?: string;
}

interface ReportedDestination {
  uuid: string;
  destination?: { tokens?: Record<string, string[]>; locationTokens?: { geoLocation?: { name?: string }[] } };
  attributes?: { attributes?: { type: string }[]; aliases?: string[] };
}

interface ReportedAlarm {
  id: string;
  name: string;
  isEnabled: boolean;
  address?: string;
  circle?: { location?: ReportedLocation; radius?: number };
}

interface ReportedPart {
  id: string;
  isVisible?: boolean;
  isActive?: boolean;
  criticality?: number;
  remainingLifeTimeKm?: number;
  remainingLifeTimePercent?: number;
  remainingLifeTimeDays?: number;
  timestampLastReset?: string;
  odometerLastReset?: number;
}

/** What the car says about the options of its commands. */
export interface CommandLimits {
  LOCK: { requiresSpin?: boolean };
  REMOTE_CLIMATIZER_START: { minTemperature?: number; maxTemperature?: number; defaultTemperature?: number; climateZonesAvailable?: Record<string, boolean> };
  HONK_FLASH: { supportedModes?: string[] };
  CHARGING_SETTINGS_EDIT: { minSoc?: number; maxSoc?: number };
  CHARGING_STOP: { allowedInChargingStates?: string[] };
  DEPARTURES_EDIT: { maxDeparturesCount?: number; maxTriggerDateTimeWithOffset?: string; maxDaysAhead?: number };
  LOCATION_ALARMS_EDIT: { maxAlarms?: number; minSize?: number; maxSize?: number };
}

/** The commands that the car accepts now. */
export type AcceptedCommands = Partial<CommandLimits & Record<Exclude<CommandName, keyof CommandLimits>, object>>;

export interface StatusResponse {
  measurements?: { key: string; value?: unknown }[];
}

export interface CapabilitiesResponse {
  commands?: { key: string; status?: { isEnabled?: boolean }; metadata?: object }[];
}
