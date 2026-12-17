import { useState } from 'react';
import { readJson, saveJson } from '../../shared/storage';
import { STORAGE_KEYS } from '../../shared/storageKeys';
import { completePreferences, type Preferences } from './preferences';

/** Units and prices, saved in the browser. They are the same for all cars. */
export function usePreferences() {
  const [preferences, setPreferences] = useState(() => completePreferences(readJson(STORAGE_KEYS.PREFERENCES)));
  const savePreferences = (next: Partial<Preferences> | null) => {
    const complete = completePreferences(next);
    setPreferences(complete);
    saveJson(STORAGE_KEYS.PREFERENCES, complete);
  };
  return { preferences, savePreferences };
}
