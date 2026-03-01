const express = require('express');
const router = express.Router();
const { isValidCPF } = require('../utils/cpf');
const { isValidCEP, fetchAddress } = require('../utils/cep');

// simple email format check (no external libs)
function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  // basic pattern: non-whitespace chars, @, non-whitespace chars, ., non-whitespace chars
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// GET /api
router.get('/', (req, res) => {
  res.json({ message: 'Hello from /api route!' });
});

// GET /api/cep/:cep - lookup address by CEP
router.get('/cep/:cep', async (req, res) => {
  const { cep } = req.params;

  if (!isValidCEP(cep)) {
    return res.status(400).json({ error: 'invalid cep format' });
  }

  try {
    const address = await fetchAddress(cep);
    res.json(address);
  } catch (err) {
    res.status(400).json({ error: err.message || 'invalid cep' });
  }
});

// POST /api/users
router.post('/users', async (req, res) => {
  const { name, email, cpf, cep } = req.body;

  // validate required fields
  if (!name || !email || !cpf || !cep) {
    return res.status(400).json({ error: 'name, email, cpf and cep are all required' });
  }

  // validate CPF format
  if (!isValidCPF(cpf)) {
    return res.status(400).json({ error: 'invalid cpf' });
  }

  // validate email format
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'invalid email' });
  }

  // validate CEP and fetch address
  if (!isValidCEP(cep)) {
    return res.status(400).json({ error: 'invalid cep format' });
  }

  let address;
  try {
    address = await fetchAddress(cep);
  } catch (err) {
    return res.status(400).json({ error: err.message || 'invalid cep' });
  }

  // return created resource with address
  res.status(201).json({ name, email, cpf, cep, address });
});

module.exports = router;