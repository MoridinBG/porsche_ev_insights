import type JSZip from 'jszip';
import { MI_TO_KM } from '../../shared/unitSystems';
import { toConsumption, type Trip } from './trip';

export interface TripFile {
  name: string;
  trips: Trip[];
  /** Car model from the file name or the file type, or null. */
  model: string | null;
  isAudi: boolean;
}

/** Error whose message is a translation key. */
export class TripFileError extends Error {}

const two = (text = '0') => text.padStart(2, '0');

/** Turns a time from a file into the format of a trip, or null. Dates with slashes are dd/mm/yyyy, unless isMonthFirst. */
function readEndTime(text: string, isMonthFirst: boolean): string | null {
  const iso = text.match(/^(\d{4})-(\d\d)-(\d\d)(?:[T ](\d\d:\d\d)(:\d\d)?(?:\.\d+)?\s*(Z|[+-]\d\d:?\d\d)?)?$/i);
  const slashes = text.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})(?:\D+(\d{1,2}):(\d{2}))?/);
  let endTime = '';
  if (iso) {
    const [, year, month, day, time, seconds = ':00', zone = ''] = iso;
    endTime = `${year}-${month}-${day}${time ? `T${time}${seconds}${zone.toUpperCase()}` : ''}`;
  } else if (slashes) {
    const [, first, second, year, hours, minutes] = slashes;
    const [day, month] = isMonthFirst ? [second, first] : [first, second];
    endTime = `${year}-${two(month)}-${two(day)}${hours ? `T${two(hours)}:${minutes}:00` : ''}`;
  }
  const date = new Date(endTime);
  if (Number.isNaN(date.getTime())) return null;
  return /(Z|[+-]\d\d:?\d\d)$/.test(endTime) ? date.toISOString() : endTime;
}

const parse = (text = '') => parseFloat(text.replace(',', '.'));
const toNumber = (text?: string) => parse(text) || 0;

type Row = Pick<Trip, 'distanceKm' | 'consumption' | 'speedKmh'> & { time: string };

/** Rows without a usable time or distance are left out. */
function toTrips(rows: Row[]): Trip[] {
  const isMonthFirst = rows.some(({ time }) => /^\d{1,2}\/(1[3-9]|2\d|3[01])\//.test(time));
  return rows.flatMap(({ time, ...values }) => {
    const endTime = readEndTime(time, isMonthFirst);
    return endTime && values.distanceKm > 0 ? [{ endTime, ...values, source: 'file' as const }] : [];
  });
}

function splitLine(line: string, delimiter: string) {
  const cells: string[] = [];
  let current = '';
  let inQuotes = false;
  for (const char of line) {
    if (char === '"') inQuotes = !inQuotes;
    else if (char === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else current += char;
  }
  return [...cells, current.trim()];
}

const toLines = (text: string) => text.trim().split('\n');

// Headers of the English and the Portuguese export
const COLUMNS = {
  time: ['arrival time', 'data de chegada', 'arrival date'],
  distance: ['distance (km)', 'distância', 'distance'],
  consumption: ['avg. consumption (kwh/100 km)', 'consumo', 'consumption'],
  speed: ['average speed (km/h)', 'velocidade média', 'average speed']
};

/** Turns rows with the column names of the Porsche export into trips. The names are in lower case. */
export function readRows(rows: Record<string, string>[]): Trip[] {
  return toTrips(rows.map(row => {
    const read = (names: string[]) => names.map(name => row[name]).find(Boolean) ?? '';
    return {
      time: read(COLUMNS.time), distanceKm: toNumber(read(COLUMNS.distance)),
      consumption: toConsumption(parse(read(COLUMNS.consumption))), speedKmh: toNumber(read(COLUMNS.speed))
    };
  }));
}

function readPorscheCsv(text: string): Trip[] {
  const [header, ...lines] = toLines(text);
  const delimiter = header.includes(';') ? ';' : ',';
  const names = splitLine(header, delimiter).map(name => name.toLowerCase());
  return readRows(lines.map(line => {
    const cells = splitLine(line, delimiter);
    return Object.fromEntries(names.map((name, index) => [name, cells[index] ?? '']));
  }));
}

/**
 * Reads the export of an Audi e-tron GT. Lines about the car and the route come before the header.
 * The header tells the units: km, or miles with kWh per 100 miles. A consumption looks like "⌀ 31.54".
 */
function readAudiCsv(text: string): Trip[] {
  const lines = toLines(text);
  const headerIndex = lines.findIndex(line => /end of journey|fim da viagem|fin del viaje/i.test(line));
  if (headerIndex < 0) return [];
  const isMetric = / km|km\/h/i.test(lines[headerIndex]);
  const factor = isMetric ? 1 : MI_TO_KM;
  // Large distances have a separator for thousands: "1.314,2" km or "1,314.2" miles
  const readDistance = (cell: string) => toNumber(/\..*,|,.*\./.test(cell) ? cell.replace(isMetric ? /\./g : /,/g, '') : cell);
  return toTrips(lines.slice(headerIndex + 1).map(line => splitLine(line, ';')).filter(cells => cells.length >= 5).map(([time, distance, , speed, consumption]) => ({
    time, distanceKm: readDistance(distance) * factor, consumption: toConsumption(parse(consumption.replace(/[⌀\s]/g, '')) / factor), speedKmh: toNumber(speed) * factor
  })));
}

const isAudiCsv = (text: string) => /^[A-Z0-9]{17};/.test(text.trim()) || /Route:|Electric motor|Elektromotor|Motor elétrico/.test(text);

async function readAudiZip(file: File) {
  const { default: zipReader } = await import('jszip');
  const zip: JSZip = await zipReader.loadAsync(await file.arrayBuffer());
  const find = (pattern: RegExp) => Object.keys(zip.files).find(name => pattern.test(name));
  // Short-term memory holds single trips, so it is better than long-term memory
  const name = find(/short[- ]term/i) ?? find(/long[- ]term/i);
  if (!name) throw new TripFileError('upload.audiNoDataFile');
  return zip.files[name].async('string');
}

/** The file name of the My Porsche app is "<model>-<text in the language of the phone>-YYYY-MM-DD_HH-MM.csv". */
const readModelName = (fileName: string) => fileName.match(/^(.+?)-[^-]+-\d{4}-\d{2}-\d{2}/)?.[1].trim() ?? null;

/** Reads an exported file. Audi files are recognized by their content, because users may pick the wrong upload area. */
export async function readTripFile(file: File): Promise<TripFile> {
  const isZip = file.name.toLowerCase().endsWith('.zip');
  const text = isZip ? await readAudiZip(file) : await file.text();
  const isAudi = isZip || isAudiCsv(text);
  const trips = isAudi ? readAudiCsv(text) : readPorscheCsv(text);
  if (trips.length === 0) throw new TripFileError(isAudi ? 'upload.audiParseError' : 'upload.noTrips');
  return { name: file.name, trips, model: isAudi ? 'Audi e-tron GT' : readModelName(file.name), isAudi };
}
