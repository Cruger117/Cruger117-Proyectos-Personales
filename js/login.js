const formulario = document.getElementById('loginForm');
const campoUsuario = document.getElementById('usernameInput');
const campoPassword = document.getElementById('passwordInput');
const botonSubmit = document.getElementById('btn');

// Agregamos el event listener al formulario
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evita el envío del formulario por defecto

    // Obtenemos los valores de los campos
    const usuario = campoUsuario.value.trim();
    const password = campoPassword.value.trim();

    // Validamos que los campos no estén vacíos
    if (usuario === '' || password === '') {
        alert('Por favor, completa todos los campos');
        return;
    }

    // Validar longitud mínima y mayúscula en password
    if (password.length < 5 || !/[A-Z]/.test(password)) {
        alert('La contraseña debe tener al menos 5 caracteres y contener al menos una letra mayúscula.');
                window.location.href = "index.html";
        return;
    }

    // Validar email antes de continuar
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(usuario)) {
        alert('Por favor, ingresa un correo electrónico válido.');
        window.location.href = 'index.html';
        return;
    }

    // Validación de credenciales (ahora permite cualquier usuario/contraseña válidos)
    alert('Inicio de sesión exitoso');
    window.location.href = "html/dashboard.html";
    return;

});

// Funcionalidad adicional: permitir login con Enter
document.addEventListener('DOMContentLoaded', function() {
    campoUsuario.focus(); // Enfoca automáticamente el campo de usuario al cargar
});