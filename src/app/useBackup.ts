import { createLocalCar } from '../features/car/car';
import type { useChargeHistory } from '../features/car/useChargeHistory';
import { findModel } from '../features/car/models';
import type { Cars } from '../features/car/useCars';
import { createBackup, readBackup } from '../features/settings/backup';
import { readOldHistory } from '../features/settings/oldBackup';
import type { usePreferences } from '../features/settings/usePreferences';
import { downloadFile } from '../shared/download';
import { useTranslation } from '../shared/i18n';

type Parts = ReturnType<typeof usePreferences> & {
  cars: Cars;
  charges: ReturnType<typeof useChargeHistory>;
};

/** Download and restore of a backup file. */
export function useBackup({ cars, charges, preferences, savePreferences }: Parts) {
  const { language, setLanguage } = useTranslation();

  const downloadBackup = () => {
    const { name, text } = createBackup({
      cars: cars.cars, currentCarId: cars.currentCar?.id ?? null, chargeSessions: charges.readSessions(), settings: { ...preferences, language }
    }, new Date());
    return downloadFile(text, name);
  };

  /** A backup of version 6 replaces everything. An older one belongs to one car, so it is added to the current car. */
  const restoreBackup = async (file: File) => {
    const content = readBackup(await file.text());
    if ('current' in content) {
      cars.replaceCars(content.current.cars, content.current.currentCarId);
      charges.replaceSessions(content.current.chargeSessions);
    } else {
      const { old } = content;
      const car = cars.currentCar ?? createLocalCar(old.vehicleModel ?? null);
      const model = findModel(old.settings?.selectedVehicleId ?? null);
      cars.addTrips(car, readOldHistory(old));
      cars.changeCar(car, saved => ({ ...saved, modelId: model?.id ?? saved.modelId, batteryKwh: old.settings?.batteryCapacity ?? saved.batteryKwh }));
      cars.selectCar(car.id);
      charges.addSessions(old.chargeSessions ?? []);
    }
    const settings = 'current' in content ? content.current.settings : content.old.settings;
    if (!settings) return;
    savePreferences(settings);
    if (settings.language) setLanguage(settings.language);
  };

  return { downloadBackup, restoreBackup };
}
