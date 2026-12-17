import type { Command, CommandProgress } from '../../../api/porsche/_types';
import { get, post } from '../connection/requests';
import type { CapabilitiesResponse, StatusResponse } from './readings';

/** DESTINATIONS_DELETE is part of DESTINATIONS_EDIT in our API, but the car reports it separately. */
export type CommandName = Command['key'] | 'DESTINATIONS_DELETE';

/** A car in the Porsche account. */
export interface Vehicle {
  vin: string;
  modelName?: string;
  /** engine is BEV for an electric car. */
  modelType?: { year?: string; engine?: string; generation?: string };
}

/** A picture, or one of the formats from older versions of the Porsche API. */
export type PicturesResponse = { view?: string; perspective?: string; url?: string }[] | {
  gallery?: { view?: string; angle?: string; url?: string }[];
  pictures?: Record<string, string>;
  exteriorViews?: Record<string, string>;
  [view: string]: unknown;
};

export const getVehicles = () => get<Vehicle[]>('/vehicles');
export const getTrips = <T>(vin: string) => get<T>(`/vehicle/${vin}/trips`);
export const getStatus = (vin: string) => get<StatusResponse>(`/vehicle/${vin}/status`);
/** Fewer readings than getStatus, for a car that refuses the complete list. */
export const getOverview = (vin: string) => get<StatusResponse>(`/vehicle/${vin}/overview`);
export const getCapabilities = (vin: string) => get<CapabilitiesResponse>(`/vehicle/${vin}/capabilities`);
export const getPictures = (vin: string) => get<PicturesResponse>(`/vehicle/${vin}/pictures`);

const toQuery = (values: Record<string, string>) => new URLSearchParams(values).toString();

/** Wakes the car, so call it only when the user asks. The answer can still contain the old values. */
export const wakeVehicle = (vin: string) => post<StatusResponse>(`/wake?${toQuery({ vin })}`);
export const sendCommand = (vin: string, command: Command) => post<CommandProgress>(`/command?${toQuery({ vin })}`, command);
export const getCommandProgress = (vin: string, id: string) => get<CommandProgress>(`/command?${toQuery({ vin, id })}`);
