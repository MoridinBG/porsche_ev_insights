// @vitest-environment jsdom
import { screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { createMacan, createTaycan } from './support/fixtures';
import { saveSession, simulatePorsche } from './support/porsche';
import { button, openTab, renderApp, reopenApp, selectCar } from './support/renderApp';

const charge = {
  id: 'one', chargeType: 'DC', startSoC: 25, endSoC: 75, totalChargedEnergykWh: 48, netDurationS: 1800,
  startChargingDateTimeWithOffset: '2026-12-01T10:00:00+02:00', endChargingDateTimeWithOffset: '2026-12-01T10:30:00+02:00',
  plugInDateTimeWithOffset: '2026-12-01T09:50:00+02:00', plugOutDateTimeWithOffset: '2026-12-01T10:45:00+02:00',
  averageChargingPowerkW: 96, peakChargingPowerkW: 145
};
const curve = {
  startChargingDateTimeWithOffset: '2026-12-01T08:00:00Z',
  timeBasedPowerCurve: [{ durationSinceStartS: 0, chargingPowerkW: 145, soc: 25 }, { durationSinceStartS: 1800, chargingPowerkW: 47, soc: 75 }]
};
const chart = 'Charging power over time';

it('shows calculated energy first and the reported figure in brackets only in the history', async () => {
  const list = ['01', '02', '03'].map(day => ({
    id: day, chargeType: 'AC', averageChargingPowerkW: 2.7, netDurationS: 13861, totalChargedEnergykWh: 29,
    startChargingDateTimeWithOffset: `2026-11-${day}T01:00:00Z`, endChargingDateTimeWithOffset: `2026-11-${day}T17:00:00Z`
  }));
  saveSession();
  simulatePorsche([createMacan({ CHARGING_SESSION_HISTORY: { list } })]);
  const user = renderApp();
  await openTab(user, 'Battery');
  const history = await screen.findByRole('list', { name: 'Charging History' });
  expect(within(history).getAllByRole('button', { name: /10\.4 kWh \[29 kWh\]/ })).toHaveLength(3);
  expect(screen.getByText('Typical AC Session').nextSibling?.textContent).toBe('10.4 kWh');
  const warning = /comes from the Porsche API and might be wrong/;
  expect(within(history).getAllByTitle(warning).map(value => value.textContent)).toEqual(Array(3).fill('[29 kWh]'));
  within(screen.getByText(/Brackets show the total/)).getByRole('button').focus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('tooltip').textContent).toMatch(warning);
  await openTab(user, 'My Car');
  expect(screen.queryByText(/29 kWh/)).toBeNull();
});

it('moves all charges to Battery, newest first, even without trips or three AC charges', async () => {
  const newer = { id: 'two', chargeType: 'AC', totalChargedEnergykWh: 12, startChargingDateTimeWithOffset: '2026-12-02T10:00:00+02:00' };
  saveSession();
  simulatePorsche([createMacan({ CHARGING_SESSION_HISTORY: { list: [{ ...charge, totalChargedEnergykWh: undefined }, newer] } })]);
  const user = renderApp();
  await openTab(user, 'Battery');
  const history = await screen.findByRole('list', { name: 'Charging History' });
  const [first, second] = within(history).getAllByRole('button');
  expect(first.textContent).toContain('AC');
  expect(first.textContent).toContain('[12 kWh]');
  expect(second.textContent).toContain('25% → 75%');
  expect(second.textContent).toContain('48 kWh');
  expect(second.textContent).not.toContain('[');
  expect(second.getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByText('Typical AC Session')).toBeNull();
  expect(screen.queryByText('Consumption Trend')).toBeNull();
  await user.click(second);
  expect(second.getAttribute('aria-expanded')).toBe('true');
  for (const text of ['Plugged in', 'Unplugged', '0:30:00', '96 kW', '145 kW']) expect(within(history).getByText(text)).toBeTruthy();
  expect(within(history).getByLabelText('Session summary')).toBeTruthy();
  expect(screen.queryByRole('figure')).toBeNull();
  await user.keyboard('{Enter}');
  expect(screen.queryByText('Peak power')).toBeNull();
  await user.click(first);
  expect(screen.getByText(/No power or battery levels/)).toBeTruthy();
  expect(history.textContent).not.toContain('0 kW');
  await openTab(user, 'My Car');
  expect(screen.queryByText('Charging History')).toBeNull();
});

it('shows a real curve only for its car and instant, even with repeated session IDs and a different UTC offset', async () => {
  saveSession();
  const macan = createMacan({ CHARGING_SESSION_HISTORY: { list: [charge] }, CHARGING_SESSION: curve });
  const taycan = createTaycan({ CHARGING_SESSION_HISTORY: { list: [{ ...charge, averageChargingPowerkW: 84, totalChargedEnergykWh: 42 }] } });
  // Two different cars can have the same last six characters.
  taycan.vehicle.vin = 'BBBBBBBBBBBAAAAA2';
  simulatePorsche([macan, taycan]);
  const user = renderApp();
  await openTab(user, 'Battery');
  // Give the responsive chart a size in jsdom.
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(400);
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(210);
  await user.click(await button(/48 kWh/));
  const figure = screen.getByRole('figure', { name: chart });
  expect(await within(figure).findByText('Charging power (kW)')).toBeTruthy();
  expect(within(figure).getByText('Battery level (%)')).toBeTruthy();
  await selectCar(user, /Taycan/);
  await user.click(await button(/42 kWh/));
  expect(screen.queryByRole('figure')).toBeNull();
  expect(screen.queryByText('[48 kWh]')).toBeNull();
  macan.values = {};
  await selectCar(user, /Macan/);
  expect(screen.queryByText('Peak power')).toBeNull();
  await user.click(await button(/48 kWh/));
  expect(screen.getByRole('figure', { name: chart })).toBeTruthy();
});

it('keeps a curve across restarts until its history arrives and leaves a nearby session on summary bars', async () => {
  saveSession();
  const nearby = { ...charge, id: 'nearby', totalChargedEnergykWh: 17, startChargingDateTimeWithOffset: '2026-12-01T08:00:01Z' };
  const car = createMacan({ CHARGING_SESSION_HISTORY: { list: [nearby] }, CHARGING_SESSION: curve });
  simulatePorsche([car]);
  const user = renderApp();
  await openTab(user, 'Battery');
  await user.click(await button(/48 kWh \[17 kWh\]/));
  expect(screen.queryByRole('figure')).toBeNull();
  expect(screen.queryByText('[48 kWh]')).toBeNull();

  car.values = { CHARGING_SESSION_HISTORY: { list: [charge] } };
  const next = reopenApp();
  await openTab(next, 'Battery');
  await next.click(await button(/\[48 kWh\]/));
  expect(screen.getByRole('figure', { name: chart })).toBeTruthy();
});
