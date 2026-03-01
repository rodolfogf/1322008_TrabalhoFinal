# Cadastro de Usuários - Sistema de Registro com Validação de CEP

Uma aplicação Node.js com Express que implementa um sistema completo de registro de usuários com validação de CPF e busca de endereço via CEP.

## Características

- ✅ Backend com Express.js
- ✅ Validação de CPF (algoritmo oficial)
- ✅ Validação de Email
- ✅ Validação de CEP
- ✅ Busca de endereço via API ViaCEP
- ✅ Frontend com HTML, CSS e JavaScript vanilla
- ✅ Testes unitários com Jest
- ✅ Sem dependências externas para validação

## Estrutura do Projeto

```
.
├── src/
│   ├── index.js              # Servidor Express
│   ├── routes/
│   │   └── users.js          # Rotas da API
│   ├── utils/
│   │   ├── validators.js     # Funções de validação
│   │   └── cepService.js     # Serviço de busca de CEP
│   └── public/
│       ├── index.html        # Página HTML
│       ├── style.css         # Estilos CSS
│       └── script.js         # Lógica do frontend
├── tests/
│   ├── validators.test.js    # Testes de validação
│   └── cepService.test.js    # Testes do serviço de CEP
├── package.json
└── jest.config.js
```

## Instalação

1. Clone ou baixe o projeto
2. Instale as dependências:

```bash
npm install
```

## Como Usar

### Iniciar o Servidor

**Modo de produção:**
```bash
npm start
```

**Modo de desenvolvimento (com reload automático):**
```bash
npm run dev
```

O servidor rodará em `http://localhost:3000`

### Rodar Testes

```bash
npm test
```

Isso executará todos os testes unitários para validação de CPF, Email, CEP e testes do serviço de CEP.

## API Endpoints

### POST /api/users

Registra um novo usuário com validação completa.

**Request:**
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "cpf": "111.444.777-35",
  "cep": "01310-100",
  "numero": "123"
}
```

**Response (201):**
```json
{
  "message": "Usuário registrado com sucesso",
  "user": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@example.com",
    "cpf": "11144477735",
    "cep": "01310100",
    "numero": "123",
    "logradouro": "Avenida Paulista",
    "bairro": "Bela Vista",
    "localidade": "São Paulo",
    "uf": "SP",
    "createdAt": "2026-03-01T12:00:00.000Z"
  }
}
```

**Response (400):**
```json
{
  "error": "CPF inválido"
}
```

### GET /api/cep/:cep

Busca dados de endereço para um CEP válido.

**Request:**
```
GET /api/cep/01310-100
```

**Response (200):**
```json
{
  "logradouro": "Avenida Paulista",
  "bairro": "Bela Vista",
  "localidade": "São Paulo",
  "uf": "SP"
}
```

## Validações Implementadas

### CPF
- Remove caracteres não numéricos
- Rejeita CPFs com todos os dígitos iguais
- Valida primeiro dígito verificador
- Valida segundo dígito verificador

### Email
- Validação de formato básico (regex simples)
- Sem bibliotecas externas

### CEP
- Verifica se contém exatamente 8 dígitos
- Remove caracteres não numéricos
- Consulta API ViaCEP para endereço completo

## Frontend

### Formulário
- Campo de Nome (obrigatório)
- Campo de Email (obrigatório)
- Campo de CPF (obrigatório, com formatação automática)
- Campo de CEP (obrigatório, com busca automática ao sair do campo)
- Campos de Endereço (preenchidos automaticamente, somente leitura)
- Campo de Número (habilitado apenas após CEP válido)

### Comportamento
- Busca de endereço ao sair do campo CEP
- Mensagens de erro clara em cada campo
- Feedback visual de sucesso/erro
- Auto-formatação de CPF e CEP

## Tecnologias

- **Backend:** Node.js, Express
- **Frontend:** HTML5, CSS3, JavaScript vanilla
- **Testes:** Jest
- **API Externa:** ViaCEP

## Observações

- O aplicativo armazena usuários em memória (não persiste em banco de dados)
- Não requer configuração de banco de dados
- Compatível com navegadores modernos
- Responsivo em dispositivos móveis

## Testes Inclusos

Os testes validam:
- Validação de CPF (números válidos, inválidos, todos iguais)
- Validação de Email (formatos válidos e inválidos)
- Validação de CEP (comprimento, formato, caracteres)
- Validação de Nome (campos vazios e nulos)
- Busca de CEP com fetch mockado
- Tratamento de erros na API

## Licença

ISC
