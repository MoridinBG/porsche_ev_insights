import { useTranslation } from '../../../shared/i18n';
import type { TimeView } from '../chartData';
import type { TabProps } from '../useAnalytics';

const VIEWS: TimeView[] = ['day', 'week', 'month'];

export function TimeViewSelector({ timeView, setTimeView, darkMode }: Pick<TabProps, 'timeView' | 'setTimeView' | 'darkMode'>) {
  const { t } = useTranslation();

  return (
    <div className="flex gap-2">
      {VIEWS.map(v => (
        <button
          key={v}
          onClick={() => setTimeView(v)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            timeView === v
              ? 'bg-sky-500 text-white'
              : darkMode
                ? 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
                : 'bg-zinc-200 text-zinc-600 hover:bg-zinc-300 hover:text-zinc-900'
          }`}
        >
          {t(`timeView.${v}`)}
        </button>
      ))}
    </div>
  );
}
