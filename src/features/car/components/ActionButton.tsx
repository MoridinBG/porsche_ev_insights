import type { ComponentProps } from 'react';

/** Button for everything that changes something in the car. */
export function ActionButton({ darkMode, children, ...props }: ComponentProps<'button'> & { darkMode: boolean }) {
  return (
    <button
      type="button" {...props}
      className={`px-3.5 py-2 rounded-lg border text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
        darkMode ? 'bg-sky-500/10 border-sky-500/30 text-sky-300 enabled:hover:bg-sky-500/20' : 'bg-sky-50 border-sky-200 text-sky-700 enabled:hover:bg-sky-100'
      }`}
    >
      {children}
    </button>
  );
}
