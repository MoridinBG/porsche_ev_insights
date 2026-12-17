import type { ReactNode } from 'react';
import type { Summary } from '../carSummary';
import { toneClass } from '../tones';
import type { SectionName } from '../useOpenSections';

const ICONS = {
  charging: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
  climate: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z',
  doors: 'M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z',
  service: 'M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085',
  places: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z',
  photos: 'M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z'
};

interface SectionProps {
  name: SectionName;
  title: string;
  summary?: Summary;
  isOpen: boolean;
  onToggle: (name: SectionName) => void;
  darkMode: boolean;
  children: ReactNode;
}

/**
 * Part of the page that opens and closes. The summary stays visible, so a closed section still shows problems.
 * A closed section does not render its content.
 */
export function Section({ name, title, summary, isOpen, onToggle, darkMode, children }: SectionProps) {
  const id = `car-section-${name}`;
  return (
    <section className={`rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3>
        <button
          type="button" onClick={() => onToggle(name)} aria-expanded={isOpen} aria-controls={id}
          className={`w-full flex items-center gap-3 p-4 text-left rounded-xl transition-colors ${darkMode ? 'hover:bg-zinc-800/50' : 'hover:bg-zinc-50'}`}
        >
          <svg className={`w-5 h-5 flex-shrink-0 ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d={ICONS[name]} />
          </svg>
          <span className="flex-1 min-w-0 sm:flex sm:items-baseline sm:gap-4">
            <span className={`block font-medium sm:w-48 sm:flex-shrink-0 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{title}</span>
            {summary && <span className={`block text-sm ${toneClass(summary.tone, darkMode)}`}>{summary.text}</span>}
          </span>
          <svg className={`w-5 h-5 flex-shrink-0 text-zinc-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
      </h3>
      {isOpen && <div id={id} className={`p-4 border-t grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-6 ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>{children}</div>}
    </section>
  );
}
