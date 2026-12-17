/** The remote commands of the app. The browser and the server share these types. */

export type Weekday = 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
export type Seat = 'frontLeft' | 'frontRight' | 'rearLeft' | 'rearRight';

export interface Position {
  latitude: number;
  longitude: number;
}

/** Entries of a list in the car: remove one, change the one with this id, or add one without an id. */
export type DepartureChange = { remove: number } | DepartureInput;
export interface DepartureInput {
  id?: number;
  /** Time with an offset */
  trigger: string;
  repeatOn: Weekday[];
  isEnabled: boolean;
  isClimatizationEnabled: boolean;
}

export type AlarmChange = { remove: string } | AlarmInput;
/** Without a position, the area stays as it was. */
export interface AlarmInput extends Partial<Position> {
  id?: string;
  name: string;
  isEnabled: boolean;
  /** Meters */
  radius?: number;
}

export type Address = Partial<Record<'name' | 'street' | 'houseNumber' | 'postCode' | 'city' | 'country' | 'state' | 'countryAbbreviation', string>>;
export type DestinationChange = { remove: string } | DestinationInput;
export interface DestinationInput extends Position {
  address: Address;
  isFavorite: boolean;
}

export interface BreakdownCall {
  type: 'BREAKDOWN' | 'INCIDENT';
  /** Mobile network of the phone, as MCC_MNC */
  operatorId: string;
  /** 2 letters */
  country: string;
  phoneNumber: string | null;
  sendCarData: boolean;
  location: Position | null;
}

export type Command =
  | { key: 'LOCK'; pin?: string }
  | { key: 'UNLOCK'; pin: string }
  | { key: 'DIRECT_CHARGING_START' | 'DIRECT_CHARGING_STOP' | 'CHARGING_STOP' | 'REMOTE_CLIMATIZER_STOP' }
  | { key: 'CHARGING_SETTINGS_BATTERYCAREMODE_EDIT'; options: { isOn: boolean } }
  | { key: 'CHARGING_SETTINGS_AUTOPLUG_EDIT'; options: { isOn: boolean } }
  | { key: 'HONK_FLASH'; options: { mode: 'FLASH' | 'HONK_AND_FLASH' } }
  | { key: 'CHARGING_SETTINGS_EDIT'; options: { targetSoc: number } }
  | { key: 'REMOTE_CLIMATIZER_START'; options: { targetC: number; seats: Seat[] } }
  | { key: 'DEPARTURES_EDIT'; options: DepartureChange }
  | { key: 'LOCATION_ALARMS_EDIT'; options: AlarmChange }
  | { key: 'DESTINATIONS_EDIT'; options: DestinationChange }
  | { key: 'B_CALL_TRIGGER'; options: BreakdownCall };

export interface ServiceCenter {
  phone: string;
  name: string | null;
}

export interface CommandProgress {
  id: string | null;
  /** PERFORMED, ERROR, or a state before the end */
  result: string;
  /** Code from Porsche, when the command failed */
  cause: string | null;
  /** Answer to a breakdown call */
  center?: ServiceCenter;
}
