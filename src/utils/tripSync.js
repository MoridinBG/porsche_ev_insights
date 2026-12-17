// Merging of trips and charge cycles from CSV exports and Porsche Connect.

const SAME_TRIP_MS = 2 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_ZONE_OFFSET_MS = 14 * 60 * 60 * 1000;
const ZONE_STEP_MS = 15 * 60 * 1000; // Every time zone offset is a multiple of 15 minutes
export const CONNECT_SOURCE = 'porsche_connect';

const isFromConnect = (row) => String(row.source || '').startsWith(CONNECT_SOURCE);

const toNumber = (value) => parseFloat(String(value ?? '').replace(',', '.')) || 0;

/**
 * Returns the end time of a trip as a Date, or null when it has no usable date.
 * Accepts API rows and every CSV header format. dd/mm/yyyy dates are local time.
 */
export function parseTripDate(row) {
  const raw = row?.date || row?.['arrival time'] || row?.['data de chegada'] || row?.['arrival date'];
  if (!raw) return null;
  let date;
  const dmy = typeof raw === 'string' && raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/);
  if (dmy) {
    date = new Date(+dmy[3], +dmy[2] - 1, +dmy[1], +(dmy[4] || 0), +(dmy[5] || 0));
  } else {
    date = new Date(raw);
  }
  return Number.isNaN(date.getTime()) ? null : date;
}

function describe(row) {
  const date = parseTripDate(row);
  if (!date) return null;
  return {
    time: date.getTime(),
    fromConnect: isFromConnect(row),
    dateOnly: !(row.date instanceof Date) && !/\d:\d{2}/.test(String(row.date || row['arrival time'] || row['data de chegada'] || row['arrival date'])),
    distance: toNumber(row.distance ?? row['distance (km)'] ?? row['distância']),
    consumption: toNumber(row.consumption ?? row['avg. consumption (kwh/100 km)'] ?? row['consumo'])
  };
}

function isSameTrip(a, b) {
  const gap = Math.abs(a.time - b.time);
  if (gap <= SAME_TRIP_MS && Math.abs(a.distance - b.distance) < 1) return true;
  if (a.fromConnect && b.fromConnect) return false;
  // A CSV time can be in another time zone, or missing. Then the values must match as well.
  const sameDay = new Date(a.time).toDateString() === new Date(b.time).toDateString();
  const remainder = gap % ZONE_STEP_MS;
  const zoneShift = gap <= MAX_ZONE_OFFSET_MS && Math.min(remainder, ZONE_STEP_MS - remainder) <= SAME_TRIP_MS;
  return ((a.dateOnly || b.dateOnly) ? sameDay : zoneShift)
    && Math.abs(a.distance - b.distance) < 0.05
    && Math.abs(a.consumption - b.consumption) < 0.05;
}

/**
 * Adds new rows to existing ones without duplicates.
 * Incoming rows without a usable date are skipped. Existing rows are never dropped, except
 * provisional ones: these describe a drive that may still be running, so each sync replaces them.
 */
export function mergeTrips(existing = [], incoming = []) {
  const kept = incoming.length > 0 ? existing.filter(row => !row.provisional) : existing;
  const byDay = new Map();
  const remember = (item) => {
    const day = Math.floor(item.time / DAY_MS);
    if (!byDay.has(day)) byDay.set(day, []);
    byDay.get(day).push(item);
  };
  for (const row of kept) {
    const item = describe(row);
    if (item) remember(item);
  }

  const added = [];
  let duplicates = 0;
  let invalid = 0;
  for (const row of incoming) {
    const item = describe(row);
    if (!item) { invalid++; continue; }
    const day = Math.floor(item.time / DAY_MS);
    const nearby = [day - 1, day, day + 1].flatMap(d => byDay.get(d) || []);
    if (nearby.some(other => isSameTrip(other, item))) { duplicates++; continue; }
    remember(item);
    added.push(row);
  }
  return { merged: [...kept, ...added], added: added.length, duplicates, invalid };
}

/** JSON storage turns dates into UTC strings. Restores them so that hours stay in local time. */
export function reviveConnectDates(rows = []) {
  return rows.map(row => (
    isFromConnect(row) && typeof row.date === 'string' ? { ...row, date: parseTripDate(row) } : row
  ));
}
