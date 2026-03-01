const { fetchCEPData } = require('../src/utils/cepService');

// Mock fetch globally
global.fetch = jest.fn();

describe('CEP Service', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test('should fetch CEP data successfully', async () => {
    const mockData = {
      logradouro: 'Avenida Paulista',
      bairro: 'Bela Vista',
      localidade: 'São Paulo',
      uf: 'SP',
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const result = await fetchCEPData('01310-100');

    expect(result).toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith(
      'https://viacep.com.br/ws/01310100/json/'
    );
  });

  test('should reject invalid CEP format', async () => {
    await expect(fetchCEPData('123')).rejects.toThrow('CEP inválido');
    expect(fetch).not.toHaveBeenCalled();
  });

  test('should handle API error for non-existent CEP', async () => {
    const mockData = { erro: true };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    await expect(fetchCEPData('99999-999')).rejects.toThrow(
      'CEP não encontrado'
    );
  });

  test('should handle network errors', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'));

    await expect(fetchCEPData('01310-100')).rejects.toThrow();
  });

  test('should handle HTTP error responses', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(fetchCEPData('01310-100')).rejects.toThrow(
      'Erro ao buscar dados do CEP'
    );
  });

  test('should clean CEP format before request', async () => {
    const mockData = {
      logradouro: 'Test Street',
      bairro: 'Test Neighborhood',
      localidade: 'Test City',
      uf: 'TS',
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    await fetchCEPData('01310-100');

    expect(fetch).toHaveBeenCalledWith(
      'https://viacep.com.br/ws/01310100/json/'
    );
  });

  test('should handle missing address fields gracefully', async () => {
    const mockData = {
      logradouro: 'Test Street',
      bairro: '',
      localidade: 'Test City',
      uf: 'TC',
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const result = await fetchCEPData('01310-100');

    expect(result.bairro).toBe('');
  });
});
