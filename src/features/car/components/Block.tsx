import type { ReactNode } from 'react';
import { InfoTip } from '../../../shared/components/InfoTip';

/** One topic inside a section: a heading with an optional explanation, then the content. */
export function Block({ title, tip, darkMode, children }: { title: string; tip?: string; darkMode: boolean; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h4 className={`relative text-sm font-semibold mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{title}{tip && <InfoTip text={tip} darkMode={darkMode} />}</h4>
      {children}
    </div>
  );
}
