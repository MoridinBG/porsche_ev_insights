import { expect, it } from 'vitest';
import { en } from '../src/i18n/translations';
import { KNOWN_PARTS, parseServiceParts } from '../src/utils/serviceParts';

const part = (id, criticality, more) => ({ id, isVisible: true, isActive: true, criticality, ...more });

it('puts the most urgent part first and hides parts that are off', () => {
  const list = [part('0005', 1), part('0012', 1), part('0007', 5), { ...part('0016', 5), isVisible: false }, { ...part('0017', 5), isActive: false }];
  expect(parseServiceParts({ list }).map(p => p.id)).toEqual(['0007', '0005', '0012']);
});
it('keeps used up, not available and not sent apart', () => {
  const [p] = parseServiceParts({ list: [part('0007', 5, { remainingLifeTimeKm: 0, remainingLifeTimePercent: -1 })] });
  expect(p).toMatchObject({ kilometers: 0, percent: -1, days: null });
});
it('does not present an unknown urgency as good', () => {
  expect(parseServiceParts({ list: [part('0005', 0), part('0007', 9), part('0012')] }).map(p => p.urgency)).toEqual([0, 0, 0]);
  expect(parseServiceParts(undefined)).toBeNull();
});
it('has a name for every known part', () => {
  expect(Object.keys(en.myCar.partNames).sort()).toEqual(KNOWN_PARTS);
});
