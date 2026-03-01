const form = document.getElementById('user-form');
const cepInput = form.cep;
const cepError = document.getElementById('cep-error');
const numeroInput = form.numero;

// Handle CEP change - fetch address data
cepInput.addEventListener('blur', async () => {
  const cep = cepInput.value.trim();
  
  if (!cep) {
    // Clear fields if CEP is empty
    form.logradouro.value = '';
    form.bairro.value = '';
    form.localidade.value = '';
    form.uf.value = '';
    numeroInput.disabled = true;
    numeroInput.value = '';
    cepError.style.display = 'none';
    return;
  }

  try {
    const res = await fetch(`/api/cep/${cep}`);
    if (!res.ok) {
      throw new Error('CEP not found');
    }
    
    const data = await res.json();
    form.logradouro.value = data.logradouro || '';
    form.bairro.value = data.bairro || '';
    form.localidade.value = data.localidade || '';
    form.uf.value = data.uf || '';
    numeroInput.disabled = false;
    cepError.style.display = 'none';
  } catch (err) {
    form.logradouro.value = '';
    form.bairro.value = '';
    form.localidade.value = '';
    form.uf.value = '';
    numeroInput.disabled = true;
    numeroInput.value = '';
    cepError.textContent = 'Invalid CEP or address not found';
    cepError.style.display = 'block';
  }
});

// Handle form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    name: form.name.value,
    email: form.email.value,
    cpf: form.cpf.value,
    cep: form.cep.value,
  };

  const resultContainer = document.getElementById('result-container');
  const resultMessage = document.getElementById('result-message');
  const resultDetails = document.getElementById('result-details');

  try {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const responseData = await res.json();

    if (!res.ok) {
      // Error response
      resultMessage.className = 'error-message';
      resultMessage.textContent = `❌ ${responseData.error || 'An error occurred'}`;
      resultDetails.innerHTML = '';
      resultContainer.style.display = 'block';
      return;
    }

    // Success response
    resultMessage.className = 'success-message';
    resultMessage.textContent = '✅ User created successfully!';

    // Format address details
    let addressHTML = '<strong>Address Information:</strong><ul>';
    if (responseData.address) {
      addressHTML += `<li><strong>Street:</strong> ${responseData.address.logradouro}</li>`;
      addressHTML += `<li><strong>Neighborhood:</strong> ${responseData.address.bairro}</li>`;
      addressHTML += `<li><strong>City:</strong> ${responseData.address.localidade}</li>`;
      addressHTML += `<li><strong>State:</strong> ${responseData.address.uf}</li>`;
    }
    addressHTML += '</ul>';

    resultDetails.innerHTML = `
      <div class="success-details">
        <p><strong>Name:</strong> ${responseData.name}</p>
        <p><strong>Email:</strong> ${responseData.email}</p>
        <p><strong>CEP:</strong> ${responseData.cep}</p>
        ${addressHTML}
      </div>
    `;
    resultContainer.style.display = 'block';
  } catch (err) {
    resultMessage.className = 'error-message';
    resultMessage.textContent = '❌ Failed to create user. Please try again.';
    resultDetails.innerHTML = '';
    resultContainer.style.display = 'block';
  }
});
