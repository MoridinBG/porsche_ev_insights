const errorListeners = new Set<() => void>();

/** Calls the listener when the browser refuses to save, for example because its storage is full. Returns a function that stops this. */
export function onSaveError(listener: () => void) {
  errorListeners.add(listener);
  return () => { errorListeners.delete(listener); };
}

export function readSaved(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveText(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn('Could not save:', error);
    errorListeners.forEach(listener => listener());
  }
}

/** Returns null when nothing usable is saved. */
export function readJson<T>(key: string): T | null {
  try {
    return JSON.parse(readSaved(key) ?? 'null');
  } catch {
    return null;
  }
}

export const saveJson = (key: string, value: unknown) => saveText(key, JSON.stringify(value));

export function removeSaved(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // A browser without storage has nothing to remove
  }
}
