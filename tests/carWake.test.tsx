// @vitest-environment jsdom
import { screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { createMacan } from './support/fixtures';
import { type PorscheRequest, saveSession, simulatePorsche } from './support/porsche';
import { button, openTab, renderApp, textAfterWait } from './support/renderApp';

const isWake = ({ url }: PorscheRequest) => url.searchParams.has('wakeUpJob');
const report = (ageHours: number) => ({ GLOBAL_TIMESTAMP: { timestamp: new Date(Date.now() - ageHours * 3_600_000).toISOString() } });

/** Presses the button. After the wake-up, the car needs some readings until it sends new values. */
async function wakeCar(readingsUntilNew: number) {
  saveSession();
  const car = createMacan({ ...report(5), BATTERY_LEVEL: { percent: 80 } });
  let readings = -1;
  const porsche = simulatePorsche([car], request => {
    if (isWake(request)) readings = 0;
    else if (readings >= 0 && ++readings === readingsUntilNew) car.values = { ...report(0), BATTERY_LEVEL: { percent: 60 } };
    return undefined;
  });
  const user = renderApp();
  await user.click(await button('Try Sample Data'));
  await openTab(user, 'My Car');
  await screen.findByText('80%');
  expect(porsche.requests.some(isWake)).toBe(false);
  await user.click(await button('Refresh from car'));
  return porsche;
}

it('wakes the car once, and shows the values when they arrive', async () => {
  const porsche = await wakeCar(2);
  expect(await textAfterWait('60%')).toBeTruthy();
  expect(porsche.requests.filter(isWake)).toHaveLength(1);
  expect(await button('Refresh again in 10 min')).toHaveProperty('disabled', true);
});
it('gives up without waking the car again', async () => {
  const porsche = await wakeCar(Infinity);
  expect(await textAfterWait(/^The car did not answer/)).toBeTruthy();
  expect(porsche.requests.filter(isWake)).toHaveLength(1);
});
