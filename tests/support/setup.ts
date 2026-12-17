import { afterEach, beforeEach, vi } from 'vitest';

beforeEach(() => globalThis.localStorage?.clear?.());
afterEach(() => { vi.useRealTimers(); });
