import { expect, it } from 'vitest';
import { guessModel, matchAccountModel } from '../src/features/car/models';

it.each([
  ['Macan 4 Electric', 'macan-4-2024'], ['Macan 4S Electric', 'macan-4s-2025'],
  ['Macan GTS Electric', 'macan-gts-2025'], ['Macan Turbo Electric', 'macan-turbo-2024'], ['Macan 4', 'macan-4-2024']
])('matches a 2025 %s', (name, id) => expect(matchAccountModel(name, 'BEV', 2025)?.id).toBe(id));
it('uses the model year to choose the version of a Taycan', () => {
  expect(matchAccountModel('Taycan 4S', 'BEV', 2025)).toBeNull();
  expect(matchAccountModel('Taycan Turbo Sport Turismo', 'BEV', 2022)?.name).toBe('Taycan Sport Turismo Turbo (2022-2024)');
});
it.each(['Macan Electric', 'Macan'])('gives no model for a 2025 %s, which fits several', name => expect(matchAccountModel(name, 'BEV', 2025)).toBeNull());
it('matches only electric cars', () => expect(matchAccountModel('Macan S', 'PETROL', 2022)).toBeNull());
it('gives no model for a 2022 Taycan 4S, which came with two batteries', () => expect(matchAccountModel('Taycan 4S', 'BEV', 2022)).toBeNull());
it('gives the one model of a 2024 Macan 4 Electric', () => expect(matchAccountModel('Macan 4 Electric', 'BEV', 2024)?.id).toBe('macan-4-2024'));

it.each([
  ['a file name without a model line', 'Since start-2026-12-01_08-00.csv'],
  ['a Taycan 4S without its battery', 'Taycan 4S-Since start-2026-12-01_08-00.csv']
])('guesses no model from %s', (_, name) => expect(guessModel(name)).toBeNull());
it('guesses the model that a file name identifies', () => {
  expect(guessModel('Macan 4 Electric-Since start-2026-12-01_08-00.csv')?.id).toBe('macan-4-2024');
});
it('does not read a Taycan 4S Electric as a Cross Turismo', () => {
  expect(guessModel('Taycan 4S PB+ Electric 2025')?.id).toBe('taycan-4s-pb+-2025');
});
