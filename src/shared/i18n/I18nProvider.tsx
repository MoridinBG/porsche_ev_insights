import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { readJson, saveJson } from '../storage';
import { STORAGE_KEYS } from '../storageKeys';
import { DEFAULT_LANGUAGE, TEXTS, translate } from './translate';
import { I18nContext, type Translate } from './useTranslation';

/** The first language of the browser that the app has, otherwise English. */
const detectLanguage = () => navigator.languages.map(language => language.split('-')[0].toLowerCase()).find(code => TEXTS[code]) ?? DEFAULT_LANGUAGE;

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(() => {
    const saved = readJson<string>(STORAGE_KEYS.LANGUAGE);
    return saved && TEXTS[saved] ? saved : detectLanguage();
  });

  useEffect(() => { saveJson(STORAGE_KEYS.LANGUAGE, language); }, [language]);

  const t = useCallback<Translate>((key, values) => translate(language, key, values), [language]);

  const context = useMemo(() => ({ language, setLanguage: (code: string) => { if (TEXTS[code]) setLanguage(code); }, t }), [language, t]);
  return <I18nContext.Provider value={context}>{children}</I18nContext.Provider>;
}
