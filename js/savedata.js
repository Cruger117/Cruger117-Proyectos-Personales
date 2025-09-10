const form = document.getElementById('loginForm');
const emailInput = document.getElementById('usernameInput');
const passwordInput = document.getElementById('passwordInput');

form .addEventListener('submit', function(event) {
    event.preventDefault(); // Evita el envío del formulario por defecto
    
    // Obtenemos los valores de los campos
    const email = emailInput.value;
    const password = passwordInput.value;

    const users = JSON.parse(localStorage.getItem('users')) || [];

    users.push({ email, password });
    localStorage.setItem('users', JSON.stringify(users));
});