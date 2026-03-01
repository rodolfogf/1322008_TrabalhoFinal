// cep.js - fetch address information from ViaCEP API

// basic validation: must be 8 numeric digits
function isValidCEP(cep) {
  if (typeof cep !== 'string') return false;
  const cleaned = cep.replace(/\D/g, '');
  return /^[0-9]{8}$/.test(cleaned);
}

async function fetchAddress(cep) {
  const cleaned = cep.replace(/\D/g, '');
  if (!/^[0-9]{8}$/.test(cleaned)) {
    throw new Error('invalid cep');
  }

  const url = `https://viacep.com.br/ws/${cleaned}/json/`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('failed to fetch cep');
  }

  const data = await res.json();
  if (data.erro) {
    throw new Error('cep not found');
  }

  // return only required fields
  const { logradouro, bairro, localidade, uf } = data;
  return { logradouro, bairro, localidade, uf };
}

module.exports = { isValidCEP, fetchAddress };
