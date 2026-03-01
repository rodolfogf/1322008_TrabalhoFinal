const express = require('express');
const router = express.Router();
const {
  validateName,
  validateEmail,
  validateCPF,
  validateCEP,
} = require('../utils/validators');
const { fetchCEPData } = require('../utils/cepService');

// Store users in memory (for this exercise)
const users = [];

// POST /api/users - Register a new user
router.post('/users', async (req, res) => {
  try {
    const { name, email, cpf, cep, numero } = req.body;

    // Validate required fields
    if (!name || !email || !cpf || !cep) {
      return res.status(400).json({
        error: 'Todos os campos são obrigatórios',
        missingFields: {
          name: !name,
          email: !email,
          cpf: !cpf,
          cep: !cep,
        },
      });
    }

    // Validate name
    if (!validateName(name)) {
      return res.status(400).json({
        error: 'Nome inválido',
      });
    }

    // Validate email
    if (!validateEmail(email)) {
      return res.status(400).json({
        error: 'Email inválido',
      });
    }

    // Validate CPF
    if (!validateCPF(cpf)) {
      return res.status(400).json({
        error: 'CPF inválido',
      });
    }

    // Validate CEP
    if (!validateCEP(cep)) {
      return res.status(400).json({
        error: 'CEP inválido',
      });
    }

    // Fetch address from CEP
    let addressData;
    try {
      addressData = await fetchCEPData(cep);
    } catch (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    // Create user object
    const user = {
      id: users.length + 1,
      name,
      email,
      cpf: cpf.replace(/\D/g, ''),
      cep: cep.replace(/\D/g, ''),
      numero: numero || '',
      ...addressData,
      createdAt: new Date().toISOString(),
    };

    // Store user
    users.push(user);

    return res.status(201).json({
      message: 'Usuário registrado com sucesso',
      user,
    });
  } catch (error) {
    return res.status(500).json({
      error: 'Erro ao registrar usuário',
    });
  }
});

// GET /api/cep/:cep - Fetch address data for a CEP
router.get('/cep/:cep', async (req, res) => {
  try {
    const { cep } = req.params;

    // Validate CEP format
    if (!validateCEP(cep)) {
      return res.status(400).json({
        error: 'CEP inválido',
      });
    }

    // Fetch address data
    let addressData;
    try {
      addressData = await fetchCEPData(cep);
    } catch (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.status(200).json(addressData);
  } catch (error) {
    return res.status(500).json({
      error: 'Erro ao buscar dados do CEP',
    });
  }
});

module.exports = router;
