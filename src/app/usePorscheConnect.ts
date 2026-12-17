import { useCallback, useEffect, useRef, useState } from 'react';
import { getVehicleById } from '../features/car/models';
import { STORAGE_KEYS } from '../shared/storageKeys';
import { useTranslation } from '../shared/i18n';
import {
  fetchAllData, getStoredSession, getVehicleCapabilities, getVehicleOverview, getVehiclePictures, getVehicleStatus,
  getVehicles, mapModelToVehicleId
} from '../features/connection/porscheConnect';
import { safeStorage } from '../shared/storage';
import { mergeTrips } from '../features/trips/merge';
import { parseCommands, parsePictures, parseVehicleStatus } from '../features/car/vehicleStatus';
import { useCarCommand } from '../features/car/useCarCommand';
import { useIsConnected } from '../features/connection/useIsConnected';
import { useCarWake } from '../features/car/useCarWake';
import { readSavedRows } from '../features/trips/useTripData';

const AUTO_SYNC_DELAY_MS = 2000; // Lets the page appear first
const NOTICE_MS = 5000;

/** Downloads new trips once when the app opens. Needs a session and at least one saved trip. */
function useAutoSync(vin, saveTrips) {
  const [syncStatus, setSyncStatus] = useState(null); // 'syncing', 'new_data' or null
  const startVin = useRef(vin);

  useEffect(() => {
    let noticeTimer;
    const sync = async () => {
      if (!getStoredSession() || readSavedRows().start.length === 0) return;
      setSyncStatus('syncing');
      try {
        const { trips, chargeData } = await fetchAllData(startVin.current);
        const saved = readSavedRows();
        const { merged, added } = mergeTrips(saved.start, trips);
        if (saved.start.length > 0 && added > 0) {
          saveTrips(merged, mergeTrips(saved.charge, chargeData).merged);
          setSyncStatus('new_data');
          noticeTimer = setTimeout(() => setSyncStatus(null), NOTICE_MS);
          return;
        }
      } catch (error) {
        console.warn('Auto-sync failed:', error);
      }
      setSyncStatus(null);
    };
    const timer = setTimeout(sync, AUTO_SYNC_DELAY_MS);
    return () => { clearTimeout(timer); clearTimeout(noticeTimer); };
  }, [saveTrips]);

  return syncStatus;
}

/** Porsche account: the selected car, its live status, and the import of trips. */
export function usePorscheConnect({ trips, settings, onVehicle, notify }) {
  const { t } = useTranslation();
  const { rawData, saveTrips, saveVehicleModel } = trips;
  const [showConnect, setShowConnect] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [liveData, setLiveData] = useState(null);
  const [selectedVin, setSelectedVin] = useState(() => safeStorage.get(STORAGE_KEYS.PORSCHE_CONNECT_VIN) || null);
  const isConnected = useIsConnected();
  const syncStatus = useAutoSync(selectedVin, saveTrips);

  const selectVin = useCallback(vin => {
    safeStorage.set(STORAGE_KEYS.PORSCHE_CONNECT_VIN, vin);
    setSelectedVin(vin);
  }, []);

  // Load the car when the app opens, when another car is selected, and after a login or logout
  useEffect(() => {
    if (showConnect) return;
    let outdated = false;
    const load = async () => {
      const list = isConnected ? await getVehicles() : [];
      if (outdated) return;
      setVehicles(list || []);
      const vehicle = list?.find(v => v.vin === selectedVin) || list?.[0];
      if (!vehicle) { setLiveData(null); return; }
      if (!selectedVin) { selectVin(vehicle.vin); return; } // This runs the effect again

      const [status, pictures, capabilities] = await Promise.all([
        getVehicleStatus(vehicle.vin).catch(() => getVehicleOverview(vehicle.vin)).catch(() => null),
        getVehiclePictures(vehicle.vin).catch(() => null),
        getVehicleCapabilities(vehicle.vin).catch(() => null)
      ]);
      if (outdated) return;
      setLiveData({
        vehicle, status: parseVehicleStatus(status), pictures: parsePictures(pictures), commands: parseCommands(capabilities)
      });
    };
    load().catch(error => {
      console.warn('Failed to fetch live vehicle data:', error);
      if (!outdated) setLiveData(null);
    });
    return () => { outdated = true; };
  }, [showConnect, isConnected, selectedVin, selectVin]);

  const onStatus = useCallback((vin, status) => {
    setLiveData(prev => prev?.vehicle.vin === vin ? { ...prev, status } : prev);
  }, []);
  const wake = useCarWake(liveData, onStatus);
  const command = useCarCommand(liveData?.vehicle.vin, onStatus);

  /** Adds downloaded trips to the saved ones and selects the matching car. */
  const importData = useCallback(({ trips: newTrips, chargeData = [], vehicleInfo }) => {
    const { merged, added, duplicates } = mergeTrips(rawData.start, newTrips);
    saveTrips(merged, mergeTrips(rawData.charge, chargeData).merged);

    const model = vehicleInfo.modelName || 'Porsche';
    saveVehicleModel(model);
    const { selectedVehicleId } = settings;
    const vehicleId = mapModelToVehicleId(
      vehicleInfo.modelName, vehicleInfo.engineType, vehicleInfo.modelYear, vehicleInfo.batteryCapacity, selectedVehicleId
    );
    if (vehicleId && vehicleId !== selectedVehicleId) onVehicle(getVehicleById(vehicleId));

    notify({
      title: t('porscheConnect.syncComplete'),
      message: rawData.start.length > 0
        ? t('porscheConnect.syncMergeStats', { new: added, duplicates, total: merged.length })
        : t('porscheConnect.syncStats', { new: newTrips.length, model }),
      variant: 'success'
    });
  }, [rawData, saveTrips, saveVehicleModel, settings, onVehicle, notify, t]);

  return { showConnect, setShowConnect, vehicles, liveData, selectedVin, selectVin, syncStatus, importData, wake, command };
}
