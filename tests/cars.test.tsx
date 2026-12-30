// @vitest-environment jsdom
import { screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { accountTrip, createMacan, createTaycan, csvFile, OTHER_VIN, tripValues, VIN } from './support/fixtures';
import { saveSession, simulatePorsche } from './support/porsche';
import { button, expectTrips, importFile, openSettings, openTab, renderApp, reopenApp, restoreBackup, selectCar, textAfterWait } from './support/renderApp';

const morning = accountTrip('2026-12-01T06:00:00Z');
const evening = accountTrip('2026-12-01T17:00:00Z');
const fileTrips = csvFile(['2026-11-01T08:00:00'], ['2026-11-02T08:00:00'], ['2026-11-03T08:00:00']);
const mergeQuestion = 'Add your trips to this car?';

/** The account has a Macan with one trip and a Taycan with two. */
function openTwoCars() {
  saveSession();
  const porsche = simulatePorsche([
    createMacan({ BATTERY_LEVEL: { percent: 80 }, ...tripValues([morning]) }, { LOCK: {} }),
    createTaycan({ BATTERY_LEVEL: { percent: 50 }, ...tripValues([morning, evening]) }, { LOCK: {} })
  ]);
  return { porsche, user: renderApp() };
}

/** Imports three trips without an account, then opens the app with one. */
async function importThenConnect(...cars: Parameters<typeof simulatePorsche>[0] & object) {
  await importFile(renderApp(), fileTrips);
  saveSession();
  simulatePorsche(cars);
  return reopenApp();
}

it('shows the trips of the selected car, also after a restart', async () => {
  const { user } = openTwoCars();
  await expectTrips(user, 1);
  await selectCar(user, /Taycan/);
  await expectTrips(user, 2);
  await expectTrips(reopenApp(), 2);
});

it('closes an open command when another car is selected', async () => {
  const { user } = openTwoCars();
  await openTab(user, 'My Car');
  await user.click(await button('Lock'));
  expect(screen.getByRole('dialog').textContent).toContain('Macan 4 Electric');
  await selectCar(user, /Taycan/);
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('sends a command to the selected car', async () => {
  const { porsche, user } = openTwoCars();
  await openTab(user, 'My Car');
  await selectCar(user, /Taycan/);
  await screen.findByText('50%');
  await user.click(await button('Lock'));
  await user.click(await button('Send to car'));
  expect(await textAfterWait('Lock: done.')).toBeTruthy();
  expect(porsche.requests.filter(({ method }) => method === 'POST').map(({ url }) => url.pathname.includes(OTHER_VIN))).toEqual([true]);
});

it('keeps the selected car while a command runs', async () => {
  const { user } = openTwoCars();
  await openTab(user, 'My Car');
  await user.click(await button('Lock'));
  await user.click(await button('Send to car'));
  const isLocked = screen.getByLabelText('Current car').hasAttribute('disabled');
  await textAfterWait('Lock: done.');
  expect([isLocked, screen.getByLabelText('Current car').hasAttribute('disabled')]).toEqual([true, false]);
});

it('keeps the trips of a car that left the account, without commands', async () => {
  saveSession();
  simulatePorsche([createMacan(tripValues([morning, evening]), { LOCK: {} })]);
  await expectTrips(renderApp(), 2);

  simulatePorsche([createTaycan()]);
  const user = reopenApp();
  await selectCar(user, /Macan/);
  await expectTrips(user, 2);
  await openTab(user, 'My Car');
  expect(await button('Connect to Porsche')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Lock' })).toBeNull();
});

it('adds the trips of the local car to the only Porsche after "Yes"', async () => {
  const user = await importThenConnect(createMacan(tripValues([morning])));
  await screen.findByText(mergeQuestion);
  expect(screen.getByRole('alertdialog').textContent).toContain(VIN.slice(-6));
  await user.click(await button('Yes'));
  await expectTrips(user, 4);
  expect(screen.queryByLabelText('Current car')).toBeNull();
});

it('keeps both cars after "No" and does not ask again', async () => {
  await (await importThenConnect(createMacan(tripValues([morning])))).click(await button('No'));
  const user = reopenApp();
  await selectCar(user, /AAAAA2/);
  await expectTrips(user, 1);
  expect(screen.queryByText(mergeQuestion)).toBeNull();
});

it('asks with several cars only when one of them is selected', async () => {
  const user = await importThenConnect(createMacan(), createTaycan(tripValues([morning])));
  await expectTrips(user, 3);
  await screen.findByLabelText('Current car');
  expect(screen.queryByText(mergeQuestion)).toBeNull();
  await selectCar(user, /Taycan/);
  expect((await screen.findByRole('alertdialog')).textContent).toContain('Taycan 4S');
});

it('keeps the running drive when a file is imported', async () => {
  saveSession();
  simulatePorsche([createMacan(tripValues([morning], evening))]);
  const user = renderApp();
  await expectTrips(user, 2);
  await importFile(user, fileTrips, 'Merge');
  await expectTrips(user, 5);
});

it('keeps the running drive when an old backup with downloaded trips is restored', async () => {
  saveSession();
  simulatePorsche([createMacan(tripValues([morning], evening))]);
  const user = renderApp();
  await expectTrips(user, 2);
  const download = { date: '2026-10-01T06:00:00.000Z', distance: 30, consumption: 18, avgSpeed: 50, source: 'porsche_connect' };
  await restoreBackup(user, { version: 5, rawData: { start: [download], charge: [] } });
  await expectTrips(user, 3);
});

it('keeps the battery size of the local car when its trips join a Porsche', async () => {
  await restoreBackup(renderApp(), { version: 5, vehicleModel: 'Macan 4 Electric', rawData: { start: [{ 'arrival time': '2026-11-01T08:00:00', 'distance (km)': '12' }], charge: [] }, settings: { batteryCapacity: 91 } });
  saveSession();
  simulatePorsche([createMacan()]);
  const user = reopenApp();
  await user.click(await button('Yes'));
  await openSettings(user);
  expect(screen.getByLabelText(/Battery Capacity/)).toHaveProperty('value', '91');
});

it('shows the charges that the car reported before, after it reports a newer one', async () => {
  const charge = (id: string, day: string, energy: number) =>
    ({ id, startChargingDateTimeWithOffset: `2026-12-${day}T20:00:00+02:00`, totalChargedEnergykWh: energy });
  const macan = createMacan({ CHARGING_SESSION_HISTORY: { list: [charge('a', '01', 34)] } });
  saveSession();
  simulatePorsche([macan, createTaycan()]);
  const user = renderApp();
  await openTab(user, 'Battery');
  await screen.findByText(/34 kWh/);
  await selectCar(user, /Taycan/);
  macan.values.CHARGING_SESSION_HISTORY = { list: [charge('b', '05', 21)] };
  await selectCar(user, /Macan/);
  await screen.findByText(/21 kWh/);
  expect(screen.getByText(/34 kWh/)).toBeTruthy();
});

it('replaces only the trips of the current car', async () => {
  const { user } = openTwoCars();
  await expectTrips(user, 1);
  await selectCar(user, /Taycan/);
  await expectTrips(user, 2);
  await importFile(user, fileTrips, 'Replace');
  await expectTrips(user, 3);
  await selectCar(user, /Macan/);
  await expectTrips(user, 1);
});
