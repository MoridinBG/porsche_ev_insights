import { useEffect, useMemo, useState } from 'react';
import { createLocalCar, getCarLabel, LOCAL_ID } from '../features/car/car';
import { ModelPicker } from '../features/car/components/ModelPicker';
import { findModel } from '../features/car/models';
import { MyCarTab } from '../features/car/components/MyCarTab';
import { useCars } from '../features/car/useCars';
import { useChargeHistory } from '../features/car/useChargeHistory';
import { useLiveCar } from '../features/car/useLiveCar';
import { useVehicles } from '../features/car/useVehicles';
import { ConnectDialog } from '../features/connection/components/ConnectDialog';
import { clearSession } from '../features/connection/session';
import { SettingsPage } from '../features/settings/components/SettingsPage';
import { usePreferences } from '../features/settings/usePreferences';
import { useTheme } from '../features/settings/useTheme';
import { UploadModal, type ImportMode } from '../features/trips/components/UploadModal';
import { SAMPLE_CAR } from '../features/trips/sampleData';
import type { TripHistory } from '../features/trips/trip';
import { useAnalytics } from '../features/trips/useAnalytics';
import { ConfirmModal, type Message } from '../shared/components/ConfirmModal';
import { useTranslation } from '../shared/i18n';
import { onSaveError, removeSaved } from '../shared/storage';
import { OLD_STORAGE_KEYS, STORAGE_KEYS } from '../shared/storageKeys';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileSidebar } from './components/MobileSidebar';
import { SampleNotice } from './components/SampleNotice';
import { Sidebar } from './components/Sidebar';
import { SyncNotice } from './components/SyncNotice';
import { TripTab } from './components/TripTab';
import { WelcomeScreen } from './components/WelcomeScreen';
import { getMergeTarget } from './mergeOffer';
import type { TabId } from './tabs';
import { useBackup } from './useBackup';
import { useTripDownload } from './useTripDownload';

const NO_TRIPS: TripHistory = { trips: [], chargeCycles: [] };
const describeError = (error: unknown) => (error instanceof Error ? error.message : String(error));

export default function App() {
  const { t } = useTranslation();
  const [message, setMessage] = useState<Message | null>(null);
  const showError = (text: string) => setMessage({ title: t('common.error'), message: text, variant: 'danger' });
  const [hasSaveError, setHasSaveError] = useState(false);
  useEffect(() => onSaveError(() => setHasSaveError(true)), []);

  const { themeMode, setThemeMode, darkMode } = useTheme();
  const preferenceState = usePreferences();
  const { preferences, savePreferences } = preferenceState;

  const { vehicles, reload } = useVehicles();
  const cars = useCars(vehicles);
  const { currentCar } = cars;
  const vehicle = vehicles?.find(({ vin }) => vin === currentCar?.id) ?? null;
  const live = useLiveCar(vehicle);
  const charges = useChargeHistory(cars, live.data?.status);
  const { state: downloadState, download } = useTripDownload(vehicle, cars.addTrips);
  const backup = useBackup({ cars, charges, ...preferenceState });

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [showSettings, setShowSettings] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [openDialog, setOpenDialog] = useState<'connect' | 'upload' | null>(null);

  const hasTrips = !!currentCar && currentCar.trips.length > 0;
  const isSample = !hasTrips && showSample;
  // The sample shows an example off-peak tariff, so that every figure has data
  const samplePreferences = useMemo(() => ({ ...preferences, offPeakEnabled: true }), [preferences]);
  const analytics = useAnalytics(
    isSample ? SAMPLE_CAR : hasTrips ? currentCar : NO_TRIPS, isSample ? SAMPLE_CAR.sessions : charges.sessions,
    isSample ? SAMPLE_CAR.batteryKwh : currentCar?.batteryKwh ?? null, findModel(isSample ? SAMPLE_CAR.modelId : currentCar?.modelId ?? null),
    isSample ? samplePreferences : preferences
  );

  const importTrips = (history: TripHistory, mode: ImportMode, model: string | null) => {
    const car = currentCar ?? createLocalCar(model);
    if (mode === 'merge') {
      const { added, duplicates, total } = cars.addTrips(car, history);
      setMessage({ title: t('upload.mergeComplete'), message: t('upload.mergeStats', { new: added, duplicates, total }), variant: 'success' });
    } else {
      cars.changeCar(car, saved => ({ ...saved, ...history }));
    }
    cars.selectCar(car.id);
    setOpenDialog(null);
  };

  const downloadNow = async () => {
    if (!vehicle) return;
    try {
      const { added, duplicates, total } = await download(vehicle);
      setMessage({ title: t('porscheConnect.syncComplete'), message: t('porscheConnect.syncMergeStats', { new: added, duplicates, total }), variant: 'success' });
    } catch (error) {
      showError(describeError(error));
    }
  };

  const restore = async (file: File) => {
    try {
      await backup.restoreBackup(file);
      setMessage({ title: t('common.success'), message: t('confirm.backupRestored'), variant: 'success' });
    } catch (error) {
      showError(t('confirm.restoreFailed', { reason: describeError(error) }));
    }
  };

  const clearData = () => {
    clearSession(); // Otherwise the trips come back from the account
    cars.clearCars();
    charges.clearSessions();
    savePreferences(null);
    [...OLD_STORAGE_KEYS, STORAGE_KEYS.PREFERENCES, STORAGE_KEYS.BREAKDOWN_NETWORK].forEach(removeSaved);
    setShowSample(false);
    setShowSettings(false);
  };
  const askToClear = () => setMessage({
    title: t('confirm.clearDataTitle'), message: t('confirm.clearDataMessage'), variant: 'danger', cancelText: t('common.cancel'), confirmText: t('confirm.clearDataConfirm'), onConfirm: clearData
  });

  const mergeTarget = getMergeTarget(cars.cars, currentCar, vehicles ?? []);
  const mergeOffer: Message | null = mergeTarget && {
    title: t('car.mergeTitle'), message: t('car.mergeText', { car: getCarLabel(mergeTarget) }), confirmText: t('common.yes'), cancelText: t('common.no'),
    onConfirm: () => cars.mergeLocalCar(mergeTarget),
    onCancel: () => {
      const local = cars.cars.find(({ id }) => id === LOCAL_ID);
      if (local) cars.changeCar(local, saved => ({ ...saved, staysSeparate: true }));
    }
  };
  const saveError: Message | null = hasSaveError ? { title: t('common.error'), message: t('common.saveFailed'), variant: 'danger' } : null;
  const shownMessage = saveError ?? message ?? mergeOffer;
  const closeMessage = () => (saveError ? setHasSaveError(false) : setMessage(null));

  const navigation = { darkMode, activeTab, setActiveTab, showSettings, setShowSettings };
  const openConnect = () => setOpenDialog('connect');
  const openUpload = () => setOpenDialog('upload');

  const renderTab = () => {
    if (activeTab === 'myCar') {
      return (
        <MyCarTab
          vehicle={vehicle} isLoading={vehicles === null} carName={currentCar ? getCarLabel(currentCar) : ''} live={live}
          units={analytics.units} darkMode={darkMode} onConnect={openConnect}
        />
      );
    }
    const hasChargeHistory = activeTab === 'battery' && charges.sessions.length > 0;
    if (!hasTrips && !isSample && !hasChargeHistory) {
      return <WelcomeScreen darkMode={darkMode} onConnect={vehicle ? null : openConnect} onUpload={openUpload} onShowSample={() => setShowSample(true)} />;
    }
    return (
      <>
        {isSample && <SampleNotice darkMode={darkMode} onHide={() => setShowSample(false)} />}
        <TripTab
          {...analytics} id={activeTab} darkMode={darkMode}
          modelPicker={hasTrips && (
            <ModelPicker
              key={currentCar.id} modelId={currentCar.modelId} darkMode={darkMode}
              onChange={model => cars.changeCar(currentCar, saved => ({ ...saved, modelId: model?.id ?? null, batteryKwh: model?.usableBattery ?? saved.batteryKwh }))}
            />
          )}
        />
      </>
    );
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100' : 'bg-gradient-to-br from-zinc-100 via-zinc-50 to-white text-zinc-900'}`}>
      <Header
        darkMode={darkMode} menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        cars={cars.cars} currentCar={currentCar} onSelectCar={cars.selectCar} isLocked={live.command.isBusy}
      />
      <SyncNotice state={downloadState} darkMode={darkMode} />
      <MobileSidebar {...navigation} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {openDialog === 'upload' && (
        <UploadModal
          carName={currentCar && getCarLabel(currentCar)} hasTrips={hasTrips} darkMode={darkMode}
          onImport={importTrips} onError={showError} onClose={() => setOpenDialog(null)}
        />
      )}
      {openDialog === 'connect' && <ConnectDialog darkMode={darkMode} onClose={() => setOpenDialog(null)} onConnected={() => { setOpenDialog(null); reload(); }} />}
      {shownMessage && <ConfirmModal message={shownMessage} onClose={closeMessage} darkMode={darkMode} />}

      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto">
        <Sidebar {...navigation} />
        {/* Another car gets new components, so its page starts without open dialogs and without a map */}
        <main key={currentCar?.id} className="flex-1 min-w-0 px-4 py-6">
          {showSettings ? (
            <SettingsPage
              car={currentCar} onCarChange={changes => currentCar && cars.changeCar(currentCar, saved => ({ ...saved, ...changes }))}
              preferences={preferences} onPreferencesChange={savePreferences} themeMode={themeMode} setThemeMode={setThemeMode} darkMode={darkMode}
              onUpload={openUpload} onConnect={openConnect} onDownload={vehicle && downloadNow}
              onClear={askToClear} onBackup={backup.downloadBackup} onRestore={restore}
            />
          ) : renderTab()}
        </main>
      </div>

      <Footer darkMode={darkMode} />
    </div>
  );
}
