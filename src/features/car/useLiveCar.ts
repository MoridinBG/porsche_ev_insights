import { useCallback, useEffect, useState } from 'react';
import { getCapabilities, getOverview, getPictures, getStatus, type Vehicle } from './carApi';
import type { AcceptedCommands } from './readings';
import { useCarCommand } from './useCarCommand';
import { useCarWake } from './useCarWake';
import { parseCommands, parsePictures, parseVehicleStatus, type CarPictures, type CarStatus } from './vehicleStatus';

export interface LiveData {
  vehicle: Vehicle;
  status: CarStatus;
  pictures: CarPictures;
  commands: AcceptedCommands;
}

/** Status and remote control of a car in the connected account. data is null until the car has loaded. */
export function useLiveCar(vehicle: Vehicle | null) {
  const [loaded, setLoaded] = useState<LiveData | null>(null);
  const data = loaded && loaded.vehicle.vin === vehicle?.vin ? loaded : null;

  useEffect(() => {
    if (!vehicle) return;
    let isOutdated = false;
    const { vin } = vehicle;
    Promise.all([
      getStatus(vin).catch(() => getOverview(vin)).catch(() => null),
      getPictures(vin).catch(() => null),
      getCapabilities(vin).catch(() => null)
    ]).then(([status, pictures, capabilities]) => {
      if (isOutdated) return;
      setLoaded({ vehicle, status: parseVehicleStatus(status), pictures: parsePictures(pictures), commands: parseCommands(capabilities) });
    });
    return () => { isOutdated = true; };
  }, [vehicle]);

  const onStatus = useCallback((vin: string, status: CarStatus) => {
    setLoaded(previous => (previous?.vehicle.vin === vin ? { ...previous, status } : previous));
  }, []);
  const wake = useCarWake(vehicle?.vin, data?.status.reportTime ?? null, onStatus);
  const command = useCarCommand(vehicle?.vin, onStatus);

  return { data, wake, command };
}

export type LiveCar = ReturnType<typeof useLiveCar>;
