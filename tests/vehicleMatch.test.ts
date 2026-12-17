import { expect, it } from 'vitest';
import { matchAccountModel } from '../src/features/car/models';

it.each([
  ['Macan Electric', 'macan-base-rwd-2025'], ['Macan 4 Electric', 'macan-4-2024'], ['Macan 4S Electric', 'macan-4s-2025'],
  ['Macan GTS Electric', 'macan-gts-2025'], ['Macan Turbo Electric', 'macan-turbo-2024'], ['Macan 4', 'macan-4-2024'], ['Macan', 'macan-base-rwd-2025']
])('matches a 2025 %s', (name, id) => expect(matchAccountModel(name, 'BEV', 2025)?.id).toBe(id));
it('uses the model year to choose the version of a Taycan', () => {
  expect(matchAccountModel('Taycan 4S', 'BEV', 2022)?.name).toBe('Taycan 4S PB (2020-2024)');
  expect(matchAccountModel('Taycan 4S', 'BEV', 2025)?.name).toBe('Taycan 4S PB (2025+)');
  expect(matchAccountModel('Taycan Turbo Sport Turismo', 'BEV', 2022)?.name).toBe('Taycan Sport Turismo Turbo (2022-2024)');
});
it('matches only electric cars', () => expect(matchAccountModel('Macan S', 'PETROL', 2022)).toBeNull());
