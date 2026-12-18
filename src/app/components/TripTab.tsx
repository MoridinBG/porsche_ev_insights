import { BatteryTab } from '../../features/trips/components/BatteryTab';
import { CostsTab } from '../../features/trips/components/CostsTab';
import { EfficiencyTab } from '../../features/trips/components/EfficiencyTab';
import { EnvironmentalTab } from '../../features/trips/components/EnvironmentalTab';
import { InsightsTab } from '../../features/trips/components/InsightsTab';
import { OverviewTab } from '../../features/trips/components/OverviewTab';
import { PatternsTab } from '../../features/trips/components/PatternsTab';
import type { TabProps } from '../../features/trips/useAnalytics';
import { useTranslation } from '../../shared/i18n';
import type { TabId } from '../tabs';

const TABS = {
  overview: OverviewTab, patterns: PatternsTab, efficiency: EfficiencyTab, costs: CostsTab,
  environmental: EnvironmentalTab, battery: BatteryTab, insights: InsightsTab
};

/** The selected one of the tabs about trips. */
export function TripTab({ id, ...props }: TabProps & { id: Exclude<TabId, 'myCar'> }) {
  const { t } = useTranslation();
  const Tab = TABS[id];
  const missing = props.totals.summary.tripsWithoutConsumption;
  return (
    <>
      {missing > 0 && id !== 'patterns' && (
        <p className={`mb-4 text-sm ${props.darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{t('common.tripsWithoutConsumption', { n: missing })}</p>
      )}
      <Tab {...props} />
    </>
  );
}
