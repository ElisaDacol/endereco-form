const form = document.getElementById('form-endereco');
const cepInput = document.getElementById('cep');
const logradouroInput = document.getElementById('logradouro');
const numeroInput = document.getElementById('numero');
const ufInput = document.getElementById('uf');


cepInput.addEventListener('input', (e) => {
let digits = e.target.value.replace(/\D/g, '');
digits = digits.slice(0, 8);
const formatted = digits.replace(/(\d{5})(\d{1,3})?/, (m, g1, g2) => g2 ? `${g1}-${g2}` : g1);
e.target.value = formatted;
});


ufInput.addEventListener('input', (e) => {
let onlyLetters = e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase();
onlyLetters = onlyLetters.slice(0,2);
e.target.value = onlyLetters;
});


form.addEventListener('submit', (e) => {
e.preventDefault();


if (!/^\d{5}-\d{3}$/.test(cepInput.value)) {
    alert('CEP inválido. Use o formato 00000-000.');
return;
}


if (logradouroInput.value.trim().length < 5) {
    alert('Logradouro deve ter no mínimo 5 caracteres.');
return;
}


if (!/^\d+$/.test(numeroInput.value)) {
    alert('Número deve conter apenas dígitos.');
return;
}


if (!/^[A-Z]{2}$/.test(ufInput.value)) {
    alert('UF deve conter exatamente 2 letras maiúsculas.');
return;
}


alert('Endereço cadastrado com sucesso');
});
   