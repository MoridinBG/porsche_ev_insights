/** Text colors, as [light, dark]. On My Car, green, amber and red always mean a state. Blue means an action. */
const TONES = {
  good: ['text-emerald-600', 'text-emerald-400'],
  warn: ['text-amber-600', 'text-amber-400'],
  bad: ['text-red-600', 'text-red-400'],
  normal: ['text-zinc-900', 'text-white'],
  quiet: ['text-zinc-500', 'text-zinc-400']
};
export type Tone = keyof typeof TONES;
export const toneClass = (tone: Tone = 'normal', darkMode: boolean) => TONES[tone][darkMode ? 1 : 0];
