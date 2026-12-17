import { cleanup, configure, render, screen } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { afterEach, vi } from 'vitest';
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
