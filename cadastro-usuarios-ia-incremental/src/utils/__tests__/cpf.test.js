const { isValidCPF } = require('../cpf');

describe('CPF validation', () => {
  test('valid CPFs should return true', () => {
    // examples from known valid numbers
    expect(isValidCPF('52998224725')).toBe(true);
    expect(isValidCPF('12345678909')).toBe(true); // common test value
    // with formatting
    expect(isValidCPF('529.982.247-25')).toBe(true);
  });

  test('invalid CPFs should return false', () => {
    // wrong length
    expect(isValidCPF('123')).toBe(false);
    expect(isValidCPF('')).toBe(false);
    expect(isValidCPF(null)).toBe(false);

    // same digit sequences
    expect(isValidCPF('11111111111')).toBe(false);
    expect(isValidCPF('00000000000')).toBe(false);

    // incorrect check digits
    expect(isValidCPF('52998224726')).toBe(false);
    expect(isValidCPF('12345678900')).toBe(false);
  });
});