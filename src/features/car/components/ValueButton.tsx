/** What a click on a value does. */
export interface ValueAction {
  title: string;
  onClick: () => void;
  disabled: boolean;
}

/** A value that opens the dialog to change it. title says what the button does, also for screen readers. */
export function ValueButton({ title, value, darkMode, ...props }: ValueAction & { value: string; darkMode: boolean }) {
  return (
    <button
      type="button" title={title} aria-label={`${title}: ${value}`} {...props}
      className={`min-w-14 px-3 py-1 rounded-md border text-center font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
        darkMode ? 'bg-sky-500/10 border-sky-500/30 text-sky-300 enabled:hover:bg-sky-500/20' : 'bg-sky-50 border-sky-200 text-sky-700 enabled:hover:bg-sky-100'
      }`}
    >
      {value}
    </button>
  );
}
