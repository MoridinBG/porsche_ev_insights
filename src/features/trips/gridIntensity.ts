/**
 * Yearly average lifecycle emissions of electricity generation, in g CO2e per kWh.
 * Source: Ember, yearly electricity data, 2025 ("Total generation", emissions intensity),
 * https://ember-energy.org/data/yearly-electricity-data/
 * Keys are ISO country codes, and EU for the EU-27.
 */
export const GRID_INTENSITY: Record<string, number> = {
  EU: 211,
  AT: 117, BE: 151, BG: 275, CY: 505, CZ: 401, DE: 334, DK: 112, EE: 319, ES: 154, FI: 59, FR: 41, GR: 325, HR: 159, HU: 162,
  IE: 261, IT: 285, LT: 138, LU: 111, LV: 135, MT: 483, NL: 254, PL: 591, PT: 128, RO: 259, SE: 36, SI: 183, SK: 95,
  GB: 218, NO: 28, CH: 39, IS: 28,
  US: 384, CA: 192, MX: 481, BR: 109,
  AU: 518, NZ: 96,
  JP: 474, CN: 528, KR: 418, IN: 666, SG: 497
};

export const GRID_SOURCE = 'Ember 2025';

const SOUTHERN = ['AU', 'NZ', 'BR'];

export const getRegionName = (code: string, language: string) => new Intl.DisplayNames([language], { type: 'region' }).of(code) ?? code;

export const isSouthern = (country: string) => SOUTHERN.includes(country);

/** g CO2e per kWh: the custom value, or the one of the country. */
export const getGridIntensity = ({ country, customGridCo2 }: { country: string; customGridCo2: number | null }) => customGridCo2 ?? GRID_INTENSITY[country];
