const form = document.getElementById('userForm');
const message = document.getElementById('message');

const cepInput = document.getElementById('cep');
const logradouroInput = document.getElementById('logradouro');
const bairroInput = document.getElementById('bairro');
const municipioInput = document.getElementById('municipio');
const ufInput = document.getElementById('uf');
const numeroInput = document.getElementById('numero');

// Função para bloquear campos
function bloquearCamposEndereco() {
  logradouroInput.value = '';
  bairroInput.value = '';
  municipioInput.value = '';
  ufInput.value = '';
  numeroInput.value = '';

  logradouroInput.disabled = true;
  bairroInput.disabled = true;
  municipioInput.disabled = true;
  ufInput.disabled = true;
  numeroInput.disabled = true;
}

// Função para desbloquear número
function desbloquearNumero() {
  numeroInput.disabled = false;
}

// Consulta CEP ao sair do campo
cepInput.addEventListener('blur', async () => {
  const cep = cepInput.value;

  if (!cep) return;

  try {
    const response = await fetch(`/cep/${cep}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error);
    }

    logradouroInput.value = data.logradouro;
    bairroInput.value = data.bairro;
    municipioInput.value = data.localidade;
    ufInput.value = data.uf;

    logradouroInput.disabled = false;
    bairroInput.disabled = false;
    municipioInput.disabled = false;
    ufInput.disabled = false;

    desbloquearNumero();

    message.textContent = '';
  } catch (error) {
    bloquearCamposEndereco();
    message.textContent = error.message;
    message.style.color = 'red';
  }
});

// Envio do formulário
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value,
    cpf: document.getElementById('cpf').value,
    cep: cepInput.value,
    numero: numeroInput.value
  };

  try {
    const response = await fetch('/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error);
    }

    message.textContent = result.message;
    message.style.color = 'green';
    form.reset();
    bloquearCamposEndereco();

  } catch (error) {
    message.textContent = error.message;
    message.style.color = 'red';
  }
});