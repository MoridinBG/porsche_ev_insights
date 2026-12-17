export interface Message {
  title: string;
  message: string;
  variant?: 'danger' | 'success' | 'warning';
  confirmText?: string;
  onConfirm?: () => void;
  /** With this text, the user can refuse. */
  cancelText?: string;
  onCancel?: () => void;
}

/** A message, or a question when it has a cancelText. */
export function ConfirmModal({ message, onClose, darkMode }: { message: Message; onClose: () => void; darkMode: boolean }) {
  const answer = (action?: () => void) => {
    onClose();
    action?.();
  };

  return (
    <div className={`fixed inset-0 ${darkMode ? 'bg-black/70' : 'bg-black/50'} backdrop-blur-sm z-[60] flex items-center justify-center p-4`}>
      <div role="alertdialog" aria-modal="true" aria-label={message.title} className={`rounded-2xl border max-w-sm w-full p-5 shadow-2xl transform transition-all scale-100 ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{message.title}</h3>
        <p className={`text-sm mb-5 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{message.message}</p>
        <div className="flex gap-3 justify-end">
          {message.cancelText && (
            <button
              onClick={() => answer(message.onCancel)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'}`}
            >
              {message.cancelText}
            </button>
          )}
          <button
            onClick={() => answer(message.onConfirm)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${message.variant === 'danger' ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-sky-500 hover:bg-sky-600 text-white'}`}
          >
            {message.confirmText || 'OK'}
          </button>
        </div>
      </div>
    </div>
  );
}
