import { useContext, type ReactNode } from 'react';
import { useTranslation } from '../../../shared/i18n';
import { CarNameContext } from '../carName';

interface CommandDialogProps {
  title: string;
  text: string;
  isRisky?: boolean;
  focusCancel?: boolean;
  sendLabel?: string;
  darkMode: boolean;
  onCancel: () => void;
  onSubmit: () => void;
  children?: ReactNode;
}

/** Asks before anything is sent to the car. children are the fields for the options. */
export function CommandDialog({ title, text, isRisky, focusCancel = true, sendLabel, darkMode, onCancel, onSubmit, children }: CommandDialogProps) {
  const { t } = useTranslation();
  const carName = useContext(CarNameContext);
  return (
    <div className={`fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-sm ${darkMode ? 'bg-black/70' : 'bg-black/50'}`}>
      <form
        onSubmit={event => { event.preventDefault(); onSubmit(); }}
        onKeyDown={event => event.key === 'Escape' && onCancel()}
        role="dialog" aria-modal="true" aria-labelledby="command-title"
        className={`rounded-2xl border max-w-sm w-full max-h-full overflow-y-auto p-5 shadow-2xl ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}
      >
        <h3 id="command-title" className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{title}</h3>
        <p className={`text-sm font-medium mb-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('car.forCar', { car: carName })}</p>
        <p className={`text-sm mb-4 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{text}</p>
        {children}
        <div className="flex gap-3 justify-end mt-4">
          <button type="button" onClick={onCancel} autoFocus={focusCancel} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'}`}>
            {t('myCar.cancel')}
          </button>
          <button type="submit" className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors ${isRisky ? 'bg-red-500 hover:bg-red-600' : 'bg-sky-500 hover:bg-sky-600'}`}>
            {sendLabel ?? t('myCar.send')}
          </button>
        </div>
      </form>
    </div>
  );
}
