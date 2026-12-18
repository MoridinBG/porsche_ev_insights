import { Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Line } from 'recharts';
import { StatCard } from '../../../shared/components/StatCard';
import { ChartCard } from '../../../shared/components/ChartCard';
import { TimeViewSelector } from './TimeViewSelector';
import { getXAxisConfig } from '../chartAxis';
import { useTranslation } from '../../../shared/i18n';
import type { TabProps } from '../useAnalytics';
import { getChartColors } from './chartColors';

const MIN_COMPARED_TRIPS = 3;
const MIN_COMPARED_KM = 100;

const change = (current: number, previous: number) => (previous > 0 ? current / previous - 1 : null);

export function OverviewTab({ totals, units, darkMode, timeView, setTimeView, charts, charging }: TabProps) {
  const { t, language } = useTranslation();
  const recent = totals.recentWindows.days30;
  const previous = recent?.previous;
  const hasComparableConsumption = [recent?.current, previous].every(window => window && window.energyTrips >= MIN_COMPARED_TRIPS && window.energyDistance >= MIN_COMPARED_KM);
  const recentValues = recent && [
    { label: t('charts.distance'), value: units.dist(recent.current.distance).formatted, change: previous && change(recent.current.distance, previous.distance) },
    { label: t('charts.trips'), value: units.count(recent.current.trips), change: previous && change(recent.current.trips, previous.trips) },
    {
      label: t('charts.consumption'),
      value: recent.current.consumption === null ? '—' : units.elecCons(recent.current.consumption).formatted,
      change: hasComparableConsumption && previous?.consumption && recent.current.consumption !== null ? change(recent.current.consumption, previous.consumption) : null
    }
  ];
  const chartColors = getChartColors(darkMode);
  const timeViewData = charts.timeViews[timeView];
  const xAxisConfig = getXAxisConfig(timeView, timeViewData.length);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard darkMode={darkMode} label={t('overview.totalTrips')} value={totals.summary.totalTrips} color="sky" />
        <StatCard darkMode={darkMode} label={t('overview.totalDistance')} value={units.dist(totals.summary.totalDistance).formatted} color="blue" />
        <StatCard darkMode={darkMode} label={t('overview.totalEnergy')} value={totals.summary.avgConsumption === null ? '—' : units.energy(totals.summary.totalEnergy)} color="emerald" />
        <StatCard darkMode={darkMode} label={t('overview.avgConsumption')} value={totals.summary.avgConsumption === null ? '—' : units.elecCons(totals.summary.avgConsumption).formatted} color="purple" />
        {charging.cycles && <StatCard darkMode={darkMode} label={t('overview.totalChargeCycles')} value={units.count(charging.cycles.count)} color="cyan" />}
        {charging.cycles && charging.cycles.tripsPerCycle !== null && <StatCard darkMode={darkMode} label={t('overview.tripsPerCharge')} value={units.number(charging.cycles.tripsPerCycle)} color="pink" />}
        <StatCard darkMode={darkMode} label={t('overview.shortTrips')} value={units.percent(totals.summary.shortTripsShare)} color="orange" />
        <StatCard darkMode={darkMode} label={t('overview.avgPerMonth')} value={totals.summary.avgKmPerMonth === null ? '—' : units.dist(totals.summary.avgKmPerMonth).formatted} color="teal" />
      </div>

      {recent && recentValues && (
        <div className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <h3 className={`font-medium ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('overview.last30Days')}</h3>
          <p className="text-xs text-zinc-500 mb-3">
            {t('overview.toDate', { date: recent.current.end.toLocaleDateString(language) })}{previous && ` · ${t('overview.vsPrevious30')}`}
          </p>
          <div className="grid grid-cols-3 gap-3">
            {recentValues.map(({ label, value, change }) => (
              <div key={label}>
                <p className="text-xs text-zinc-500">{label}</p>
                <p className={`text-lg font-bold ${darkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>{value}</p>
                {change !== null && change !== undefined && <p className="text-xs text-zinc-500">{units.percent(change, true)}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Time View Selector */}
      <TimeViewSelector timeView={timeView} setTimeView={setTimeView} darkMode={darkMode} />

      {/* Distance & Trips - Full Width */}
      <ChartCard darkMode={darkMode} title={`${t('overview.distanceAndTrips')} (${t(`timeView.${timeView}`)})`}>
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
            <YAxis yAxisId="left" stroke={chartColors.axis} fontSize={11} width={35} />
            <YAxis yAxisId="right" orientation="right" stroke={chartColors.axis} fontSize={11} width={35} />
            <Tooltip {...chartColors.tooltip} />
            <Legend />
            <Bar yAxisId="left" dataKey="distance" name={`${t('charts.distance')} (${units.distUnit})`} fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Line yAxisId="right" type="monotone" dataKey="trips" name={t('charts.trips')} stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Trip Type Distribution - Second Row */}
      <ChartCard darkMode={darkMode} title={t('overview.tripTypeDistribution')}>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart margin={{ top: 30, right: 30, bottom: 10, left: 30 }}>
            <Pie data={charts.tripTypes} dataKey="trips" nameKey="type" cx="50%" cy="45%" outerRadius={90} label={({ value }) => value || ''}>
              {charts.tripTypes.map((entry, i) => <Cell key={`cell-${i}`} fill={entry.color} />)}
            </Pie>
            <Tooltip {...chartColors.tooltip} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
