import type { Translate } from '../../shared/i18n';
import type { TripTotals } from './statistics';

/** What kind of driving the trips show. */
export function getDrivingProfile({ summary }: TripTotals, t: Translate) {
  const { avgTripDistance } = summary;
  const profile = avgTripDistance < 15 ? 'urbanCommuter' : avgTripDistance < 30 ? 'mixedUse' : 'highwayCruiser';
  return t(`drivingProfiles.${profile}`);
}
