const { validateCEP } = require('./validators');

async function fetchCEPData(cep) {
  if (!validateCEP(cep)) {
    throw new Error('CEP inválido');
  }

  const cleanCEP = cep.replace(/\D/g, '');

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);

    if (!response.ok) {
      throw new Error('Erro ao buscar dados do CEP');
    }

    const data = await response.json();

    if (data.erro) {
      throw new Error('CEP não encontrado');
    }

    return {
      logradouro: data.logradouro || '',
      bairro: data.bairro || '',
      localidade: data.localidade || '',
      uf: data.uf || '',
    };
  } catch (error) {
    throw new Error(error.message || 'Erro ao buscar dados do CEP');
  }
}

module.exports = {
  fetchCEPData,
};
