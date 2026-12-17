import { expect, it } from 'vitest';
import { sanitize } from '../tools/sanitize.mjs';

it('hides personal data and keeps what is needed', () => {
  const out = sanitize({ vehicle: { vin: 'WP1ZZZXABSL000001', modelName: 'Macan 4 Electric', customName: 'Family car', licensePlate: 'CA1234XX' },
    measurements: {
      GPS_LOCATION: { key: 'GPS_LOCATION', status: { isEnabled: true, cause: 'NONE' }, value: { location: '42.69,23.32', direction: 90, lastModified: '2026-12-17T08:00:00Z' } },
      PAIRING_CODE: { key: 'PAIRING_CODE', status: { isEnabled: true }, value: { code: 'ABCDEF' } },
      CHARGING_PROFILES: { value: { list: [{ id: 4, name: 'Home street 5', minSoc: 80, position: { latitude: 42.6, longitude: 23.3, radius: 5 } }] } },
      CHARGING_SUMMARY: { key: 'CHARGING_SUMMARY', value: { status: 'NOT_PLUGGED', targetSoC: 80 } } } });
  const text = JSON.stringify(out);
  for (const secret of ['WP1ZZZ', 'Family', 'CA1234', '42.6', '23.3', 'ABCDEF', 'Home', '2026-12']) expect(text).not.toContain(secret);
  expect(out.measurements.GPS_LOCATION.status).toEqual({ isEnabled: true, cause: 'NONE' });
  expect(out.measurements.CHARGING_SUMMARY.value).toEqual({ status: 'NOT_PLUGGED', targetSoC: 80 });
  expect(out.vehicle.modelName).toBe('Macan 4 Electric');
});
