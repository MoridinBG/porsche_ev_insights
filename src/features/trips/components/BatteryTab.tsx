import { BarChart, Bar, Cell, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, ReferenceLine } from 'recharts';
import { StatCard } from '../../../shared/components/StatCard';
import { ChartCard } from '../../../shared/components/ChartCard';
import { useTranslation } from '../../../shared/i18n';
import type { TabProps } from '../useAnalytics';
import { getChartColors } from './chartColors';
import { ChargeHistory } from './ChargeHistory';

function Tile({ label, value, subtitle, darkMode }: { label: string; value: string; subtitle?: string; darkMode: boolean }) {
  return (
    <div className={`p-3 rounded-xl ${darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50'}`}>
      <p className="text-xs text-zinc-500">{label}</p>
      <p className={`text-xl font-bold ${darkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>{value}</p>
      {subtitle && <p className="text-xs text-zinc-500">{subtitle}</p>}
    </div>
  );
}

/** Each figure shows only when its source has data. */
function ChargingSection({ charging, units, darkMode }: Pick<TabProps, 'charging' | 'units' | 'darkMode'>) {
  const { t, language } = useTranslation();
  const { cycles, sessions, history, losses, fullEquivalentCycles } = charging;
  const tiles = [
    cycles?.perWeek != null && { label: t('battery.chargesPerWeek'), value: units.number(cycles.perWeek) },
    cycles && { label: t('battery.distancePerCharge'), value: units.dist(cycles.avgDistance).formatted },
    cycles?.energyBetweenCharges != null && { label: t('battery.energyPerCharge'), value: units.energy(cycles.energyBetweenCharges) },
    cycles?.batteryShareBetweenCharges != null && { label: t('battery.socUsedPerCycle'), value: units.percent(cycles.batteryShareBetweenCharges) },
    sessions && { label: t('battery.typicalSession'), value: units.energy(sessions.medianEnergy) },
    sessions && { label: t('battery.acSessions'), value: units.count(sessions.count), subtitle: t('battery.since', { date: sessions.since.toLocaleDateString(language) }) },
    losses !== null && { label: t('battery.chargingLosses'), value: units.energy(losses), subtitle: t('battery.estimated') },
    fullEquivalentCycles !== null && { label: t('battery.fullCycles'), value: units.number(fullEquivalentCycles), subtitle: t('battery.capacitiesDriven') }
  ].filter(tile => !!tile);
  if (tiles.length === 0 && history.length === 0) return null;

  return (
    <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`font-medium mb-4 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('battery.charging')}</h3>
      {tiles.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tiles.map(tile => <Tile key={tile.label} {...tile} darkMode={darkMode} />)}
        </div>
      )}
      {sessions && sessions.inferredCount > 0 && (
        <p className="text-xs text-zinc-500 mt-3">{t('battery.inferredSessions', { n: sessions.inferredCount })}</p>
      )}
      {history.length > 0 && <ChargeHistory sessions={history} units={units} darkMode={darkMode} />}
    </div>
  );
}

export function BatteryTab({ units, darkMode, battery, charging, charts, modelPicker, totals }: TabProps) {
  const { t } = useTranslation();
  if (!totals.summary.totalTrips) return <ChargingSection charging={charging} units={units} darkMode={darkMode} />;
  const chartColors = getChartColors(darkMode);
  const { realWorldRange, official, seasonalRange, bestMonth, worstMonth } = battery;
  const seasonRanges = battery.seasons.flatMap(({ season, color, range }) => (range === null ? [] : [{ season: t(`seasons.${season}`), color, range: units.dist(range).value }]));
  const monthLabel = ({ month, period }: { month: string; period: string }) => `${t(`months.${month}`)} ${period.slice(0, 4)}`;
  const cards = [
    battery.energyPerTrip !== null && {
      label: t('battery.energyPerTrip'), value: units.energy(battery.energyPerTrip),
      subtitle: battery.batteryPerTrip !== null ? `${units.percent(battery.batteryPerTrip)} ${t('battery.batteryPerTrip')}` : undefined, color: 'blue' as const
    },
    battery.consumptionVsOfficial !== null && official && {
      label: t('battery.consumptionVsOfficial'), value: units.percent(battery.consumptionVsOfficial, true), subtitle: `${t('charts.consumption')} · ${official.label}`, color: 'purple' as const
    },
    bestMonth && { label: t('charts.best'), value: units.elecCons(bestMonth.consumption).formatted, subtitle: monthLabel(bestMonth), color: 'emerald' as const },
    worstMonth && { label: t('charts.worst'), value: units.elecCons(worstMonth.consumption).formatted, subtitle: monthLabel(worstMonth), color: 'red' as const },
    seasonalRange && {
      label: t('battery.winterRange'), value: units.dist(seasonalRange.winterRange).formatted,
      subtitle: `${t('battery.summerRange')}: ${units.dist(seasonalRange.summerRange).formatted} · ${units.percent(-seasonalRange.winterReduction, true)}`, color: 'sky' as const
    }
  ].filter(card => !!card);

  return (
    <div className="space-y-5">
      {realWorldRange !== null && (
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20' : 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200'}`}>
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5zM3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
            </svg>
            </div>
            <div>
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                {units.dist(realWorldRange).formatted} {t('battery.realWorldRange')}
              </h2>
              {official && battery.rangeVsOfficial !== null && (
                <p className={`${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  {units.percent(battery.rangeVsOfficial)} {t('battery.vsOfficialRange')} {official.label} {units.dist(official.range).formatted}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {!official && modelPicker && (
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <p className={`text-sm mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
            {t(realWorldRange === null ? 'battery.chooseModelForRange' : 'battery.chooseModelForOfficial')}
          </p>
          {modelPicker}
        </div>
      )}

      {cards.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {cards.map(card => <StatCard key={card.label} darkMode={darkMode} {...card} />)}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard darkMode={darkMode} title={t('efficiency.consumptionTrend')}>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={charts.timeViews.month}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="label" stroke={chartColors.axis} fontSize={11} />
              <YAxis stroke={chartColors.axis} fontSize={11} width={40} />
              <Tooltip {...chartColors.tooltip} />
              <Legend />
              <Area type="monotone" dataKey="consumption" name={units.elecConsUnit} stroke="#8b5cf6" fill="#8b5cf644" strokeWidth={2} />
              {official && <ReferenceLine y={units.elecCons(official.consumption).value} stroke="#22c55e" strokeDasharray="5 5" label={official.label} />}
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        {seasonRanges.length > 0 && (
          <ChartCard darkMode={darkMode} title={t('battery.rangeBySeason')}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={seasonRanges}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis dataKey="season" stroke={chartColors.axis} fontSize={11} />
                <YAxis stroke={chartColors.axis} fontSize={11} width={40} />
                <Tooltip {...chartColors.tooltip} formatter={value => `${value} ${units.distUnit}`} />
                <Bar dataKey="range" name={t('battery.realWorldRange')} radius={[4, 4, 0, 0]}>
                  {seasonRanges.map(entry => <Cell key={entry.season} fill={entry.color} />)}
                </Bar>
                {official && <ReferenceLine y={units.dist(official.range).value} stroke="#22c55e" strokeDasharray="5 5" label={official.label} />}
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}
      </div>

      <ChargingSection charging={charging} units={units} darkMode={darkMode} />
    </div>
  );
}
