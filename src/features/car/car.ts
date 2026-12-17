import type { ChargeCycle, Trip } from '../trips/trip';
import type { Vehicle } from './carApi';
import { findModel, guessModel, matchAccountModel, type CarModel } from './models';

/** ID of the one car that exists without a Porsche account. */
export const LOCAL_ID = 'local';
export const DEFAULT_BATTERY_KWH = 83.7;

/** A car with everything that the browser saves about it. */
export interface Car {
  /** The VIN, or LOCAL_ID */
  id: string;
  name: string;
  year: string | null;
  /** In the catalogue of models */
  modelId: string | null;
  /** Usable capacity */
  batteryKwh: number;
  trips: Trip[];
  chargeCycles: ChargeCycle[];
  /** The user does not want to add the trips of this local car to a Porsche. */
  staysSeparate?: true;
}

const createCar = (id: string, name: string, year: string | null, model: CarModel | null): Car =>
  ({ id, name, year, modelId: model?.id ?? null, batteryKwh: model?.usableBattery ?? DEFAULT_BATTERY_KWH, trips: [], chargeCycles: [] });

/** name can be the model from an exported file, or null. */
export const createLocalCar = (name: string | null) => createCar(LOCAL_ID, name ?? 'Porsche', null, guessModel(name));

export const createAccountCar = ({ vin, modelName = 'Porsche', modelType }: Vehicle) =>
  createCar(vin, modelName, modelType?.year ?? null, matchAccountModel(modelName, modelType?.engine, Number(modelType?.year)));

/** Two cars of one model differ by the end of the VIN. */
export const getCarLabel = ({ id, name, year }: Car) => [name, year && `(${year})`, id !== LOCAL_ID && `- ${id.slice(-6)}`].filter(Boolean).join(' ');

export const getCarModel = (car: Car | null) => findModel(car?.modelId ?? null);
