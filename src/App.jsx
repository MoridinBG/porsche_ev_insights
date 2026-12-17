import { useCallback, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { MobileSidebar } from './components/layout/MobileSidebar';
import { SampleNotice } from './components/layout/SampleNotice';
import { Sidebar } from './components/layout/Sidebar';
import { SyncNotice } from './components/layout/SyncNotice';
import { ConfirmModal } from './components/modals/ConfirmModal';
import { PorscheConnectModal } from './components/modals/PorscheConnectModal';
import { UploadModal } from './components/modals/UploadModal';
import { SAMPLE_DATA } from './constants/sampleData';
import { useAnalytics, useBackup, useChargeHistory, usePorscheConnect, useSettings, useTheme, useTripData, useTripUpload } from './hooks';
import { useTranslation } from './i18n';
import { SettingsPage, WelcomeScreen } from './pages';

export default function App() {
  const { t } = useTranslation();
  const { themeMode, setThemeMode, darkMode } = useTheme();
  const { settings, setters, restoreSettings } = useSettings();
  const trips = useTripData();

  const [activeTab, setActiveTab] = useState('overview');
  const [showSettings, setShowSettings] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [useSampleData, setUseSampleData] = useState(false);
  const [modalConfig, setModalConfig] = useState(null);

  const onVehicle = useCallback(vehicle => {
    setters.setSelectedVehicleId(vehicle.id);
    setters.setBatteryCapacity(vehicle.usableBattery);
  }, [setters]);

  const notify = setModalConfig;
  const upload = useTripUpload({ trips, notify, onVehicle });
  const porsche = usePorscheConnect({ trips, settings, onVehicle, notify });
  const charges = useChargeHistory(porsche.liveData);
  const { handleBackup, handleRestore } = useBackup({ trips, charges, settings, restoreSettings, notify });

  const data = trips.appData || (useSampleData ? SAMPLE_DATA : null);
  const analytics = useAnalytics(data, settings, trips.vehicleModel);

  const handleClearData = () => setModalConfig({
    title: 'Clear All Data?',
    message: 'This action cannot be undone. All your trip data and settings will be permanently removed from this device.',
    variant: 'danger',
    onCancel: () => setModalConfig(null),
    cancelText: 'Cancel',
    confirmText: 'Yes, Clear Data',
    onConfirm: () => {
      trips.clearTrips();
      charges.clearSessions();
      setUseSampleData(false);
      setShowSettings(false);
    }
  });

  const navigation = { darkMode, activeTab, setActiveTab, showSettings, setShowSettings };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100' : 'bg-gradient-to-br from-zinc-100 via-zinc-50 to-white text-zinc-900'}`}>
      <Header darkMode={darkMode} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <SyncNotice status={porsche.syncStatus} darkMode={darkMode} />

      {menuOpen && <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setMenuOpen(false)} />}
      <MobileSidebar {...navigation} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {upload.showUpload && (
        <UploadModal {...upload} darkMode={darkMode} hasExistingData={trips.rawData.start.length > 0 || trips.appData !== null} />
      )}
      {modalConfig && <ConfirmModal darkMode={darkMode} modalConfig={modalConfig} setModalConfig={setModalConfig} />}
      <PorscheConnectModal
        darkMode={darkMode}
        show={porsche.showConnect}
        onClose={() => porsche.setShowConnect(false)}
        onDataLoaded={porsche.importData}
        onError={error => notify({ title: t('common.error'), message: error, variant: 'danger' })}
      />

      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto">
        <Sidebar {...navigation} />
        <main className="flex-1 px-4 py-6">
          {showSettings && (
            <SettingsPage
              {...settings}
              {...setters}
              darkMode={darkMode}
              themeMode={themeMode}
              setThemeMode={setThemeMode}
              appData={trips.appData}
              setShowUpload={upload.setShowUpload}
              setShowPorscheConnect={porsche.setShowConnect}
              handleClearData={handleClearData}
              handleBackup={handleBackup}
              handleRestore={handleRestore}
            />
          )}
          {!showSettings && !data && (
            <WelcomeScreen
              setShowUpload={upload.setShowUpload}
              setUseSampleData={setUseSampleData}
              setShowPorscheConnect={porsche.setShowConnect}
              darkMode={darkMode}
            />
          )}
          {!showSettings && data && (
            <>
              {!trips.appData && <SampleNotice darkMode={darkMode} onHide={() => setUseSampleData(false)} />}
              <Dashboard activeTab={activeTab} data={data} analytics={analytics} settings={settings} darkMode={darkMode} porsche={porsche} chargeSessions={charges.carSessions} />
            </>
          )}
        </main>
      </div>

      <Footer darkMode={darkMode} />
    </div>
  );
}
