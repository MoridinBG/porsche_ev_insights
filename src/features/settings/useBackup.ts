import { useCallback } from 'react';
import { useTranslation } from '../../shared/i18n';
import { reconstructRawDataFromTrips } from '../trips/dataMerger';
import { downloadFile } from '../../shared/download';

const BACKUP_VERSION = 5;

/** Download and restore of a backup file. Backups never contain the Porsche session. */
export function useBackup({ trips, charges, settings, restoreSettings, notify }) {
  const { language, setLanguage } = useTranslation();
  const { appData, rawData, vehicleModel, restoreTrips, saveVehicleModel } = trips;

  const { readSessions, addSessions } = charges;

  const handleBackup = useCallback(() => {
    try {
      const timestamp = new Date().toISOString();
      const backup = { version: BACKUP_VERSION, timestamp, data: appData, rawData, vehicleModel, chargeSessions: readSessions(), settings: { ...settings, language } };
      const name = vehicleModel ? vehicleModel.toLowerCase().replace(/\s+/g, '-') : 'porsche';
      downloadFile(JSON.stringify(backup, null, 2), `${name}-backup-${timestamp.replace(/[:.]/g, '-').slice(0, 19)}.json`);
    } catch (err) {
      notify({ title: 'Export Error', message: 'Failed to create backup: ' + err.message, variant: 'danger' });
    }
  }, [appData, rawData, vehicleModel, readSessions, settings, language, notify]);

  const handleRestore = useCallback(async (file) => {
    try {
      const backup = JSON.parse(await file.text());
      // Backups before version 4 have no imported rows, so rebuild them from the processed trips
      const raw = backup.rawData
        || (backup.data?.rawTrips && { start: reconstructRawDataFromTrips(backup.data.rawTrips), charge: [] });
      restoreTrips(backup.data, raw);
      if (Array.isArray(backup.chargeSessions)) addSessions(backup.chargeSessions);
      if (backup.vehicleModel) saveVehicleModel(backup.vehicleModel);
      if (backup.settings) {
        restoreSettings(backup.settings);
        if (backup.settings.language) setLanguage(backup.settings.language);
      }
      notify({ title: 'Success', message: 'Backup restored successfully!', variant: 'success' });
    } catch (err) {
      notify({ title: 'Error', message: 'Failed to restore: ' + err.message, variant: 'danger' });
    }
  }, [restoreTrips, addSessions, saveVehicleModel, restoreSettings, setLanguage, notify]);

  return { handleBackup, handleRestore };
}
