import { BarChart, Bar, Cell, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Line } from 'recharts';
import { StatCard } from '../../../shared/components/StatCard';
import { ChartCard } from '../../../shared/components/ChartCard';
import { useTranslation } from '../../../shared/i18n';
import type { TabProps } from '../useAnalytics';
import { getChartColors } from './chartColors';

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
  const { cycles, sessions, losses, fullEquivalentCycles } = charging;
  const tiles = [
    cycles?.perWeek != null && { label: t('battery.chargesPerWeek'), value: cycles.perWeek.toFixed(1) },
    cycles && { label: t('battery.distancePerCharge'), value: units.dist(cycles.avgDistance).formatted },
    cycles?.energyBetweenCharges != null && { label: t('battery.energyPerCharge'), value: units.energy(cycles.energyBetweenCharges) },
    cycles?.batteryShareBetweenCharges != null && { label: t('battery.socUsedPerCycle'), value: units.percent(cycles.batteryShareBetweenCharges) },
    sessions && { label: t('battery.typicalSession'), value: units.energy(sessions.medianEnergy) },
    sessions && { label: t('battery.acSessions'), value: units.count(sessions.count), subtitle: t('battery.since', { date: sessions.since.toLocaleDateString(language) }) },
    losses !== null && { label: t('battery.chargingLosses'), value: units.energy(losses), subtitle: t('battery.estimated') },
    fullEquivalentCycles !== null && { label: t('battery.fullCycles'), value: fullEquivalentCycles.toFixed(1), subtitle: t('battery.capacitiesDriven') }
  ].filter(tile => !!tile);
  if (tiles.length === 0) return null;

  return (
    <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`font-medium mb-4 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('battery.charging')}</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tiles.map(tile => <Tile key={tile.label} {...tile} darkMode={darkMode} />)}
      </div>
      {sessions && (
        <p className="text-xs text-zinc-500 mt-3">
          {t('battery.sessionEnergyNote')}{sessions.inferredCount > 0 && ` ${t('battery.inferredSessions', { n: sessions.inferredCount })}`}
        </p>
      )}
    </div>
  );
}

export function BatteryTab({ units, darkMode, battery, charging, benchmarks, charts }: TabProps) {
  const { t } = useTranslation();
  const chartColors = getChartColors(darkMode);
  if (!battery || !benchmarks) return <ChargingSection charging={charging} units={units} darkMode={darkMode} />;

  return (
    <div className="space-y-5">
      {/* Range Hero Card */}
      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20' : 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200'}`}>
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5zM3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
            </svg>
          </div>
          <div>
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              {units.dist(battery.realWorldRange).formatted} {t('battery.realWorldRange')}
            </h2>
            <p className={`${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {battery.rangeEfficiency}% {t('battery.vsOfficialRange')} {units.dist(battery.officialRange).formatted}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className={`p-3 rounded-xl ${darkMode ? 'bg-zinc-900/50' : 'bg-white/70'}`}>
            <p className="text-xs text-zinc-500">{t('battery.energyPerTrip')}</p>
            <p className={`text-lg font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>{battery.energyPerTrip} kWh</p>
            <p className="text-xs text-zinc-500">{battery.batteryPerTrip}% {t('battery.batteryPerTrip')}</p>
          </div>
          <div className={`p-3 rounded-xl ${darkMode ? 'bg-zinc-900/50' : 'bg-white/70'}`}>
            <p className="text-xs text-zinc-500">{t('battery.tripsPerCharge')}</p>
            <p className={`text-lg font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>{battery.tripsPerFullCharge}</p>
            <p className="text-xs text-zinc-500">max</p>
          </div>
          <div className={`p-3 rounded-xl ${darkMode ? 'bg-zinc-900/50' : 'bg-white/70'}`}>
            <p className="text-xs text-zinc-500">{t('battery.consumptionVsOfficial')}</p>
            <p className={`text-lg font-bold ${battery.consumptionVsOfficial > 0 ? (darkMode ? 'text-amber-400' : 'text-amber-600') : (darkMode ? 'text-emerald-400' : 'text-emerald-600')}`}>
              {battery.consumptionVsOfficial > 0 ? '+' : ''}{battery.consumptionVsOfficial}%
            </p>
            <p className="text-xs text-zinc-500">{t('charts.consumption')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard darkMode={darkMode} label={t('charts.best')} value={units.elecCons(battery.bestMonth).formatted} subtitle={t('charts.consumption')} color="emerald" />
        <StatCard darkMode={darkMode} label={t('charts.worst')} value={units.elecCons(battery.worstMonth).formatted} subtitle={t('charts.consumption')} color="red" />
        <StatCard darkMode={darkMode} label={t('battery.seasonalVariation')} value={`+${battery.seasonalVariation}%`} subtitle={`${t('battery.winterRange')} vs ${t('battery.summerRange')}`} color="sky" />
      </div>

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
              <Line type="monotone" dataKey={() => units.elecCons(battery.officialConsumption).value} name={battery.officialLabel} stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

                <ChartCard darkMode={darkMode} title={t('insights.competitorComparison')}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={benchmarks.competitors.map(c => ({ ...c, consumption: units.elecCons(c.consumption).value }))} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis type="number" stroke={chartColors.axis} fontSize={11} />
              <YAxis dataKey="name" type="category" stroke={chartColors.axis} fontSize={10} width={80} />
              <Tooltip {...chartColors.tooltip} formatter={(v) => `${v} ${units.elecConsUnit}`} />
              <Bar dataKey="consumption" name={t('charts.consumption')} radius={[0, 4, 4, 0]}>
                {benchmarks.competitors.map((entry, i) => (
                  <Cell key={`cell-${i}`} fill={i === 0 ? '#f59e0b' : '#3b82f644'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChargingSection charging={charging} units={units} darkMode={darkMode} />
    </div>
  );
}
