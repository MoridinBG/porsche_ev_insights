import * as translations from './translations';

type Texts = { [key: string]: string | Texts };

export const TEXTS: Record<string, Texts> = translations;
export const DEFAULT_LANGUAGE = 'en';

function findText(language: string, key: string) {
  const value = key.split('.').reduce<string | Texts | undefined>((texts, part) => (typeof texts === 'object' ? texts[part] : undefined), TEXTS[language]);
  return typeof value === 'string' ? value : undefined;
}

/** The text of a key in a language, or in English when the language lacks it, with the values filled in. */
export function translate(language: string, key: string, values: Record<string, string | number> = {}) {
  const text = findText(language, key) ?? findText(DEFAULT_LANGUAGE, key);
  if (text === undefined) {
    console.warn(`Translation key not found: ${key}`);
    return key;
  }
  return text.replace(/\{(\w+)\}/g, (placeholder, name) => String(values[name] ?? placeholder));
}
