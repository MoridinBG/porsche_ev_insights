import { toConsumption, type ChargeCycle, type Trip } from '../trips/trip';
import type { Vehicle } from './carApi';
import { findModel, guessModel, matchAccountModel, type CarModel } from './models';

/** ID of the one car that exists without a Porsche account. */
export const LOCAL_ID = 'local';

/** A car with everything that the browser saves about it. */
export interface Car {
  /** The VIN, or LOCAL_ID */
  id: string;
  name: string;
  year: string | null;
  /** In the catalogue of models */
  modelId: string | null;
  /** Usable capacity, or null until the user chooses a model or types it */
  batteryKwh: number | null;
  trips: Trip[];
  chargeCycles: ChargeCycle[];
  /** The user does not want to add the trips of this local car to a Porsche. */
  staysSeparate?: true;
}

const createCar = (id: string, name: string, year: string | null, model: CarModel | null): Car =>
  ({ id, name, year, modelId: model?.id ?? null, batteryKwh: model?.usableBattery ?? null, trips: [], chargeCycles: [] });

/** name can be the model from an exported file, or null. */
export const createLocalCar = (name: string | null) => createCar(LOCAL_ID, name ?? 'Porsche', null, guessModel(name));

export const createAccountCar = ({ vin, modelName = 'Porsche', modelType }: Vehicle) =>
  createCar(vin, modelName, modelType?.year ?? null, matchAccountModel(modelName, modelType?.engine, Number(modelType?.year)));

/** Two cars of one model differ by the end of the VIN. */
export const getCarLabel = ({ id, name }: Car) => (id === LOCAL_ID ? name : `${name} · ${id.slice(-6)}`);

export const getCarModel = (car: Car | null) => findModel(car?.modelId ?? null);

const withKnownConsumption = <T extends ChargeCycle>(trip: T): T => ({ ...trip, consumption: toConsumption(trip.consumption) });

/** Saved or restored cars. Earlier builds of 3.0.0 saved a missing consumption as 0. */
export const readSavedCars = (cars: Car[]) =>
  cars.map(car => ({ ...car, trips: car.trips.map(withKnownConsumption), chargeCycles: car.chargeCycles.map(withKnownConsumption) }));
