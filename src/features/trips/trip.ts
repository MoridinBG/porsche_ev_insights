export interface Trip {
  /**
   * An exact moment in UTC ("2026-11-02T08:10:00.000Z"), a local clock time ("2026-11-02T08:10:00") or only a date ("2026-11-02"),
   * depending on what the source knows.
   */
  endTime: string;
  distanceKm: number;
  /** kWh per 100 km, or null when the source did not report it */
  consumption: number | null;
  speedKmh: number;
  source: 'account' | 'file';
  /** The drive may not be finished. The next download from the account replaces it. */
  mayBeRunning?: true;
}

/** The time from one charge to the next. */
export type ChargeCycle = Pick<Trip, 'endTime' | 'distanceKm' | 'consumption' | 'source'>;

/** A driven trip never measures 0, so a 0 means that the source had no value. */
export const toConsumption = (value: number | null | undefined) => value || null;

export const hasConsumption = <T extends ChargeCycle>(trip: T): trip is T & { consumption: number } => trip.consumption !== null;

export const isDateOnly = (endTime: string) => endTime.length === 10;

/** In the time zone of the browser. A date without a time becomes midnight. */
export const toLocalDate = (endTime: string) => new Date(isDateOnly(endTime) ? `${endTime}T00:00:00` : endTime);

export interface TripHistory {
  trips: Trip[];
  chargeCycles: ChargeCycle[];
}
