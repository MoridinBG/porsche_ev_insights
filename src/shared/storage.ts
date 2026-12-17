/** Returns null when nothing usable is saved. */
export function readJson<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

/** Returns false when the browser refuses to save, for example because its storage is full. */
export function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeSaved(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // A browser without storage has nothing to remove
  }
}
