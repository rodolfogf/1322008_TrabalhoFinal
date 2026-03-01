// cpf.js - basic Brazilian CPF validation

function cleanCPF(value) {
  return value.replace(/\D/g, '');
}

function isValidCPF(cpf) {
  if (!cpf) return false;
  const cleaned = cleanCPF(cpf);

  // must be 11 digits
  if (!/^[0-9]{11}$/.test(cleaned)) return false;

  // reject same digit sequences
  if (/^(\d)\1{10}$/.test(cleaned)) return false;

  const digits = cleaned.split('').map(d => parseInt(d, 10));

  // validator function for verifying digits
  const calcVerifier = (slice) => {
    let sum = 0;
    for (let i = 0; i < slice.length; i++) {
      sum += slice[i] * (slice.length + 1 - i);
    }
    const mod = sum % 11;
    return mod < 2 ? 0 : 11 - mod;
  };

  const v1 = calcVerifier(digits.slice(0, 9));
  const v2 = calcVerifier(digits.slice(0, 10));

  return v1 === digits[9] && v2 === digits[10];
}

module.exports = { cleanCPF, isValidCPF };
