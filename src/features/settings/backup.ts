import type { Car } from '../car/car';
import type { ChargeSession } from '../car/chargeSessions';
import type { OldBackup } from './oldBackup';
import type { Preferences } from './preferences';

const VERSION = 6;

/** Everything that the browser saves, except for the Porsche session. */
export interface Backup {
  cars: Car[];
  currentCarId: string | null;
  chargeSessions: ChargeSession[];
  settings: Preferences & { language: string };
}

export function createBackup(backup: Backup, now: Date) {
  const timestamp = now.toISOString();
  return {
    name: `porsche-ev-insights-backup-${timestamp.slice(0, 19).replaceAll(':', '-')}.json`,
    text: JSON.stringify({ version: VERSION, timestamp, ...backup }, null, 2)
  };
}

/** Throws when the text is not a backup of this app. */
export function readBackup(text: string): { current: Backup } | { old: OldBackup } {
  const content = JSON.parse(text);
  if (content?.version === VERSION && Array.isArray(content.cars)) return { current: content };
  if (content?.version > VERSION) throw new Error('This backup comes from a newer version of the app.');
  if (!content?.rawData && !content?.data && !content?.settings) throw new Error('This file is not a backup of this app.');
  return { old: content };
}
