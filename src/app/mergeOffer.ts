import { LOCAL_ID, type Car } from '../features/car/car';
import type { Vehicle } from '../features/car/carApi';

/**
 * The Porsche that the trips of the local car probably belong to, or null when there is nothing to ask.
 * With several cars in the account, it is clear only after the user has selected one.
 */
export function getMergeTarget(cars: Car[], currentCar: Car | null, vehicles: Vehicle[]) {
  const local = cars.find(({ id }) => id === LOCAL_ID);
  if (!local || local.staysSeparate || local.trips.length === 0) return null;
  const vin = vehicles.length === 1 ? vehicles[0].vin : vehicles.find(vehicle => vehicle.vin === currentCar?.id)?.vin;
  return cars.find(({ id }) => id === vin) ?? null;
}
