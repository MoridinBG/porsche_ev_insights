import { useTranslation } from '../../shared/i18n';

/** Tells the user that the numbers are not their own. */
export function SampleNotice({ darkMode, onHide }: { darkMode: boolean; onHide: () => void }) {
  const { t } = useTranslation();
  return (
    <div className={`mb-5 p-3 rounded-xl border flex items-center justify-between ${darkMode ? 'bg-amber-500/10 border-amber-500/20' : 'bg-amber-500/20 border-amber-500/30'}`}>
      <span className={`text-sm ${darkMode ? 'text-amber-200' : 'text-amber-700'}`}><span className="inline-flex items-center gap-2"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>Viewing sample data</span> <span className="text-xs">{t('common.sampleTariff')}</span></span>
      <button onClick={onHide} className={`text-xs font-medium ${darkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-700'}`}>Hide</button>
    </div>
  );
}
