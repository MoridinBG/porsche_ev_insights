import JSZip from 'jszip';
import { describe, expect, it } from 'vitest';
import { readTripFile } from '../src/features/trips/readFile';
import { audiCsv, csvFile } from './support/fixtures';

const read = (text: string, name = 'trips.csv') => readTripFile(new File([text], name));

describe('Porsche file', () => {
  it('gives trips and the model from the file name', async () => {
    expect(await readTripFile(csvFile(['2026-11-02T08:10:00Z', '12,4', '20,5', '35']))).toMatchObject({
      model: 'Macan 4 Electric', isAudi: false,
      trips: [{ endTime: '2026-11-02T08:10:00.000Z', distanceKm: 12.4, consumption: 20.5, speedKmh: 35, source: 'file' }]
    });
  });
  it.each([
    ['2026-11-02T08:10:00Z', '2026-11-02T08:10:00.000Z'],
    ['2026-11-02T08:10:00+02:00', '2026-11-02T06:10:00.000Z'],
    ['2026-11-02T08:10:00', '2026-11-02T08:10:00'],
    ['25/11/2026 08:10', '2026-11-25T08:10:00'],
    ['25/11/2026', '2026-11-25']
  ])('reads the time %s', async (text, endTime) => {
    expect((await readTripFile(csvFile([text]))).trips[0].endTime).toBe(endTime);
  });
  it('reads the Portuguese export with commas between quoted values', async () => {
    const { trips } = await read('Data de chegada,Distância,Consumo,Velocidade média\n02/11/2026 08:10,"12,4","20,5",35');
    expect(trips).toMatchObject([{ endTime: '2026-11-02T08:10:00', distanceKm: 12.4, consumption: 20.5, speedKmh: 35 }]);
  });
  it('reads an empty consumption cell as unknown', async () => {
    expect((await readTripFile(csvFile(['2026-11-02T08:10:00Z', '12', '']))).trips).toMatchObject([{ distanceKm: 12, consumption: null }]);
  });
  it('leaves out rows without a time or a distance', async () => {
    expect((await readTripFile(csvFile(['garbage'], ['2026-11-02T08:10:00Z', '0'], ['2026-11-03T08:10:00Z']))).trips).toHaveLength(1);
  });
  it('rejects a file without trips', async () => {
    await expect(read('Some;Other;Table\n1;2;3')).rejects.toThrow('upload.noTrips');
  });
});

describe('Audi file', () => {
  it('reads metric values', async () => {
    const { trips, isAudi } = await read(audiCsv('km', '31/01/2026, 19:13;1.314,2;12:00;92;⌀ 31.54'));
    expect(isAudi).toBe(true);
    expect(trips).toMatchObject([{ endTime: '2026-01-31T19:13:00', distanceKm: 1314.2, consumption: 31.54, speedKmh: 92 }]);
  });
  it('converts miles', async () => {
    const [trip] = (await read(audiCsv('mi', '31/01/2026, 19:13;10;00:20;50;⌀ 40'))).trips;
    expect(trip.distanceKm).toBeCloseTo(16.09, 2);
    expect(trip.consumption).toBeCloseTo(24.85, 2);
    expect(trip.speedKmh).toBeCloseTo(80.5, 1);
  });
  it('prefers the single trips in a ZIP file', async () => {
    const zip = new JSZip();
    zip.file('Long-term memory.csv', audiCsv('km', '31/01/2026, 19:13;900;12:00;92;⌀ 25'));
    zip.file('Short-term memory.csv', audiCsv('km', '31/01/2026, 19:13;14;00:20;42;⌀ 25'));
    const file = new File([await zip.generateAsync({ type: 'arraybuffer' })], 'export.zip');
    expect((await readTripFile(file)).trips).toMatchObject([{ distanceKm: 14 }]);
  });
});
