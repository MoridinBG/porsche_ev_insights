import { useEffect, useState } from 'react';
import { readJson, saveJson } from '../../shared/storage';
import { STORAGE_KEYS } from '../../shared/storageKeys';

export type ThemeMode = 'light' | 'dark' | 'auto';

const systemTheme = () => window.matchMedia('(prefers-color-scheme: dark)');

/** The theme that the user selected, and whether the page is dark now. */
export function useTheme() {
  const [themeMode, setThemeMode] = useState(() => readJson<ThemeMode>(STORAGE_KEYS.THEME) ?? 'auto');
  const [systemDark, setSystemDark] = useState(() => systemTheme().matches);
  const darkMode = themeMode === 'auto' ? systemDark : themeMode === 'dark';

  useEffect(() => {
    const query = systemTheme();
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => { document.documentElement.classList.toggle('dark', darkMode); }, [darkMode]);
  useEffect(() => { saveJson(STORAGE_KEYS.THEME, themeMode); }, [themeMode]);

  return { themeMode, setThemeMode, darkMode };
}
