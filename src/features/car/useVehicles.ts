import { useCallback, useEffect, useState } from 'react';
import { useIsConnected } from '../connection/useIsConnected';
import { getVehicles, type Vehicle } from './carApi';

/** The cars in the Porsche account: null while they load, and empty without a connection. reload is for a new sign-in. */
export function useVehicles() {
  const isConnected = useIsConnected();
  const [vehicles, setVehicles] = useState<Vehicle[] | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!isConnected) return;
    let isOutdated = false;
    getVehicles().catch(error => {
      console.warn('Failed to load the cars of the account:', error);
      return [];
    }).then(list => { if (!isOutdated) setVehicles(list); });
    return () => { isOutdated = true; };
  }, [isConnected, version]);

  const reload = useCallback(() => {
    setVehicles(null);
    setVersion(previous => previous + 1);
  }, []);

  return { vehicles: isConnected ? vehicles : NONE, reload };
}

const NONE: Vehicle[] = [];
