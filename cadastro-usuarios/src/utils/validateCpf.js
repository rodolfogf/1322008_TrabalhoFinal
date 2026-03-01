function validateCpf(cpf) {
  if (!cpf) return false;

  cpf = cpf.replace(/\D/g, '');

  if (cpf.length !== 11) return false;

  if (/^(\d)\1+$/.test(cpf)) return false;

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf[i]) * (10 - i);
  }

  let primeiroDigito = (soma * 10) % 11;
  if (primeiroDigito === 10) primeiroDigito = 0;

  if (primeiroDigito !== parseInt(cpf[9])) return false;

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf[i]) * (11 - i);
  }

  let segundoDigito = (soma * 10) % 11;
  if (segundoDigito === 10) segundoDigito = 0;

  if (segundoDigito !== parseInt(cpf[10])) return false;

  return true;
}

module.exports = validateCpf;