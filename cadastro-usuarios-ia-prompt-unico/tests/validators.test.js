const {
  validateCPF,
  validateEmail,
  validateCEP,
  validateName,
} = require('../src/utils/validators');

describe('CPF Validation', () => {
  test('should validate a correct CPF', () => {
    expect(validateCPF('123.456.789-09')).toBe(true);
    expect(validateCPF('12345678909')).toBe(true);
  });

  test('should reject CPF with all same digits', () => {
    expect(validateCPF('111.111.111-11')).toBe(false);
    expect(validateCPF('000.000.000-00')).toBe(false);
    expect(validateCPF('999.999.999-99')).toBe(false);
  });

  test('should reject CPF with incorrect length', () => {
    expect(validateCPF('123.456.789')).toBe(false);
    expect(validateCPF('123456789')).toBe(false);
  });

  test('should reject CPF with invalid check digits', () => {
    expect(validateCPF('123.456.789-10')).toBe(false);
    expect(validateCPF('12345678910')).toBe(false);
  });

  test('should reject empty CPF', () => {
    expect(validateCPF('')).toBe(false);
    expect(validateCPF(null)).toBe(false);
    expect(validateCPF(undefined)).toBe(false);
  });

  test('should validate known valid CPF', () => {
    // CPF: 11144477735 (this is a real valid CPF format)
    expect(validateCPF('111.444.777-35')).toBe(true);
  });
});

describe('Email Validation', () => {
  test('should validate correct emails', () => {
    expect(validateEmail('user@example.com')).toBe(true);
    expect(validateEmail('john.doe@company.co.uk')).toBe(true);
    expect(validateEmail('test+tag@domain.org')).toBe(true);
  });

  test('should reject invalid emails', () => {
    expect(validateEmail('invalid.email')).toBe(false);
    expect(validateEmail('@example.com')).toBe(false);
    expect(validateEmail('user@')).toBe(false);
    expect(validateEmail('user @example.com')).toBe(false);
  });

  test('should reject empty email', () => {
    expect(validateEmail('')).toBe(false);
    expect(validateEmail(null)).toBe(false);
    expect(validateEmail(undefined)).toBe(false);
  });
});

describe('CEP Validation', () => {
  test('should validate correct CEP format', () => {
    expect(validateCEP('12345-678')).toBe(true);
    expect(validateCEP('12345678')).toBe(true);
    expect(validateCEP('01310-100')).toBe(true);
  });

  test('should reject CEP with incorrect length', () => {
    expect(validateCEP('12345')).toBe(false);
    expect(validateCEP('123456789')).toBe(false);
  });

  test('should reject CEP with non-numeric characters', () => {
    expect(validateCEP('1234a678')).toBe(false);
    expect(validateCEP('12345-67a')).toBe(false);
  });

  test('should reject empty CEP', () => {
    expect(validateCEP('')).toBe(false);
    expect(validateCEP(null)).toBe(false);
    expect(validateCEP(undefined)).toBe(false);
  });

  test('should handle various CEP formats', () => {
    expect(validateCEP('01310100')).toBe(true);
    expect(validateCEP('01310-100')).toBe(true);
  });
});

describe('Name Validation', () => {
  test('should validate non-empty names', () => {
    expect(validateName('John Doe')).toBe(true);
    expect(validateName('Maria Silva')).toBe(true);
  });

  test('should reject empty names', () => {
    expect(validateName('')).toBe(false);
    expect(validateName('   ')).toBe(false);
  });

  test('should reject null or undefined names', () => {
    expect(validateName(null)).toBe(false);
    expect(validateName(undefined)).toBe(false);
  });
});

describe('Integration - Form Validation', () => {
  test('should validate all fields correctly together', () => {
    const data = {
      name: 'John Doe',
      email: 'john@example.com',
      cpf: '111.444.777-35',
      cep: '01310-100',
    };

    expect(validateName(data.name)).toBe(true);
    expect(validateEmail(data.email)).toBe(true);
    expect(validateCPF(data.cpf)).toBe(true);
    expect(validateCEP(data.cep)).toBe(true);
  });

  test('should identify validation errors in form data', () => {
    const invalidData = {
      name: '',
      email: 'invalid-email',
      cpf: '111.111.111-11',
      cep: '123',
    };

    expect(validateName(invalidData.name)).toBe(false);
    expect(validateEmail(invalidData.email)).toBe(false);
    expect(validateCPF(invalidData.cpf)).toBe(false);
    expect(validateCEP(invalidData.cep)).toBe(false);
  });
});
