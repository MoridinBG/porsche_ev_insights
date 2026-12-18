import { Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Line } from 'recharts';
import { StatCard } from '../../../shared/components/StatCard';
import { ChartCard } from '../../../shared/components/ChartCard';
import { TimeViewSelector } from './TimeViewSelector';
import { getXAxisConfig } from '../chartAxis';
import { useTranslation } from '../../../shared/i18n';
import type { TabProps } from '../useAnalytics';
import { getChartColors } from './chartColors';

export function OverviewTab({ totals, units, darkMode, timeView, setTimeView, charts }: TabProps) {
  const { t } = useTranslation();
  const chartColors = getChartColors(darkMode);
  const timeViewData = charts.timeViews[timeView];
  const xAxisConfig = getXAxisConfig(timeView, timeViewData.length);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard darkMode={darkMode} label={t('overview.totalTrips')} value={totals.summary.totalTrips} color="sky" />
        <StatCard darkMode={darkMode} label={t('overview.totalDistance')} value={units.dist(totals.summary.totalDistance).formatted} color="blue" />
        <StatCard darkMode={darkMode} label={t('overview.totalEnergy')} value={totals.summary.avgConsumption === null ? '—' : `${totals.summary.totalEnergy.toLocaleString()} kWh`} color="emerald" />
        <StatCard darkMode={darkMode} label={t('overview.avgConsumption')} value={totals.summary.avgConsumption === null ? '—' : units.elecCons(totals.summary.avgConsumption).formatted} color="purple" />
        <StatCard darkMode={darkMode} label={t('overview.totalChargeCycles')} value={totals.summary.totalChargeCycles} color="cyan" />
        <StatCard darkMode={darkMode} label={t('overview.tripsPerCharge')} value={totals.summary.avgTripsPerCharge} color="pink" />
        <StatCard darkMode={darkMode} label={t('overview.shortTrips')} value={`${totals.summary.shortTripsPct}%`} color="orange" />
        <StatCard darkMode={darkMode} label={t('overview.avgPerMonth')} value={units.dist(totals.summary.avgKmPerMonth).formatted} color="teal" />
      </div>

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
