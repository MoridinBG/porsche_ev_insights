// @vitest-environment jsdom
import { screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { createMacan } from './support/fixtures';
import { type PorscheRequest, saveSession, simulatePorsche } from './support/porsche';
import { button, openTab, renderApp, textAfterWait } from './support/renderApp';

type Result = [number, unknown] | Error;
const result = (value: string, cause?: string): Result => [200, { status: { id: 'c1', result: value, cause } }];
const isCommand = ({ url }: PorscheRequest) => url.pathname.includes('/commands');

/** Opens My Car. Porsche gives the answers to commands one after another, and repeats the last one. */
async function openMyCar(commands: Record<string, object>, ...answers: Result[]) {
  saveSession();
  const porsche = simulatePorsche([createMacan({ BATTERY_LEVEL: { percent: 80 } }, commands)], request => {
    if (!isCommand(request)) return undefined;
    const answer = answers.length > 1 ? answers.shift()! : answers[0];
    if (answer instanceof Error) throw answer;
    return answer;
  });
  const user = renderApp();
  await openTab(user, 'My Car');
  return { porsche, user };
}

async function lock(...answers: Result[]) {
  const { porsche, user } = await openMyCar({ LOCK: {} }, ...answers);
  await user.click(await button('Lock'));
  await user.click(await button('Send to car'));
  return porsche;
}

it('waits until the car has performed the command', async () => {
  const porsche = await lock(result('ACCEPTED'), [500, {}], result('IN_PROGRESS'), result('PERFORMED'));
  expect(await textAfterWait('Lock: done.')).toBeTruthy();
  expect(porsche.requests.filter(isCommand).map(({ method }) => method)).toEqual(['POST', 'GET', 'GET', 'GET']);
});
it.each([
  ['Lock: failed. The car did not do this. Reason: the car has no connection', [result('ACCEPTED'), result('ERROR', 'NOT_CONNECTED')]],
  [/^Lock: failed/, [[400, {}] as Result]],
  [/^Lock: failed/, [[401, {}] as Result]],
  [/^Lock: Porsche did not allow this/, [[403, {}] as Result]],
  [/^Lock: no confirmation/, [new TypeError('offline')]],
  [/^Lock: no confirmation/, [result('ACCEPTED')]]
])('shows "%s" and sends the command once', async (message, answers) => {
  const porsche = await lock(...answers);
  expect(await textAfterWait(message)).toBeTruthy();
  expect(porsche.commands).toHaveLength(1);
});

it('shows the phone number of a breakdown call before the car has answered', async () => {
  const { porsche, user } = await openMyCar({ B_CALL_TRIGGER: {} }, [200, { status: { id: 'c1', result: 'ACCEPTED' }, data: { centerPhoneNumber: '+359 2 000000' } }]);
  await user.click(await button(/^Service and warnings/));
  await user.click(await button('Request help...'));
  await user.selectOptions(await screen.findByLabelText('Mobile network of your phone'), 'A1');
  await user.click(await screen.findByLabelText('I need help now. This is not a test.'));
  await user.click(await button('Request help now'));
  expect((await screen.findByRole('link', { name: '+359 2 000000' })).getAttribute('href')).toBe('tel:+3592000000');
  expect(porsche.requests.filter(isCommand)).toHaveLength(1);
});

it('says when Porsche confirms a lock that the car does not show', async () => {
  saveSession();
  simulatePorsche([createMacan({ LOCK_STATE_VEHICLE: { isLocked: false } }, { LOCK: {} })]);
  const user = renderApp();
  await openTab(user, 'My Car');
  await user.click(await button('Lock'));
  await user.click(await button('Send to car'));
  expect(await textAfterWait(/^Lock: Porsche confirmed this, but the car does not show the change/)).toBeTruthy();
});
