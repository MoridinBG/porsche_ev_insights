import { createContext, useContext } from 'react';

/** Returns the text for a key such as "common.settings". A key without a text in the language gives the English text. */
export type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface I18n {
  language: string;
  setLanguage: (language: string) => void;
  t: Translate;
}

export const I18nContext = createContext<I18n | null>(null);

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
