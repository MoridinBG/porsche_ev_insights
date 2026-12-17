import type { TimeView } from './chartData';

const SLANTED = { angle: -45, textAnchor: 'end', height: 60, dy: 10 } as const;
const STRAIGHT = { angle: 0, textAnchor: 'middle', height: 30, dy: 0 } as const;

/** Leaves out labels and slants them, so that they do not overlap. */
export function getXAxisConfig(timeView: TimeView, length: number) {
  if (timeView === 'day') return { ...SLANTED, interval: Math.floor(length / 10) };
  if (timeView === 'week') return { ...SLANTED, interval: length > 20 ? 3 : length > 10 ? 1 : 0 };
  return length > 12 ? { ...SLANTED, interval: 1 } : { ...STRAIGHT, interval: 0 };
}
