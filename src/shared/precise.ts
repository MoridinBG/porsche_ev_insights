const toMicro = (value: number) => Math.round(value * 1e6) / 1e6;

/** Calculations without the visible rounding errors of floating point numbers. */
export const precise = {
  sub: (a: number, b: number) => toMicro(a - b),
  mul: (a: number, b: number) => toMicro(a * b),
  div: (a: number, b: number) => (b !== 0 ? toMicro(a / b) : 0),
  round: (value: number, decimals = 2) => Math.round(value * 10 ** decimals) / 10 ** decimals
};
