import { icons } from '../../shared/components/icons';
import { TABS, type Navigation } from '../tabs';
import { useTranslation } from '../../shared/i18n';

export function Sidebar({ activeTab, setActiveTab, showSettings, setShowSettings, darkMode }: Navigation) {
  const { t } = useTranslation();

  return (
    <aside className="hidden lg:block w-56 flex-shrink-0 py-6 pl-4">
      <div className={`sticky top-20 p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
        {/* Navigation Menu Items */}
        <nav className="space-y-1">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setShowSettings(false);
              }}
              className={`w-full px-3 py-2.5 rounded-xl font-medium transition-all flex items-center gap-3 text-sm ${
                activeTab === tab && !showSettings
                  ? 'bg-sky-500 text-white'
                  : darkMode
                    ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              {icons[tab]}
              <span>{t(`tabs.${tab}`)}</span>
            </button>
          ))}
        </nav>

        {/* Divider */}
        <div className={`my-4 border-t ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`} />

        {/* Settings */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`w-full px-3 py-2.5 rounded-xl font-medium transition-all flex items-center gap-3 text-sm ${
            showSettings
              ? 'bg-sky-500 text-white'
              : darkMode
                ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
          }`}
        >
          {icons.settings}
          <span>{t('common.settings')}</span>
        </button>
      </div>
    </aside>
  );
}
