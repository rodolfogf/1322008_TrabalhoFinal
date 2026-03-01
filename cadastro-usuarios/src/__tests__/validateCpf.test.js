const validateCpf = require('../utils/validateCpf');

describe('Validação de CPF', () => {

  test('Deve retornar true para CPF válido', () => {
    expect(validateCpf('52998224725')).toBe(true);
  });

  test('Deve retornar false para CPF inválido (dígitos errados)', () => {
    expect(validateCpf('52998224724')).toBe(false);
  });

  test('Deve retornar false para CPF com todos os dígitos iguais', () => {
    expect(validateCpf('11111111111')).toBe(false);
  });

  test('Deve retornar false para CPF com menos de 11 dígitos', () => {
    expect(validateCpf('123')).toBe(false);
  });

  test('Deve validar CPF formatado com pontos e traço', () => {
    expect(validateCpf('529.982.247-25')).toBe(true);
  });

  test('Deve retornar false para string vazia', () => {
    expect(validateCpf('')).toBe(false);
  });

  test('Deve retornar false para valor nulo', () => {
    expect(validateCpf(null)).toBe(false);
  });

});