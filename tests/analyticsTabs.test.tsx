// @vitest-environment jsdom
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { button, openSettings, openTab, renderApp, restoreBackup } from './support/renderApp';

/** A backup of version 3 with one trip of 100 km at 20 kWh/100 km, and these settings. */
const oldBackup = (settings: object) =>
  ({ version: 3, data: { rawTrips: [{ date: '2026-12-01T08:00:00', distance: 100, consumption: 20, speed: 40 }] }, settings: { language: 'en', ...settings } });

it('asks for the model in the Battery tab, and then compares with the official values', async () => {
  const user = renderApp();
  await restoreBackup(user, oldBackup({}));
  await openTab(user, 'Battery');
  expect(await screen.findByText('Choose your model to see range estimates')).toBeTruthy();

  await user.selectOptions(screen.getByLabelText('Porsche EV Model'), 'macan-4-2024');
  // 95 kWh at 20 kWh/100 km, against 570 km WLTP
  expect(await screen.findByText('475 km Real-World Range')).toBeTruthy();
  expect(screen.getByText('83% vs Official WLTP 570 km')).toBeTruthy();
});

it('shows 8 L/100 km as 12.5 km/L', async () => {
  const user = renderApp();
  await openSettings(user);
  await user.selectOptions(screen.getByLabelText('Fuel Consumption'), 'km/L');
  expect(screen.getByLabelText('Petrol Consumption')).toHaveProperty('value', '12.5');
});

it('fills in the grid value of a country, and makes an edited value custom', async () => {
  const user = renderApp();
  await openSettings(user);
  await user.selectOptions(screen.getByLabelText('Electricity grid'), 'FR');
  expect(screen.getByLabelText('Grid CO₂ (g/kWh)')).toHaveProperty('value', '41');

  await user.type(screen.getByLabelText('Grid CO₂ (g/kWh)'), '5');
  expect(screen.getByLabelText('Electricity grid')).toHaveProperty('value', 'custom');
  expect(screen.getByLabelText('Grid CO₂ (g/kWh)')).toHaveProperty('value', '415');
});

it('keeps a typed US petrol price as typed', async () => {
  const user = renderApp();
  await openSettings(user);
  await user.selectOptions(screen.getByLabelText('Unit System'), 'imperial_us');
  const price = screen.getByLabelText('Petrol');
  await user.clear(price);
  await user.type(price, '3.459');
  expect(price).toHaveProperty('value', '3.459');
});

it('keeps the petrol cost of an old backup with petrol in km/L', async () => {
  const user = renderApp();
  await restoreBackup(user, oldBackup({ petrolConsumption: 12.5, petrolPrice: 1.8, fuelConsFormat: 'km/L' }));
  await openTab(user, 'Costs');
  // 100 km at 8 L/100 km and €1.80
  const card = (await screen.findAllByText('Petrol Equivalent'))[0].parentElement!;
  expect(within(card).getByText('€14.40')).toBeTruthy();
});

it('shows every measured figure in the sample', async () => {
  const user = renderApp();
  await user.click(await button('Try Sample Data'));

  await openTab(user, 'Insights');
  for (const title of ['Short Trips', 'Winter Range', 'Efficiency Trend', 'Weekend Trips', 'Long Trips', 'Your Efficiency Sweet Spot', 'Daily Commuter', 'AC Charging']) {
    expect(screen.getAllByText(title).length, title).toBeGreaterThan(0);
  }
  await openTab(user, 'Costs');
  expect(screen.getByText('Off-peak estimate')).toBeTruthy();
  await openTab(user, 'Battery');
  expect(screen.getByText(/vs Official WLTP/)).toBeTruthy();
  expect(screen.getByText('Range by Season')).toBeTruthy();
});

describe('the sample shows no guessed figures', () => {
  it('in the Battery tab: no battery health, seasonal variation or fixed off-peak saving', async () => {
    const user = renderApp();
    await user.click(await button('Try Sample Data'));
    await openTab(user, 'Battery');
    await screen.findByText('Full Cycles');
    expect(document.body.textContent).not.toMatch(/Battery Health|Seasonal Variation|Off-Peak Savings/);
  });
  it('in the Insights tab: no star rating, comparison cars or advice to charge less often', async () => {
    const user = renderApp();
    await user.click(await button('Try Sample Data'));
    await openTab(user, 'Insights');
    await screen.findByText('Highway Cruiser');
    expect(document.body.textContent).not.toMatch(/Efficiency Rating|Model S|EQS|Frequent Charging|charging less frequently|Monthly Trends/);
  });
});


it('explains how an insight is calculated', async () => {
  const user = renderApp();
  await user.click(await button('Try Sample Data'));
  await openTab(user, 'Insights');
  const heading = await screen.findByRole('heading', { name: /^Short Trips/ });
  within(heading).getByRole('button', { name: 'What is this?' }).focus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('tooltip').textContent).toMatch(/^Compares trips under 10 km with trips of 10 km or more\./);
});
