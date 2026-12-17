import { BatteryTab } from '../../features/trips/components/BatteryTab';
import { CostsTab } from '../../features/trips/components/CostsTab';
import { EfficiencyTab } from '../../features/trips/components/EfficiencyTab';
import { EnvironmentalTab } from '../../features/trips/components/EnvironmentalTab';
import { InsightsTab } from '../../features/trips/components/InsightsTab';
import { OverviewTab } from '../../features/trips/components/OverviewTab';
import { PatternsTab } from '../../features/trips/components/PatternsTab';
import type { TabProps } from '../../features/trips/useAnalytics';
import type { TabId } from '../tabs';

const TABS = {
  overview: OverviewTab, patterns: PatternsTab, efficiency: EfficiencyTab, costs: CostsTab,
  environmental: EnvironmentalTab, battery: BatteryTab, insights: InsightsTab
};

/** The selected one of the tabs about trips. */
export function TripTab({ id, ...props }: TabProps & { id: Exclude<TabId, 'myCar'> }) {
  const Tab = TABS[id];
  return <Tab {...props} />;
}
