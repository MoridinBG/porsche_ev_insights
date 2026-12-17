import { cleanup, configure, render, screen, waitFor } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { afterEach, expect, vi } from 'vitest';
import App from '../../src/app/App';
import { I18nProvider } from '../../src/shared/i18n';

// jsdom does not have these
window.matchMedia = () => Object.assign(new EventTarget(), { matches: false }) as MediaQueryList;
window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };

// The check whether an element is hidden takes most of the time in a page of this size
configure({ defaultHidden: true });
// Testing Library moves simulated time forward while it waits, but looks only for the timers of Jest
Object.assign(globalThis, { jest: { advanceTimersByTime: (ms: number) => vi.advanceTimersByTime(ms) } });

afterEach(cleanup);

/** Opens the app with what the browser has saved. Waiting times pass without delay. Returns the user who clicks and types. */
export function renderApp() {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] });
  render(<I18nProvider><App /></I18nProvider>);
  return userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
}

export const button = (name: string | RegExp) => screen.findByRole('button', { name });

/** Waits up to 3 minutes of simulated time, longer than any waiting time of the app. */
export const textAfterWait = (text: string | RegExp) => screen.findByText(text, undefined, { timeout: 180_000, interval: 1000 });

/** The navigation exists twice, for wide and for narrow pages. */
export const openTab = async (user: UserEvent, name: string) => user.click((await screen.findAllByRole('button', { name }))[0]);

/** Closes the app and opens it again. The browser keeps what it has saved. */
export function reopenApp() {
  cleanup();
  return renderApp();
}

export async function openSettings(user: UserEvent) {
  if (!screen.queryByText('Data Management')) await openTab(user, 'Settings');
}

/** Imports a Porsche file. The mode can be chosen only when the car already has trips. */
export async function importFile(user: UserEvent, file: File, mode?: 'Merge' | 'Replace') {
  await openSettings(user);
  await user.click(await button('Upload CSV Files'));
  if (mode) await user.click(await button(mode));
  await user.upload(await screen.findByLabelText(/Since Start/), file);
  await screen.findByText(file.name);
  await user.click(await button(/^(Process|Merge) Data$/));
  if (mode === 'Merge') await user.click(await button('OK'));
}

export async function restoreBackup(user: UserEvent, content: object) {
  await openSettings(user);
  await user.upload(await screen.findByLabelText('Restore Backup'), new File([JSON.stringify(content)], 'backup.json', { type: 'application/json' }));
  await screen.findByText('Backup restored successfully!');
  await user.click(await button('OK'));
}

export const selectCar = async (user: UserEvent, name: RegExp) =>
  user.selectOptions(await screen.findByLabelText('Current car'), await screen.findByRole('option', { name }));

/** Waits until the overview of the current car shows this number of trips. */
export async function expectTrips(user: UserEvent, count: number) {
  await openTab(user, 'Overview');
  await waitFor(() => expect(screen.getByText('Total Trips').nextSibling?.textContent).toBe(String(count)));
}
