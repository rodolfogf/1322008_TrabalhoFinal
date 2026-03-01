async function consultarCep(cep) {
  if (!cep) return null;

  // Remove caracteres não numéricos
  cep = cep.replace(/\D/g, '');

  // CEP deve ter 8 dígitos
  if (cep.length !== 8) return null;

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    // ViaCEP retorna { erro: true } se não encontrar
    if (data.erro) {
      return null;
    }

    return {
      logradouro: data.logradouro,
      bairro: data.bairro,
      localidade: data.localidade,
      uf: data.uf
    };

  } catch (error) {
    console.error('Erro ao consultar CEP:', error);
    return null;
  }
}

module.exports = consultarCep;