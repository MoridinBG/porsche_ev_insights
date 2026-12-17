import { createContext, useContext } from 'react';

export const I18nContext = createContext(null);

/**
 * Hook to access i18n functionality
 * @returns {{ language: string, setLanguage: function, t: function, translations: object, supportedLanguages: array }}
 */
export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}

/**
 * Hook to get just the translation function (for performance)
 * @returns {function} The translation function
 */
export function useT() {
  const { t } = useTranslation();
  return t;
}
