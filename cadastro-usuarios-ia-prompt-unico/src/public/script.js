// Element references
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const cpfInput = document.getElementById('cpf');
const cepInput = document.getElementById('cep');
const numeroInput = document.getElementById('numero');
const logradouroInput = document.getElementById('logradouro');
const bairroInput = document.getElementById('bairro');
const localidadeInput = document.getElementById('localidade');
const ufInput = document.getElementById('uf');
const messageContainer = document.getElementById('messageContainer');

// Message display function
function showMessage(message, type = 'success') {
  messageContainer.innerHTML = '';
  const messageEl = document.createElement('div');
  messageEl.className = `message ${type}`;
  messageEl.textContent = message;
  messageContainer.appendChild(messageEl);

  if (type === 'success') {
    setTimeout(() => {
      messageContainer.innerHTML = '';
    }, 5000);
  }
}

// Clear message
function clearMessage() {
  messageContainer.innerHTML = '';
}

// Show field error
function showFieldError(fieldId, message) {
  const errorEl = document.getElementById(`${fieldId}Error`);
  const input = document.getElementById(fieldId);
  if (message) {
    errorEl.textContent = message;
    errorEl.classList.add('show');
    input.classList.add('invalid');
  } else {
    errorEl.textContent = '';
    errorEl.classList.remove('show');
    input.classList.remove('invalid');
  }
}

// Clear all field errors
function clearFieldErrors() {
  const errorElements = document.querySelectorAll('.error-message');
  errorElements.forEach((el) => {
    el.textContent = '';
    el.classList.remove('show');
  });
  const inputs = document.querySelectorAll('input');
  inputs.forEach((input) => {
    input.classList.remove('invalid');
  });
}

// CEP blur handler
cepInput.addEventListener('blur', async (e) => {
  const cep = e.target.value.trim();

  if (!cep) {
    clearFieldErrors();
    return;
  }

  // Validate CEP format
  const cleanCEP = cep.replace(/\D/g, '');
  if (cleanCEP.length !== 8) {
    showFieldError('cep', 'CEP deve conter 8 dígitos');
    return;
  }

  try {
    // Fetch CEP data
    const response = await fetch(`/api/cep/${cep}`);

    if (!response.ok) {
      const errorData = await response.json();
      showFieldError('cep', errorData.error || 'CEP não encontrado');
      logradouroInput.value = '';
      bairroInput.value = '';
      localidadeInput.value = '';
      ufInput.value = '';
      numeroInput.disabled = true;
      numeroInput.value = '';
      return;
    }

    const data = await response.json();

    // Populate address fields
    logradouroInput.value = data.logradouro || '';
    bairroInput.value = data.bairro || '';
    localidadeInput.value = data.localidade || '';
    ufInput.value = data.uf || '';

    // Enable numero field on success
    numeroInput.disabled = false;
    numeroInput.focus();

    // Clear CEP error
    showFieldError('cep', '');
    clearMessage();
  } catch (error) {
    showFieldError('cep', 'Erro ao buscar dados do CEP');
  }
});

// Form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFieldErrors();
  clearMessage();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const cpf = cpfInput.value.trim();
  const cep = cepInput.value.trim();
  const numero = numeroInput.value.trim();

  // Validate required fields
  let hasError = false;

  if (!name) {
    showFieldError('name', 'Nome é obrigatório');
    hasError = true;
  }

  if (!email) {
    showFieldError('email', 'Email é obrigatório');
    hasError = true;
  }

  if (!cpf) {
    showFieldError('cpf', 'CPF é obrigatório');
    hasError = true;
  }

  if (!cep) {
    showFieldError('cep', 'CEP é obrigatório');
    hasError = true;
  }

  if (!numero) {
    showFieldError('numero', 'Número é obrigatório');
    hasError = true;
  }

  if (hasError) {
    showMessage('Por favor, preencha todos os campos obrigatórios', 'error');
    return;
  }

  try {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        cpf,
        cep,
        numero,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      // Show specific field errors
      const errorMessage = data.error || 'Erro ao registrar usuário';

      if (errorMessage.includes('Nome')) {
        showFieldError('name', errorMessage);
      } else if (errorMessage.includes('Email')) {
        showFieldError('email', errorMessage);
      } else if (errorMessage.includes('CPF')) {
        showFieldError('cpf', errorMessage);
      } else if (errorMessage.includes('CEP')) {
        showFieldError('cep', errorMessage);
      } else {
        showMessage(errorMessage, 'error');
      }
      return;
    }

    // Success
    showMessage(
      `${data.message} - Bem-vindo, ${data.user.name}!`,
      'success'
    );
    form.reset();
    numeroInput.disabled = true;
    logradouroInput.value = '';
    bairroInput.value = '';
    localidadeInput.value = '';
    ufInput.value = '';
  } catch (error) {
    showMessage('Erro ao conectar ao servidor', 'error');
  }
});

// Optional: Auto-format inputs
cpfInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 11) value = value.slice(0, 11);
  if (value.length > 8) {
    value = value.slice(0, 3) + '.' + value.slice(3, 6) + '.' + value.slice(6, 9) + '-' + value.slice(9);
  } else if (value.length > 6) {
    value = value.slice(0, 3) + '.' + value.slice(3, 6) + '.' + value.slice(6);
  } else if (value.length > 3) {
    value = value.slice(0, 3) + '.' + value.slice(3);
  }
  e.target.value = value;
});

cepInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 8) value = value.slice(0, 8);
  if (value.length > 5) {
    value = value.slice(0, 5) + '-' + value.slice(5);
  }
  e.target.value = value;
});
