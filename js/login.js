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

    // Validación de credenciales (aquí puedes cambiar las credenciales)
    if (usuario === 'admin' && password === 'password') {
        alert('Inicio de sesión exitoso');
        // Corregimos la ruta al dashboard
        window.location.href = "html/dashboard.html";

    } else {
        alert('Credenciales incorrectas. Intenta de nuevo.');
        // Limpiamos los campos después de un error
        campoPassword.value = '';
        campoPassword.focus();
    }
});

// Funcionalidad adicional: permitir login con Enter
document.addEventListener('DOMContentLoaded', function() {
    campoUsuario.focus(); // Enfoca automáticamente el campo de usuario al cargar
});