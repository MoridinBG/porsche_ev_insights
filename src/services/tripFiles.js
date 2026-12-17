import JSZip from 'jszip';
import { isAudiFormat, parseAudiCSV, parseCSV } from '../utils/csvParser';
import { extractVehicleModel } from './dataProcessor';

const AUDI_MODEL = 'Audi e-tron GT';

/** Error whose message is a translation key. */
export class TripFileError extends Error {}

const audiFile = (file, rows, vin) => ({ name: file.name, rows: rows.length, data: rows, model: AUDI_MODEL, isAudi: true, vin });

async function readAudiZip(file) {
  const zip = await JSZip.loadAsync(file);
  const find = (...names) => Object.keys(zip.files).find(f => names.some(name => f.toLowerCase().includes(name)));
  // Short-term memory holds single trips, so it is better than long-term memory
  const dataFile = find('short-term', 'short term') || find('long-term', 'long term');
  if (!dataFile) throw new TripFileError('upload.audiNoDataFile');
  const { rows, vin } = parseAudiCSV(await zip.files[dataFile].async('string'));
  if (rows.length === 0) throw new TripFileError('upload.audiParseError');
  return audiFile(file, rows, vin);
}

/**
 * Reads an exported trip file: a Porsche CSV, or an Audi CSV or ZIP.
 * Audi files are recognized by their content, because users may pick the wrong upload area.
 */
export async function readTripFile(file, type) {
  if (type === 'audi' && file.name.endsWith('.zip')) return readAudiZip(file);
  const text = await file.text();
  if (isAudiFormat(text)) {
    const { rows, vin } = parseAudiCSV(text);
    if (rows.length > 0) return audiFile(file, rows, vin);
  }
  const rows = parseCSV(text);
  return { name: file.name, rows: rows.length, data: rows, model: extractVehicleModel(file.name), isAudi: false };
}
