/** One value with an icon. */
export function StatusCard({ icon, label, value, subValue, color, darkMode }) {
  // Map color names to actual Tailwind classes (dynamic classes don't work with JIT)
  const colorClasses = {
    blue: darkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600',
    emerald: darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600',
    amber: darkMode ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-600',
    red: darkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-600',
    sky: darkMode ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-100 text-sky-600',
    teal: darkMode ? 'bg-teal-500/20 text-teal-400' : 'bg-teal-100 text-teal-600'
  };

  return (
    <div className="flex items-start gap-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClasses[color] || colorClasses.blue}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{label}</p>
        <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{value}</p>
        {subValue && (
          <p className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{subValue}</p>
        )}
      </div>
    </div>
  );
}
