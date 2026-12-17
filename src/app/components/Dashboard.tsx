import { BatteryTab } from '../../features/trips/components/BatteryTab';
import { CostsTab } from '../../features/trips/components/CostsTab';
import { EfficiencyTab } from '../../features/trips/components/EfficiencyTab';
import { EnvironmentalTab } from '../../features/trips/components/EnvironmentalTab';
import { InsightsTab } from '../../features/trips/components/InsightsTab';
import { MyCarTab } from '../../features/car/components/MyCarTab';
import { OverviewTab } from '../../features/trips/components/OverviewTab';
import { PatternsTab } from '../../features/trips/components/PatternsTab';

const getChartColors = darkMode => ({
  grid: darkMode ? '#3f3f46' : '#e4e4e7',
  axis: darkMode ? '#a1a1aa' : '#71717a',
  tooltipBg: darkMode ? '#18181b' : '#ffffff',
  tooltipBorder: darkMode ? '#3f3f46' : '#e4e4e7',
  tooltipText: darkMode ? '#fff' : '#18181b'
});

/** The selected tab. Each tab takes what it needs from the shared values. */
export function Dashboard({ activeTab, data, analytics, settings, darkMode, porsche, chargeSessions }) {
  const shared = { ...settings, ...analytics, data, darkMode, chartColors: getChartColors(darkMode) };

  switch (activeTab) {
    case 'overview': return <OverviewTab {...shared} />;
    case 'patterns': return <PatternsTab {...shared} />;
    case 'efficiency': return <EfficiencyTab {...shared} />;
    case 'costs': return <CostsTab {...shared} />;
    case 'environmental': return <EnvironmentalTab {...shared} />;
    case 'battery': return <BatteryTab {...shared} />;
    case 'insights': return <InsightsTab {...shared} />;
    case 'myCar': return (
      <MyCarTab
        darkMode={darkMode}
        units={analytics.units}
        vehicleData={porsche.liveData}
        onConnect={() => porsche.setShowConnect(true)}
        availableVehicles={porsche.vehicles}
        selectedVin={porsche.selectedVin}
        onVehicleChange={porsche.selectVin}
        wake={porsche.wake}
        command={porsche.command}
        chargeSessions={chargeSessions}
      />
    );
    default: return null;
  }
}
