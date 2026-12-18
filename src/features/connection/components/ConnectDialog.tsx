import { useEffect, useState, type FormEvent } from 'react';
import { useTranslation } from '../../../shared/i18n';
import { checkServerAvailable, login, type Captcha } from '../session';

interface ConnectDialogProps {
  darkMode: boolean;
  onClose: () => void;
  onConnected: () => void;
}

/** Sign-in to the Porsche account. Show it only while it is open, so that the password does not stay in memory. */
export function ConnectDialog({ darkMode, onClose, onConnected }: ConnectDialogProps) {
  const { t } = useTranslation();
  const [step, setStep] = useState<'check' | 'login' | 'captcha' | 'no_server'>('check');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [captcha, setCaptcha] = useState<Captcha | null>(null);
  const [captchaCode, setCaptchaCode] = useState('');

  useEffect(() => {
    if (step === 'check') checkServerAvailable().then(isAvailable => setStep(isAvailable ? 'login' : 'no_server'));
  }, [step]);

  const signIn = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setCaptchaCode('');
    try {
      const required = await login(email, password, step === 'captcha' && captcha ? { code: captchaCode, session: captcha.session } : undefined);
      if (!required) return onConnected();
      setCaptcha(required);
      setStep('captcha');
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : String(problem));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`relative w-full max-w-md rounded-2xl shadow-2xl ${darkMode ? 'bg-zinc-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-5 border-b ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
          <div className="flex items-center gap-3">
            {/* Porsche Connect logo */}
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${darkMode ? 'bg-zinc-800' : 'bg-zinc-100'}`}>
              <svg className={`w-6 h-6 ${darkMode ? 'text-sky-400' : 'text-sky-600'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
              </svg>
            </div>
            <div>
              <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                {t('porscheConnect.title')}
              </h2>
              <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {t('porscheConnect.subtitle')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose} aria-label={t('common.close')}
            className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-100 text-zinc-500'}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Checking state */}
          {step === 'check' && (
            <div className="flex flex-col items-center py-8">
              <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin mb-4" />
              <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {t('porscheConnect.checking')}
              </p>
            </div>
          )}

          {/* Login form */}
          {step === 'login' && (
            <form onSubmit={signIn} className="space-y-4">
              <p className={`text-sm mb-4 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {t('porscheConnect.loginDescription')}
              </p>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {t('porscheConnect.email')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  autoComplete="email"
                  className={`w-full px-4 py-2.5 rounded-xl border focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors ${
                    darkMode
                      ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500'
                      : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {t('porscheConnect.password')}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  className={`w-full px-4 py-2.5 rounded-xl border focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors ${
                    darkMode
                      ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500'
                      : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'
                  }`}
                />
              </div>

              {error && (
                <div className={`p-3 rounded-xl text-sm ${darkMode ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-red-50 text-red-600 border border-red-200'}`}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !email || !password}
                className={`w-full py-2.5 px-4 rounded-xl font-bold text-white transition-colors ${
                  loading || !email || !password
                    ? 'bg-zinc-600 cursor-not-allowed'
                    : 'bg-sky-500 hover:bg-sky-600'
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {t('porscheConnect.loggingIn')}
                  </span>
                ) : (
                  t('porscheConnect.login')
                )}
              </button>

              <p className={`text-xs text-center ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
                {t('porscheConnect.privacyNote')}
              </p>
            </form>
          )}

          {/* Captcha step */}
          {step === 'captcha' && (
            <form onSubmit={signIn} className="space-y-4">
              <p className={`text-sm mb-4 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {t('porscheConnect.captchaDescription')}
              </p>

              {/* Captcha image - always light background for visibility */}
              {captcha && (
                <div className="p-4 rounded-xl bg-white flex justify-center">
                  <img
                    src={captcha.image}
                    alt="Captcha"
                    className="max-w-full h-auto"
                    style={{ maxHeight: '120px' }}
                  />
                </div>
              )}

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {t('porscheConnect.captchaLabel')}
                </label>
                <input
                  type="text"
                  value={captchaCode}
                  onChange={(e) => setCaptchaCode(e.target.value)}
                  placeholder={t('porscheConnect.captchaPlaceholder')}
                  required
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  autoFocus
                  className={`w-full px-4 py-2.5 rounded-xl border focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors ${
                    darkMode
                      ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500'
                      : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'
                  }`}
                />
                <p className={`mt-1.5 text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{t('porscheConnect.captchaCaseSensitive')}</p>
              </div>

              {error && (
                <div className={`p-3 rounded-xl text-sm ${darkMode ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-red-50 text-red-600 border border-red-200'}`}>
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStep('login');
                    setCaptchaCode('');
                    setError(null);
                  }}
                  className={`flex-1 py-2.5 px-4 rounded-xl font-medium transition-colors ${
                    darkMode
                      ? 'bg-zinc-800 hover:bg-zinc-700 text-white'
                      : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'
                  }`}
                >
                  {t('common.back')}
                </button>
                <button
                  type="submit"
                  disabled={loading || !captchaCode}
                  className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-white transition-colors ${
                    loading || !captchaCode
                      ? 'bg-zinc-600 cursor-not-allowed'
                      : 'bg-sky-500 hover:bg-sky-600'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {t('porscheConnect.verifying')}
                    </span>
                  ) : (
                    t('porscheConnect.verifyCaptcha')
                  )}
                </button>
              </div>
            </form>
          )}

          {/* No server */}
          {step === 'no_server' && (
            <div className="text-center py-6">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${darkMode ? 'bg-red-500/10' : 'bg-red-50'}`}>
                <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
              </div>
              <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                {t('porscheConnect.errorTitle')}
              </h3>
              <p className={`text-sm mb-4 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {t('porscheConnect.serverUnavailable')}
              </p>
              <div className={`p-3 rounded-xl text-sm mb-4 ${darkMode ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-50 text-amber-600'}`}>
                {t('porscheConnect.serverInstructions')}
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={onClose}
                  className={`py-2.5 px-4 rounded-xl font-medium transition-colors ${
                    darkMode
                      ? 'bg-zinc-800 hover:bg-zinc-700 text-white'
                      : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'
                  }`}
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => setStep('check')}
                  className="py-2.5 px-4 rounded-xl font-bold bg-sky-500 hover:bg-sky-600 text-white transition-colors"
                >
                  {t('common.retry')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
