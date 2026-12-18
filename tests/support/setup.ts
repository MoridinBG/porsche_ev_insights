import { afterEach, beforeEach, vi } from 'vitest';

// Node 25 and later have a localStorage of their own, which warns without a file
beforeEach(() => { if (typeof window !== 'undefined') localStorage.clear(); });
afterEach(() => { vi.useRealTimers(); });
