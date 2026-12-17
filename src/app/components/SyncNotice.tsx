import { useTranslation } from '../../shared/i18n';
import type { DownloadState } from '../useTripDownload';

/** Small message in the corner while trips download in the background. */
export function SyncNotice({ state, darkMode }: { state: DownloadState; darkMode: boolean }) {
  const { t } = useTranslation();
  if (!state) return null;
  const isNew = state === 'new_trips';

  return (
    <div className={`fixed top-16 right-4 z-50 px-3 py-2 rounded-lg shadow-lg flex items-center gap-2 text-sm transition-all ${
      isNew
        ? (darkMode ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-emerald-100 text-emerald-700 border border-emerald-200')
        : (darkMode ? 'bg-zinc-800 text-zinc-300 border border-zinc-700' : 'bg-white text-zinc-600 border border-zinc-200')
    }`}>
      {isNew ? (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ) : (
        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      <span>{t(isNew ? 'porscheConnect.newDataSynced' : 'porscheConnect.syncing')}</span>
    </div>
  );
}
