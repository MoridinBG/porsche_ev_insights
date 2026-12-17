// Tailwind finds only complete class names
const COLORS = {
  sky: { dark: 'border-sky-500/30 bg-sky-500/5', light: 'border-sky-500/40 bg-sky-500/10', darkText: 'text-sky-400', lightText: 'text-sky-600' },
  blue: { dark: 'border-blue-500/30 bg-blue-500/5', light: 'border-blue-500/40 bg-blue-500/10', darkText: 'text-blue-400', lightText: 'text-blue-600' },
  emerald: { dark: 'border-emerald-500/30 bg-emerald-500/5', light: 'border-emerald-500/40 bg-emerald-500/10', darkText: 'text-emerald-400', lightText: 'text-emerald-600' },
  purple: { dark: 'border-purple-500/30 bg-purple-500/5', light: 'border-purple-500/40 bg-purple-500/10', darkText: 'text-purple-400', lightText: 'text-purple-600' },
  cyan: { dark: 'border-cyan-500/30 bg-cyan-500/5', light: 'border-cyan-500/40 bg-cyan-500/10', darkText: 'text-cyan-400', lightText: 'text-cyan-600' },
  pink: { dark: 'border-pink-500/30 bg-pink-500/5', light: 'border-pink-500/40 bg-pink-500/10', darkText: 'text-pink-400', lightText: 'text-pink-600' },
  orange: { dark: 'border-orange-500/30 bg-orange-500/5', light: 'border-orange-500/40 bg-orange-500/10', darkText: 'text-orange-400', lightText: 'text-orange-600' },
  teal: { dark: 'border-teal-500/30 bg-teal-500/5', light: 'border-teal-500/40 bg-teal-500/10', darkText: 'text-teal-400', lightText: 'text-teal-600' },
  red: { dark: 'border-red-500/30 bg-red-500/5', light: 'border-red-500/40 bg-red-500/10', darkText: 'text-red-400', lightText: 'text-red-600' }
};

interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  color: keyof typeof COLORS;
  darkMode: boolean;
}

export function StatCard({ label, value, subtitle, color, darkMode }: StatCardProps) {
  const { dark, light, darkText, lightText } = COLORS[color];
  return (
    <div className={`p-3 rounded-xl border ${darkMode ? dark : light}`}>
      <p className={`text-xs mb-0.5 ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{label}</p>
      <p className={`text-lg font-bold ${darkMode ? darkText : lightText}`}>{value}</p>
      {subtitle && <p className={`text-xs ${darkMode ? 'text-zinc-600' : 'text-zinc-500'}`}>{subtitle}</p>}
    </div>
  );
}
