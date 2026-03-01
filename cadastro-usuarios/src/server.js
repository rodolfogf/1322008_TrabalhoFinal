const express = require('express');
const validateCpf = require('./utils/validateCpf');
const cors = require('cors');
const path = require('path');
const consultarCep = require('./utils/consultarCep');
const validateEmail = require('./utils/validateEmail');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// para servir frontend
app.use(express.static(path.join(__dirname, '../frontend')));

//teste
app.get('/api', (req, res) => {
  res.send('API de Cadastro funcionando normalmente.');
});

app.get('/cep/:cep', async (req, res) => {
  const { cep } = req.params;

  const endereco = await consultarCep(cep);

  if (!endereco) {
    return res.status(400).json({ error: 'CEP inválido ou não encontrado.' });
  }

  return res.json(endereco);
});

app.post('/users', async (req, res) => {
  const { nome, email, cpf, cep, numero } = req.body;

  if (!nome || !email || !cpf || !cep || !numero) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ error: 'Email inválido.' });
  }

  if (!validateCpf(cpf)) {
    return res.status(400).json({ error: 'CPF inválido.' });
  }

  const endereco = await consultarCep(cep);

  if (!endereco) {
    return res.status(400).json({ error: 'CEP inválido ou não encontrado.' });
  }

  return res.status(201).json({
    message: 'Usuário cadastrado com sucesso!',
    data: {
      nome,
      email,
      cpf,
      cep,
      numero,
      endereco
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});