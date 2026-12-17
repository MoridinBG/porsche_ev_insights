import { expect, it } from 'vitest';
import { mapModelToVehicleId as match } from '../src/features/connection/porscheConnect';

it('keeps the battery version that the user selected', () => {
  expect(match('Taycan Sport Turismo', 'BEV', 2022, null, 'taycan-st-base-rwd-pb+-2022')).toBe('taycan-st-base-rwd-pb+-2022');
});
it('replaces a selection that does not fit the car', () => {
  expect(match('Macan 4 Electric', 'BEV', 2025, null, 'taycan-4s-pb-2020')).toBe('macan-4-2024');
});
it.each([
  ['Macan Electric', 'macan-base-rwd-2025'], ['Macan 4 Electric', 'macan-4-2024'], ['Macan 4S Electric', 'macan-4s-2025'],
  ['Macan GTS Electric', 'macan-gts-2025'], ['Macan Turbo Electric', 'macan-turbo-2024'], ['Macan 4', 'macan-4-2024'], ['Macan', 'macan-base-rwd-2025']
])('matches a 2025 %s', (name, id) => expect(match(name, 'BEV', 2025)).toBe(id));
