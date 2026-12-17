import { expect, it } from 'vitest';
import { parseServiceParts } from '../src/features/car/serviceParts';

const part = (id: string, criticality?: number, more: object = {}) => ({ id, isVisible: true, isActive: true, criticality, ...more });

it('puts the most urgent part first and hides parts that are off', () => {
  const list = [part('0005', 1), part('0012', 1), part('0007', 5), { ...part('0016', 5), isVisible: false }, { ...part('0017', 5), isActive: false }];
  expect(parseServiceParts({ list })?.map(p => p.id)).toEqual(['0007', '0005', '0012']);
});
it('keeps used up, not available and not sent apart', () => {
  const parts = parseServiceParts({ list: [part('0007', 5, { remainingLifeTimeKm: 0, remainingLifeTimePercent: -1 })] });
  expect(parts?.[0]).toMatchObject({ kilometers: 0, percent: -1, days: null });
});
it('does not present an unknown urgency as good', () => {
  expect(parseServiceParts({ list: [part('0005', 0), part('0007', 9), part('0012')] })?.map(p => p.urgency)).toEqual([0, 0, 0]);
  expect(parseServiceParts(undefined)).toBeNull();
});
