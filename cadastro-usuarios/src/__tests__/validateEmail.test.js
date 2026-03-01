const validateEmail = require('../utils/validateEmail');

describe('Validação de Email', () => {

  test('Deve aceitar email válido', () => {
    expect(validateEmail('rodolfo@email.com')).toBe(true);
  });

  test('Deve rejeitar email sem @', () => {
    expect(validateEmail('rodolfoemail.com')).toBe(false);
  });

  test('Deve rejeitar email sem domínio', () => {
    expect(validateEmail('rodolfo@')).toBe(false);
  });

  test('Deve rejeitar string vazia', () => {
    expect(validateEmail('')).toBe(false);
  });

  test('Deve rejeitar null', () => {
    expect(validateEmail(null)).toBe(false);
  });

});