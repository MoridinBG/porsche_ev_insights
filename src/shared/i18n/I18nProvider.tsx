import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { readJson, writeJson } from '../storage';
import { STORAGE_KEYS } from '../storageKeys';
import * as translations from './translations';
import { I18nContext, type Translate } from './useTranslation';

type Texts = { [key: string]: string | Texts };

const TEXTS: Record<string, Texts> = translations;
const DEFAULT_LANGUAGE = 'en';

/** The first language of the browser that the app has, otherwise English. */
const detectLanguage = () => navigator.languages.map(language => language.split('-')[0].toLowerCase()).find(code => TEXTS[code]) ?? DEFAULT_LANGUAGE;

function findText(language: string, key: string) {
  const value = key.split('.').reduce<string | Texts | undefined>((texts, part) => (typeof texts === 'object' ? texts[part] : undefined), TEXTS[language]);
  return typeof value === 'string' ? value : undefined;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(() => {
    const saved = readJson<string>(STORAGE_KEYS.LANGUAGE);
    return saved && TEXTS[saved] ? saved : detectLanguage();
  });

  useEffect(() => { writeJson(STORAGE_KEYS.LANGUAGE, language); }, [language]);

  const t = useCallback<Translate>((key, values = {}) => {
    const text = findText(language, key) ?? findText(DEFAULT_LANGUAGE, key);
    if (text === undefined) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    return text.replace(/\{(\w+)\}/g, (placeholder, name) => String(values[name] ?? placeholder));
  }, [language]);

  const context = useMemo(() => ({ language, setLanguage: (code: string) => { if (TEXTS[code]) setLanguage(code); }, t }), [language, t]);
  return <I18nContext.Provider value={context}>{children}</I18nContext.Provider>;
}
