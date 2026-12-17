import { useEffect, useState } from 'react';
import { safeStorage } from '../../shared/storage';

const THEME_MODE_KEY = 'taycan_theme_mode';

/** Theme mode ('light', 'dark' or 'auto') and whether the page is dark now. */
export function useTheme() {
  const [themeMode, setThemeMode] = useState(() => safeStorage.get(THEME_MODE_KEY) || 'auto');
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const darkMode = themeMode === 'auto' ? systemDark : themeMode === 'dark';

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = event => setSystemDark(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    safeStorage.set(THEME_MODE_KEY, themeMode);
  }, [darkMode, themeMode]);

  return { themeMode, setThemeMode, darkMode };
}
