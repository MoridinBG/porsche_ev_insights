import { useId, useState, type PointerEvent } from 'react';
import { useTranslation } from '../i18n';

/**
 * A "?" that shows a short explanation on hover, tap or keyboard focus and Enter.
 * The text fills the width of the nearest parent with position relative, so it also fits on a phone.
 */
export function InfoTip({ text, darkMode }: { text: string; darkMode: boolean }) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const onMouse = (value: boolean) => (event: PointerEvent) => event.pointerType === 'mouse' && setIsOpen(value);
  return (
    <>
      <button
        type="button" aria-label={t('myCar.help')} aria-expanded={isOpen} aria-describedby={isOpen ? id : undefined}
        onPointerEnter={onMouse(true)} onPointerLeave={onMouse(false)} onBlur={() => setIsOpen(false)}
        onClick={event => { const isMouse = (event.nativeEvent as globalThis.PointerEvent).pointerType === 'mouse'; setIsOpen(prev => isMouse || !prev); }} // The mouse already opened it
        onKeyDown={event => event.key === 'Escape' && setIsOpen(false)}
        className={`ml-1.5 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-medium align-middle ${darkMode ? 'bg-zinc-800 text-zinc-400 hover:text-white' : 'bg-zinc-200 text-zinc-600 hover:text-zinc-900'}`}
      >
        ?
      </button>
      {isOpen && (
        <span id={id} role="tooltip" className={`absolute left-0 right-0 top-full mt-1 z-20 p-3 max-w-md rounded-lg border text-sm font-normal text-left shadow-lg ${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-200' : 'bg-white border-zinc-300 text-zinc-700'}`}>
          {text}
        </span>
      )}
    </>
  );
}
