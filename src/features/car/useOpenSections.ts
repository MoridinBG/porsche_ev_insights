import { useCallback, useState } from 'react';
import { STORAGE_KEYS } from '../../shared/storageKeys';
import { safeStorage } from '../../shared/storage';

const FIRST_OPEN = ['charging'];

/** Which sections of My Car are open. The browser remembers it. */
export function useOpenSections() {
  const [open, setOpen] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.OPEN_SECTIONS);
    return Array.isArray(saved) ? saved : FIRST_OPEN;
  });
  const toggle = useCallback(name => setOpen(prev => {
    const next = prev.includes(name) ? prev.filter(other => other !== name) : [...prev, name];
    safeStorage.set(STORAGE_KEYS.OPEN_SECTIONS, next);
    return next;
  }), []);
  return { open, toggle };
}
