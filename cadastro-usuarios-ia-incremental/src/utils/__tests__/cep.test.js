const { isValidCEP, fetchAddress } = require('../cep');

// jest provides a global fetch when using jest-environment-jsdom or node 18+.
// we'll mock it manually to avoid network dependency.

describe('CEP utilities', () => {
  describe('isValidCEP', () => {
    test('accepts 8-digit numeric strings', () => {
      expect(isValidCEP('01001000')).toBe(true);
      expect(isValidCEP('12345678')).toBe(true);
      expect(isValidCEP('12345-678')).toBe(true); // non-digit filtered
    });

    test('rejects invalid formats', () => {
      expect(isValidCEP('123')).toBe(false);
      expect(isValidCEP('abcdefgh')).toBe(false);
      expect(isValidCEP('1234567a')).toBe(false);
      expect(isValidCEP('')).toBe(false);
      expect(isValidCEP(null)).toBe(false);
    });
  });

  describe('fetchAddress', () => {
    beforeEach(() => {
      global.fetch = jest.fn();
    });

    afterEach(() => {
      jest.resetAllMocks();
    });

    test('throws on invalid CEP format', async () => {
      await expect(fetchAddress('123')).rejects.toThrow('invalid cep');
      await expect(fetchAddress('abcd1234')).rejects.toThrow('invalid cep');
    });

    test('throws when fetch fails', async () => {
      global.fetch.mockResolvedValue({ ok: false });
      await expect(fetchAddress('01001000')).rejects.toThrow('failed to fetch cep');
    });

    test('throws when cep not found', async () => {
      global.fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ erro: true }),
      });
      await expect(fetchAddress('00000000')).rejects.toThrow('cep not found');
    });

    test('returns expected fields on success', async () => {
      const sample = {
        logradouro: 'Praça da Sé',
        bairro: 'Sé',
        localidade: 'São Paulo',
        uf: 'SP',
      };
      global.fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ ...sample, cep: '01001-000' }),
      });

      const result = await fetchAddress('01001000');
      expect(result).toEqual(sample);
    });
  });
});