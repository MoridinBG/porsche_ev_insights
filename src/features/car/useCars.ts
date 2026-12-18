import { useMemo, useRef, useState } from 'react';
import { readJson, removeSaved, saveJson } from '../../shared/storage';
import { STORAGE_KEYS } from '../../shared/storageKeys';
import { mergeTrips } from '../trips/merge';
import type { TripHistory } from '../trips/trip';
import { createAccountCar, LOCAL_ID, readSavedCars, type Car } from './car';
import type { Vehicle } from './carApi';

export interface AddedTrips {
  added: number;
  duplicates: number;
  total: number;
}

/** The saved cars, the cars in the Porsche account, and the current one. The browser keeps the saved cars after a sign-out. */
export function useCars(vehicles: Vehicle[] | null) {
  const [saved, setSaved] = useState(() => readSavedCars(readJson<Car[]>(STORAGE_KEYS.CARS) ?? []));
  const [currentId, setCurrentId] = useState(() => readJson<string>(STORAGE_KEYS.CURRENT_CAR));
  const latest = useRef(saved); // A download ends much later than the render that started it

  const cars = useMemo(() => {
    const account = (vehicles ?? []).map(vehicle => saved.find(({ id }) => id === vehicle.vin) ?? createAccountCar(vehicle));
    return [...account, ...saved.filter(({ id }) => !account.some(car => car.id === id))];
  }, [saved, vehicles]);

  const save = (next: Car[]) => {
    latest.current = next;
    setSaved(next);
    saveJson(STORAGE_KEYS.CARS, next);
  };
  const selectCar = (id: string) => {
    setCurrentId(id);
    saveJson(STORAGE_KEYS.CURRENT_CAR, id);
  };
  /** Changes a car as it is saved now, or saves this one. */
  const changeCar = (car: Car, change: (car: Car) => Car) => {
    const isSaved = latest.current.some(({ id }) => id === car.id);
    const list = isSaved ? latest.current : [...latest.current, car];
    save(list.map(other => (other.id === car.id ? change(other) : other)));
  };

  return {
    cars,
    currentCar: cars.find(({ id }) => id === currentId) ?? cars.at(0) ?? null,
    selectCar,
    changeCar,

    /** Only a download from the account replaces the drive that was still running at the last download. */
    addTrips(car: Car, { trips, chargeCycles }: TripHistory, isDownload = false): AddedTrips {
      const current = latest.current.find(({ id }) => id === car.id) ?? car;
      const { merged, added, duplicates } = mergeTrips(current.trips, trips, isDownload);
      const cycles = mergeTrips(current.chargeCycles, chargeCycles, isDownload).merged;
      changeCar(car, saved => ({ ...saved, trips: merged, chargeCycles: cycles }));
      return { added, duplicates, total: merged.length };
    },

    /**
     * Moves everything from the local car to this one, and selects it. The model and battery size of the local car win: the user could
     * set them before the sign-in, while the Porsche appeared with the sign-in and has only the model that the app guessed.
     */
    mergeLocalCar(target: Car) {
      const local = latest.current.find(({ id }) => id === LOCAL_ID);
      if (!local) return;
      changeCar(target, current => ({
        ...current,
        trips: mergeTrips(current.trips, local.trips).merged,
        chargeCycles: mergeTrips(current.chargeCycles, local.chargeCycles).merged,
        ...(local.modelId && { modelId: local.modelId, batteryKwh: local.batteryKwh })
      }));
      save(latest.current.filter(({ id }) => id !== LOCAL_ID));
      selectCar(target.id);
    },

    replaceCars(next: Car[], nextId: string | null) {
      save(readSavedCars(next));
      setCurrentId(nextId);
      saveJson(STORAGE_KEYS.CURRENT_CAR, nextId);
    },

    clearCars() {
      latest.current = [];
      setSaved([]);
      setCurrentId(null);
      removeSaved(STORAGE_KEYS.CARS);
      removeSaved(STORAGE_KEYS.CURRENT_CAR);
    }
  };
}

export type Cars = ReturnType<typeof useCars>;
