import type { ReactNode } from 'react';

/** One value with an icon. */
export function StatusCard({ icon, label, value, darkMode }: { icon: ReactNode; label: string; value: string; darkMode: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-100 text-zinc-500'}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{label}</p>
        <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{value}</p>
      </div>
    </div>
  );
}
