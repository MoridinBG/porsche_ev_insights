export const getChartColors = (darkMode: boolean) => ({
  grid: darkMode ? '#3f3f46' : '#e4e4e7',
  axis: darkMode ? '#a1a1aa' : '#71717a',
  /** Properties of the Recharts tooltip */
  tooltip: {
    contentStyle: { background: darkMode ? '#18181b' : '#ffffff', border: `1px solid ${darkMode ? '#3f3f46' : '#e4e4e7'}`, borderRadius: '8px' },
    itemStyle: { color: darkMode ? '#fff' : '#18181b' },
    labelStyle: { color: darkMode ? '#fff' : '#18181b' }
  }
});
