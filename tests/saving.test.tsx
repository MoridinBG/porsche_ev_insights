// @vitest-environment jsdom
import { screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { createMacan, csvFile } from './support/fixtures';
import { saveSession, simulatePorsche } from './support/porsche';
import { button, expectTrips, importFile, openSettings, openTab, renderApp, reopenApp, restoreBackup } from './support/renderApp';

const firstTrip = csvFile(['2026-12-01T08:00:00']);

/** Reads the file that the browser would save. */
function catchDownload() {
  let file: Blob | undefined;
  Object.assign(URL, { createObjectURL: (blob: Blob) => { file = blob; return 'blob:x'; }, revokeObjectURL() {} });
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  return async () => JSON.parse(await file!.text());
}

const oldDownload = { date: '2026-12-01T06:00:00.000Z', distance: 12, consumption: 20, avgSpeed: 40, source: 'porsche_connect' };
const oldFileRow = { 'arrival time': '2026-12-01T08:00:00', 'distance (km)': '12', 'average speed (km/h)': '40', 'avg. consumption (kwh/100 km)': '20' };
const oldBackup = {
  version: 5, data: {}, vehicleModel: 'Macan 4 Electric', chargeSessions: [],
  rawData: { start: [oldFileRow, oldDownload, { ...oldDownload }, { ...oldDownload, date: '2026-12-02T06:00:00.000Z' }], charge: [] },
  settings: { currency: 'GBP', language: 'de', batteryCapacity: 91, selectedVehicleId: 'macan-4-2024' }
};

it('restores each trip of an old backup once', async () => {
  const user = renderApp();
  await restoreBackup(user, { ...oldBackup, settings: undefined });
  await expectTrips(user, 2);
});

it('restores an old backup without the original rows', async () => {
  const user = renderApp();
  await restoreBackup(user, { version: 3, data: { rawTrips: [{ date: '2026-12-01T08:00:00', distance: 12, consumption: 20, speed: 40 }] }, settings: {} });
  await expectTrips(user, 1);
});

it('gives the car and the settings the values of an old backup', async () => {
  const user = renderApp();
  await restoreBackup(user, { ...oldBackup, settings: { ...oldBackup.settings, language: 'en' } });
  expect(screen.getByLabelText('Porsche EV Model')).toHaveProperty('value', 'macan-4-2024');
  expect(screen.getByLabelText(/Battery Capacity/)).toHaveProperty('value', '91');
  expect(screen.getByRole('option', { name: /British Pound/ })).toHaveProperty('selected', true);
});

it('replaces the present data with a new backup', async () => {
  const readDownload = catchDownload();
  const user = renderApp();
  await importFile(user, firstTrip);
  await openSettings(user);
  await user.click(await button('Download Backup (contains the VIN)'));
  const backup = await readDownload();

  await importFile(user, csvFile(['2026-12-02T08:00:00'], ['2026-12-03T08:00:00']), 'Merge');
  await expectTrips(user, 3);
  await restoreBackup(user, backup);
  await expectTrips(user, 1);
});

it('refuses a file that is not a backup', async () => {
  const user = renderApp();
  await openSettings(user);
  await user.upload(await screen.findByLabelText('Restore Backup'), new File(['{"name":"x"}'], 'x.json', { type: 'application/json' }));
  expect(await screen.findByText(/^Could not restore the backup/)).toBeTruthy();
});

it('restores a charging curve with the car and still opens version 6 backups with just the session', async () => {
  const readDownload = catchDownload();
  const startChargingDateTimeWithOffset = '2026-12-01T10:00:00Z';
  saveSession();
  simulatePorsche([createMacan({
    CHARGING_SESSION_HISTORY: { list: [{ id: 'one', startChargingDateTimeWithOffset, totalChargedEnergykWh: 48, peakChargingPowerkW: 103 }] },
    CHARGING_SESSION: { startChargingDateTimeWithOffset, timeBasedPowerCurve: [
      { durationSinceStartS: 0, chargingPowerkW: 103 }, { durationSinceStartS: 30, chargingPowerkW: 98 }
    ] }
  })]);
  const user = renderApp();
  await openTab(user, 'Battery');
  await screen.findByText('[48 kWh]');
  await openSettings(user);
  await user.click(await button('Download Backup (contains the VIN)'));
  const backup = await readDownload();
  await user.click(await button('Clear All Data'));
  await user.click(await button('Yes, Clear Data'));
  await restoreBackup(user, backup);
  await openTab(user, 'Battery');
  await user.click(await button(/48 kWh/));
  expect(screen.getByRole('figure', { name: 'Charging power over time' })).toBeTruthy();

  const chargeSessions = [{ ...backup.chargeSessions[0], car: backup.cars[0].id.slice(-6) }];
  await restoreBackup(user, { ...backup, version: 6, chargeSessions, chargeCurves: undefined });
  const next = reopenApp();
  await openTab(next, 'Battery');
  await next.click(await button(/48 kWh/));
  expect(screen.getByText('103 kW')).toBeTruthy();
  expect(screen.queryByRole('figure')).toBeNull();
});

it('says when the browser cannot save', async () => {
  const user = renderApp();
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('full', 'QuotaExceededError'); });
  await importFile(user, firstTrip);
  expect(await screen.findByText(/^The browser could not save your data/)).toBeTruthy();
});

it('clears everything after a confirmation', async () => {
  const user = renderApp();
  await importFile(user, firstTrip);
  await openSettings(user);
  await user.click(await button('Clear All Data'));
  await user.click(await button('Yes, Clear Data'));
  reopenApp();
  expect(await button('Try Sample Data')).toBeTruthy();
});
