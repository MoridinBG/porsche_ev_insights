import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Line } from 'recharts';
import { ChartCard } from '../../../shared/components/ChartCard';
import { TimeViewSelector } from './TimeViewSelector';
import { getXAxisConfig } from '../chartAxis';
import { useTranslation } from '../../../shared/i18n';
import { toLocalDate } from '../trip';
import type { TabProps } from '../useAnalytics';
import { getChartColors } from './chartColors';

export function EfficiencyTab({ totals, units, darkMode, timeView, setTimeView, charts, elecConsDomain, preferences }: TabProps) {
  const { t } = useTranslation();
  const chartColors = getChartColors(darkMode);
  const timeViewData = charts.timeViews[timeView];
  const xAxisConfig = getXAxisConfig(timeView, timeViewData.length);

  return (
    <div className="space-y-5">
      {/* Best/Worst Trip Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-emerald-50 border border-emerald-200'}`}>
          <p className={`text-3xl font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
            {totals.bestTrip ? units.elecCons(totals.bestTrip.consumption).value : '—'}
          </p>
          <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{t('efficiency.bestEfficiency')} {units.elecConsUnit}</p>
          {totals.bestTrip && (
            <p className={`text-xs mt-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
              {toLocalDate(totals.bestTrip.endTime).toLocaleDateString('sv')} • {units.dist(totals.bestTrip.distanceKm).formatted} @ {units.speed(totals.bestTrip.speedKmh).formatted}
            </p>
          )}
        </div>
        <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-zinc-800/50 border border-zinc-700' : 'bg-zinc-100 border border-zinc-200'}`}>
          <p className={`text-3xl font-bold ${darkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>
            {totals.summary.avgConsumption === null ? '—' : units.elecCons(totals.summary.avgConsumption).value}
          </p>
          <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{t('efficiency.avgEfficiency')} {units.elecConsUnit}</p>
        </div>
        <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-red-500/10 border border-red-500/20' : 'bg-red-50 border border-red-200'}`}>
          <p className={`text-3xl font-bold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
            {totals.worstTrip ? units.elecCons(totals.worstTrip.consumption).value : '—'}
          </p>
          <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{t('efficiency.worstEfficiency')} {units.elecConsUnit}</p>
          {totals.worstTrip && (
            <p className={`text-xs mt-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
              {toLocalDate(totals.worstTrip.endTime).toLocaleDateString('sv')} • {units.dist(totals.worstTrip.distanceKm).formatted} @ {units.speed(totals.worstTrip.speedKmh).formatted}
            </p>
          )}
        </div>
      </div>

      {/* Time View Selector */}
      <TimeViewSelector timeView={timeView} setTimeView={setTimeView} darkMode={darkMode} />

      {/* Consumption Trend - Full Width */}
      <ChartCard darkMode={darkMode} title={t('efficiency.consumptionTrend')}>
        <ResponsiveContainer width="100%" height={320}>
          <ComposedChart data={timeViewData} margin={{ bottom: xAxisConfig.height - 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis
              dataKey="label"
              stroke={chartColors.axis}
              fontSize={10}
              interval={xAxisConfig.interval}
              angle={xAxisConfig.angle}
              textAnchor={xAxisConfig.textAnchor}
              height={xAxisConfig.height}
              dy={xAxisConfig.dy}
            />
            <YAxis stroke={chartColors.axis} fontSize={11} width={40} domain={elecConsDomain} />
            <Tooltip
              {...chartColors.tooltip}
            />
            <Legend />
            <Line type="monotone" dataKey="consumption" name={units.elecConsUnit} stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Efficiency by Speed Range */}
        <ChartCard darkMode={darkMode} title={t('efficiency.consumptionBySpeed')}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={charts.speedRanges}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="range" stroke={chartColors.axis} fontSize={10} />
              <YAxis stroke={chartColors.axis} fontSize={11} width={40} domain={elecConsDomain} />
              <Tooltip
                {...chartColors.tooltip}
                formatter={(value, name) => name === 'consumption' ? [`${value} ${units.elecConsUnit}`, t('charts.consumption')] : [`${value} ${t('common.trips')}`, t('charts.trips')]}
              />
              <Bar dataKey="consumption" name="consumption" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className={`text-sm mt-2 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
            {t('efficiency.optimalSpeed')}: {preferences.unitSystem === 'metric' ? '40-80 km/h' : '25-50 mph'}
          </p>
        </ChartCard>

        {/* Seasonal Efficiency */}
                <ChartCard darkMode={darkMode} title={t('battery.seasonalVariation')}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={charts.seasons}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="season" stroke={chartColors.axis} fontSize={11} />
              <YAxis stroke={chartColors.axis} fontSize={11} width={40} domain={elecConsDomain} />
              <Tooltip
                {...chartColors.tooltip}
                formatter={(value, name) => name === 'consumption' ? [`${value} ${units.elecConsUnit}`, t('charts.consumption')] : [`${value}`, name]}
              />
              <Bar dataKey="consumption" name="consumption" radius={[4, 4, 0, 0]}>
                {charts.seasons.map((entry, i) => (
                  <Cell key={`cell-${i}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Trip Type Efficiency */}
      <ChartCard darkMode={darkMode} title={t('efficiency.consumptionByTripType')}>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={charts.tripTypes}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis dataKey="type" stroke={chartColors.axis} fontSize={9} />
            <YAxis stroke={chartColors.axis} fontSize={11} width={40} domain={elecConsDomain} />
            <Tooltip {...chartColors.tooltip} />
            <Bar dataKey="consumption" name={units.elecConsUnit} radius={[4, 4, 0, 0]}>
              {charts.tripTypes.map((entry, i) => <Cell key={`cell-${i}`} fill={entry.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
