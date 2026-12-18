import { useEffect, useEffectEvent, useState } from 'react';
import { createAccountCar, type Car } from '../features/car/car';
import { getTrips, type Vehicle } from '../features/car/carApi';
import type { AddedTrips } from '../features/car/useCars';
import { readAccountTrips, type AccountTripsResponse } from '../features/trips/readAccount';
import type { TripHistory } from '../features/trips/trip';

const NOTICE_MS = 5000;

export type DownloadState = 'running' | 'new_trips' | null;

/** Downloads the trips of the current car when the app opens, after a sign-in and after a switch. vehicle is null without a connection. */
export function useTripDownload(vehicle: Vehicle | null, addTrips: (car: Car, history: TripHistory, isDownload: boolean) => AddedTrips) {
  const [finished, setFinished] = useState<{ vehicle: Vehicle; hasNew: boolean } | null>(null);
  const isFinished = finished?.vehicle === vehicle;
  const hasNew = isFinished && !!finished?.hasNew;

  const load = async (from: Vehicle) => addTrips(createAccountCar(from), readAccountTrips(await getTrips<AccountTripsResponse>(from.vin)), true);

  const loadAtStart = useEffectEvent(load);
  useEffect(() => {
    if (!vehicle) return;
    let isOutdated = false;
    loadAtStart(vehicle).then(({ added }) => added > 0, error => {
      console.warn('Failed to download trips:', error);
      return false;
    }).then(hasNew => { if (!isOutdated) setFinished({ vehicle, hasNew }); });
    return () => { isOutdated = true; };
  }, [vehicle]);

  useEffect(() => {
    if (!hasNew) return;
    const timer = setTimeout(() => setFinished(previous => previous && { ...previous, hasNew: false }), NOTICE_MS);
    return () => clearTimeout(timer);
  }, [hasNew]);

  /** For the button in the settings. It throws when the download fails. */
  const download = async (from: Vehicle) => {
    setFinished(null);
    try {
      return await load(from);
    } finally {
      setFinished({ vehicle: from, hasNew: false });
    }
  };

  const state: DownloadState = vehicle && !isFinished ? 'running' : hasNew ? 'new_trips' : null;
  return { state, download };
}
