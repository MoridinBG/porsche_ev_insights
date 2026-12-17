import { useCallback, useState } from 'react';
import { guessVehicleFromString } from '../constants/porscheEvModels';
import { useTranslation } from '../i18n';
import { TripFileError, readTripFile } from '../services/tripFiles';
import { mergeRawData } from '../utils/dataMerger';

const NO_FILES = { start: null, charge: null };

/** Import of exported trip files. onVehicle is called with a car that fits the file name. */
export function useTripUpload({ trips, notify, onVehicle }) {
  const { t } = useTranslation();
  const { appData, rawData, saveTrips, saveVehicleModel } = trips;
  const [showUpload, setShowUpload] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(NO_FILES);
  const [uploadMode, setUploadMode] = useState('replace'); // 'replace' or 'merge'

  const handleFileUpload = useCallback(async (file, type) => {
    try {
      const result = await readTripFile(file, type);
      setUploadStatus(prev => result.isAudi ? { start: result, charge: null } : { ...prev, [type]: result });
    } catch (err) {
      const kind = file.name.endsWith('.zip') ? 'ZIP file' : 'file';
      const message = err instanceof TripFileError ? t(err.message) : `Error parsing ${kind}: ${err.message}`;
      notify({ title: 'Error', message, variant: 'danger' });
    }
  }, [notify, t]);

  const processUploadedFiles = useCallback(() => {
    const { start, charge } = uploadStatus;
    if (!start?.data) {
      notify({ title: t('upload.missingFile'), message: t('upload.missingFileDesc'), variant: 'danger' });
      return;
    }

    if (uploadMode === 'merge' && rawData.start.length > 0) {
      const { merged, stats } = mergeRawData(rawData.start, start.data);
      saveTrips(merged, charge?.data ? mergeRawData(rawData.charge, charge.data).merged : rawData.charge);
      notify({
        title: t('upload.mergeComplete'),
        message: t('upload.mergeStats', { new: stats.new, duplicates: stats.duplicates, total: stats.total }),
        variant: 'success'
      });
    } else {
      if (uploadMode === 'merge' && appData !== null) {
        // Data from an old backup has no rows to merge with, so the file replaces it
        notify({ title: t('upload.mergeUnavailable'), message: t('upload.mergeUnavailableDesc'), variant: 'warning' });
      }
      saveTrips(start.data, charge?.data || []);
    }

    const model = start.model || charge?.model;
    if (model) {
      saveVehicleModel(model);
      const vehicle = guessVehicleFromString(model);
      if (vehicle) onVehicle(vehicle);
    }

    setShowUpload(false);
    setUploadStatus(NO_FILES);
    setUploadMode('replace');
  }, [uploadStatus, uploadMode, rawData, appData, saveTrips, saveVehicleModel, notify, onVehicle, t]);

  return { showUpload, setShowUpload, uploadStatus, uploadMode, setUploadMode, handleFileUpload, processUploadedFiles };
}
