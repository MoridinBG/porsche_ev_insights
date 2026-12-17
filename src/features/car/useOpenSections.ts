import { useState } from 'react';
import { readJson, saveJson } from '../../shared/storage';
import { STORAGE_KEYS } from '../../shared/storageKeys';

export type SectionName = 'charging' | 'climate' | 'doors' | 'service' | 'places' | 'photos';

/** Which sections of My Car are open. The browser remembers it. */
export function useOpenSections() {
  const [open, setOpen] = useState<SectionName[]>(() => readJson(STORAGE_KEYS.OPEN_SECTIONS) ?? ['charging']);
  const toggle = (name: SectionName) => {
    const next = open.includes(name) ? open.filter(other => other !== name) : [...open, name];
    setOpen(next);
    saveJson(STORAGE_KEYS.OPEN_SECTIONS, next);
  };
  return { open, toggle };
}
