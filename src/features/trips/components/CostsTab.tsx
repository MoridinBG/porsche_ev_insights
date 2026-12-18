import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StatCard } from '../../../shared/components/StatCard';
import { ChartCard } from '../../../shared/components/ChartCard';
import { useTranslation } from '../../../shared/i18n';
import { petrolPrice } from '../../../shared/units';
import { accumulate } from '../chartData';
import type { TabProps } from '../useAnalytics';
import { getChartColors } from './chartColors';

export function CostsTab({ units, darkMode, costs, monthlyCosts, preferences, charging }: TabProps) {
  const { t, language } = useTranslation();
  const chartColors = getChartColors(darkMode);
  const savings = accumulate(monthlyCosts, month => month.savings);
  const sessions = charging.sessions;
  const offPeak = sessions?.offPeak;
  const offPeakCard = sessions && offPeak && (
    <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`font-medium mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('costs.offPeakEstimate')}</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard darkMode={darkMode} label={t('costs.offPeakShare')} value={units.percent(offPeak.share)} color="purple" />
        <StatCard darkMode={darkMode} label={t('costs.estimatedCost')} value={units.money(offPeak.estimatedCost)} color="emerald" />
        <StatCard darkMode={darkMode} label={t('costs.allOffPeakCost')} value={units.money(offPeak.allOffPeakCost)} color="teal" />
        <StatCard darkMode={darkMode} label={t('costs.potentialSaving')} value={units.money(offPeak.potentialSaving)} color="sky" />
      </div>
      <div className="text-xs text-zinc-500 mt-3 space-y-1">
        <p>{t('costs.offPeakSessions', { n: offPeak.count, date: sessions.since.toLocaleDateString(language) })}</p>
        <p>{t('costs.offPeakExplanation')} {t('battery.sessionEnergyNote')}</p>
        {offPeak.leftOut > 0 && <p>{t('costs.offPeakLeftOut', { n: offPeak.leftOut })}</p>}
        {sessions.inferredCount > 0 && <p>{t('battery.inferredSessions', { n: sessions.inferredCount })}</p>}
      </div>
    </div>
  );
  if (!costs) return offPeakCard;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard darkMode={darkMode} label={t('costs.electricCost')} value={units.money(costs.electricCost)} subtitle={`${units.money(units.perDist(costs.costPerKmElectric))}/${units.distUnit}`} color="emerald" />
        <StatCard darkMode={darkMode} label={t('costs.petrolEquivalent')} value={units.money(costs.petrolCost)} subtitle={`${units.money(units.perDist(costs.costPerKmPetrol))}/${units.distUnit}`} color="red" />
        <StatCard darkMode={darkMode} label={t('costs.savings')} value={units.money(costs.savings)} subtitle={t('insights.vsPetrol')} color="sky" />
        <StatCard darkMode={darkMode} label={t('costs.savingsRate')} value={units.percent(costs.savingsRate)} subtitle={t('costs.electricVsPetrol')} color="blue" />
      </div>
      <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
        {t('costs.assumptions', {
          price: units.money(preferences.electricityPrice), efficiency: preferences.chargingEfficiency,
          petrolPrice: `${units.money(petrolPrice.fromLiter(preferences.petrolPricePerLiter, preferences.unitSystem))}/${preferences.unitSystem === 'imperial_us' ? 'gal' : 'L'}`,
          petrolConsumption: units.fuelCons(preferences.petrolLitersPer100Km).formatted
        })}
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard darkMode={darkMode} title={t('costs.monthlyCost')}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyCosts}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="month" stroke={chartColors.axis} fontSize={11} />
              <YAxis stroke={chartColors.axis} fontSize={11} width={40} />
              <Tooltip {...chartColors.tooltip} formatter={value => units.money(Number(value))} />
              <Legend />
              <Bar dataKey="electricCost" name={`${t('costs.electricCost')} (${units.currSymbol})`} fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="petrolCost" name={`${t('costs.petrolCost')} (${units.currSymbol})`} fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard darkMode={darkMode} title={t('costs.savingsOverTime')}>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={savings}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="month" stroke={chartColors.axis} fontSize={11} />
              <YAxis stroke={chartColors.axis} fontSize={11} width={40} />
              <Tooltip {...chartColors.tooltip} formatter={value => units.money(Number(value))} />
              <Area type="monotone" dataKey="cumulative" name={`${t('charts.savings')} (${units.currSymbol})`} stroke="#f59e0b" fill="#f59e0b44" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      {offPeakCard}
    </div>
  );
}
