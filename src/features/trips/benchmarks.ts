import type { CarModel } from '../car/models';
import type { Translate } from '../../shared/i18n';
import { unitConvert } from '../../shared/unitConvert';
import type { UnitSystem } from '../../shared/unitSystems';
import type { BatteryAnalysis } from './battery';
import type { TripTotals } from './statistics';

// The first match counts, so the special Taycan bodies come before "taycan"
const CAR_NAMES = [
  { match: 'e-tron gt', key: 'yourEtronGT', shortName: 'e-tron GT' },
  { match: 'cross turismo', key: 'yourTaycanCT', shortName: 'Taycan Cross Turismo' },
  { match: 'sport turismo', key: 'yourTaycanST', shortName: 'Taycan Sport Turismo' },
  { match: 'macan', key: 'yourMacan', shortName: 'Macan Electric' },
  { match: 'cayenne', key: 'yourCayenne', shortName: 'Cayenne Electric' },
  { match: 'taycan', key: 'yourTaycan', shortName: 'Taycan' }
];
const UNKNOWN_CAR = { key: 'yourPorsche', shortName: 'Porsche' };

// kWh per 100 km
const getOtherCars = (isUS: boolean) => [
  { name: 'Model S', consumption: isUS ? unitConvert.mpgeToKwh100km(120) : 18.5 },
  { name: 'EQS', consumption: isUS ? unitConvert.mpgeToKwh100km(97) : 20.5 },
  { name: 'BMW i7', consumption: isUS ? unitConvert.mpgeToKwh100km(85) : 22.0 }
];

/** Stars for the difference to the official consumption in percent. */
function getRating(pctAboveOfficial: number) {
  if (pctAboveOfficial < 0) return 5;
  if (pctAboveOfficial <= 10) return 4;
  if (pctAboveOfficial <= 20) return 3;
  return pctAboveOfficial <= 30 ? 2 : 1;
}

/** Comparison with the official values and with other electric cars. */
export function calculateBenchmarks({ summary }: TripTotals, battery: BatteryAnalysis, model: CarModel | null, unitSystem: UnitSystem, t: Translate) {
  const { key, shortName } = CAR_NAMES.find(({ match }) => model?.name.toLowerCase().includes(match)) ?? UNKNOWN_CAR;
  const { avgTripDistance } = summary;
  const profile = avgTripDistance < 15 ? 'urbanCommuter' : avgTripDistance < 30 ? 'mixedUse' : 'highwayCruiser';
  return {
    officialLabel: battery.officialLabel,
    pctAboveOfficial: battery.consumptionVsOfficial,
    efficiencyRating: getRating(battery.consumptionVsOfficial),
    competitors: [
      { name: t(`benchmark.${key}`), consumption: summary.avgConsumption ?? 0 },
      { name: `${shortName} ${battery.officialLabel}`, consumption: battery.officialConsumption },
      ...getOtherCars(unitSystem === 'imperial_us')
    ],
    drivingProfile: t(`drivingProfiles.${profile}`)
  };
}
