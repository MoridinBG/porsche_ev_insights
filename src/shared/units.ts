import { CURRENCIES, MI_TO_KM, UNIT_SYSTEMS, US_GAL_TO_L, type UnitSystem } from './unitSystems';
import type { Translate } from './i18n';
import { precise } from './precise';
import { unitConvert } from './unitConvert';

export interface UnitPreferences {
  unitSystem: UnitSystem;
  currency: string;
  elecConsFormat: string;
  fuelConsFormat: string;
  pressureUnit: string;
}

export type Units = ReturnType<typeof createUnits>;

/** Formatters that turn stored metric values into the units the user selected. Numbers follow the language of the app, as the dates do. */
export function createUnits({ unitSystem, currency, elecConsFormat, fuelConsFormat, pressureUnit }: UnitPreferences, language: string) {
  const isImperial = unitSystem.startsWith('imperial');
  const isUK = unitSystem === 'imperial_uk';
  const sys = UNIT_SYSTEMS[unitSystem];
  const curr = CURRENCIES[currency];

  // Electric consumption conversion based on selected format (from kWh/100km)
  const convertElecCons = (kwh100km: number) => {
    if (kwh100km <= 0) return 0;
    switch (elecConsFormat) {
      case 'kWh/100km': return kwh100km;
      case 'km/kWh': return unitConvert.kwh100kmToKmKwh(kwh100km);
      case 'mi/kWh': return unitConvert.kwh100kmToMiKwh(kwh100km);
      case 'kWh/mi': return unitConvert.kwh100kmToKwhMi(kwh100km);
      case 'kWh/100mi': return unitConvert.kwh100kmToKwh100mi(kwh100km);
      case 'MPGe': return unitConvert.kwh100kmToMpge(kwh100km);
      default: return kwh100km;
    }
  };

  return {
    dist: (km: number, decimals = 0) => {
      const val = isImperial ? unitConvert.kmToMi(km) : km;
      return { value: precise.round(val, decimals), unit: sys.distance, formatted: `${precise.round(val, decimals).toLocaleString(language)} ${sys.distance}` };
    },
    speed: (kmh: number, decimals = 0) => {
      const val = isImperial ? unitConvert.kmhToMph(kmh) : kmh;
      return { value: precise.round(val, decimals), unit: sys.speed, formatted: `${precise.round(val, decimals)} ${sys.speed}` };
    },
    elecCons: (kwh100km: number, decimals = 1) => {
      const val = convertElecCons(kwh100km);
      return { value: precise.round(val, decimals), unit: elecConsFormat, formatted: `${precise.round(val, decimals)} ${elecConsFormat}` };
    },
    fuelCons: (l100km: number, decimals = 1) => {
      const val = l100km > 0 ? petrolConsumption.fromLiters(l100km, unitSystem, fuelConsFormat) : 0;
      return { value: precise.round(val, decimals), unit: fuelConsFormat, formatted: `${precise.round(val, decimals)} ${fuelConsFormat}` };
    },
    vol: (liters: number, decimals = 1) => {
      const val = isImperial ? (isUK ? unitConvert.lToUkGal(liters) : unitConvert.lToUsGal(liters)) : liters;
      return { value: precise.round(val, decimals), unit: sys.volume, formatted: `${precise.round(val, decimals)} ${sys.volume}` };
    },
    energy: (kwh: number) => `${precise.round(kwh, 1).toLocaleString(language)} kWh`,
    power: (kw: number) => `${precise.round(kw, 1).toLocaleString(language)} kW`,
    /** Elapsed time in h:mm:ss, including charges that span more than one day. */
    elapsed: (seconds: number) => {
      const minutes = Math.floor(seconds / 60);
      return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
    },
    /** A fraction as a whole percentage. signed adds a plus to a positive value. */
    percent: (fraction: number, signed = false) => {
      const value = Math.round(fraction * 100);
      return `${signed && value > 0 ? '+' : ''}${value}%`;
    },
    count: (value: number) => Math.round(value).toLocaleString(language),
    number: (value: number, decimals = 1) => precise.round(value, decimals).toLocaleString(language),
    /** A value per km as a value per mile with imperial units */
    perDist: (valuePerKm: number) => (isImperial ? valuePerKm * MI_TO_KM : valuePerKm),
    temp: (celsius: number) => (unitSystem === 'imperial_us' ? `${Math.round(celsius * 1.8 + 32)} °F` : `${celsius} °C`),
    money: (amount: number, decimals = 2) => {
      const val = amount.toLocaleString(language, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      return curr.position === 'before' ? `${curr.symbol}${val}` : `${val} ${curr.symbol}`;
    },
    distUnit: sys.distance,
    speedUnit: sys.speed,
    elecConsUnit: elecConsFormat,
    fuelConsUnit: fuelConsFormat,
    volUnit: sys.volume,
    currSymbol: curr.symbol,
    pressure: pressureUnit
  };
}

/** Translated labels for the trip length groups. The keys are the names in the processed data. */
export function getTripTypeLabels(unitSystem: UnitSystem, t: Translate): Record<string, string> {
  const isImperial = unitSystem.startsWith('imperial');
  const distUnit = UNIT_SYSTEMS[unitSystem].distance;

  if (isImperial) {
    return {
      'Micro (<5km)': `${t('tripTypes.micro')} (<3${distUnit})`,
      'Short (5-10km)': `${t('tripTypes.short')} (3-6${distUnit})`,
      'Medium (10-20km)': `${t('tripTypes.medium')} (6-12${distUnit})`,
      'Long (20-50km)': `${t('tripTypes.long')} (12-31${distUnit})`,
      'Very Long (>50km)': `${t('tripTypes.veryLong')} (>31${distUnit})`
    };
  }
  return {
    'Micro (<5km)': `${t('tripTypes.micro')} (<5${distUnit})`,
    'Short (5-10km)': `${t('tripTypes.short')} (5-10${distUnit})`,
    'Medium (10-20km)': `${t('tripTypes.medium')} (10-20${distUnit})`,
    'Long (20-50km)': `${t('tripTypes.long')} (20-50${distUnit})`,
    'Very Long (>50km)': `${t('tripTypes.veryLong')} (>50${distUnit})`
  };
}

/** Labels for the speed groups. The keys are the names in the processed data. */
export function getSpeedRangeLabels(unitSystem: UnitSystem): Record<string, string> {
  const isImperial = unitSystem.startsWith('imperial');
  const speedUnit = UNIT_SYSTEMS[unitSystem].speed;

  if (isImperial) {
    return {
      '0-20 km/h': `0-12 ${speedUnit}`,
      '20-40 km/h': `12-25 ${speedUnit}`,
      '40-60 km/h': `25-37 ${speedUnit}`,
      '60-80 km/h': `37-50 ${speedUnit}`,
      '80+ km/h': `50+ ${speedUnit}`
    };
  }
  return {
    '0-20 km/h': `0-20 ${speedUnit}`,
    '20-40 km/h': `20-40 ${speedUnit}`,
    '40-60 km/h': `40-60 ${speedUnit}`,
    '60-80 km/h': `60-80 ${speedUnit}`,
    '80+ km/h': `80+ ${speedUnit}`
  };
}

/** Axis limits of the consumption charts. */
export function getElecConsDomain(elecConsFormat: string): [number, number] {
  switch (elecConsFormat) {
    case 'kWh/100km': return [15, 40];
    case 'km/kWh': return [2, 7];
    case 'mi/kWh': return [1.5, 5];
    case 'kWh/mi': return [0.2, 0.8];
    case 'kWh/100mi': return [25, 65];
    default: return [15, 40];
  }
}
const isUkMpg = (unitSystem: UnitSystem) => unitSystem === 'imperial_uk';

/** Petrol consumption between L/100 km and the display format. */
export const petrolConsumption = {
  fromLiters(l100km: number, unitSystem: UnitSystem, fuelConsFormat: string) {
    if (fuelConsFormat === 'mpg') return isUkMpg(unitSystem) ? unitConvert.l100kmToMpgUk(l100km) : unitConvert.l100kmToMpgUs(l100km);
    return fuelConsFormat === 'km/L' ? unitConvert.l100kmToKmL(l100km) : l100km;
  },
  toLiters(value: number, unitSystem: UnitSystem, fuelConsFormat: string) {
    if (fuelConsFormat === 'mpg') return isUkMpg(unitSystem) ? unitConvert.mpgUkToL100km(value) : unitConvert.mpgUsToL100km(value);
    return fuelConsFormat === 'km/L' ? unitConvert.kmLToL100km(value) : value;
  }
};

/** Petrol price between per litre and the display unit: per US gallon with US units, otherwise per litre. */
export const petrolPrice = {
  fromLiter: (price: number, unitSystem: UnitSystem) => (unitSystem === 'imperial_us' ? price * US_GAL_TO_L : price),
  toLiter: (price: number, unitSystem: UnitSystem) => (unitSystem === 'imperial_us' ? price / US_GAL_TO_L : price)
};
