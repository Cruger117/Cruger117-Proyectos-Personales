const users = [JSON.parse(localStorage.getItem('users'))].flat().filter(Boolean);

const tablebody = document.querySelector('#user_table');

// Eliminar las // para limpiar los datos de la tabla.
// localStorage.removeItem();

users.forEach(user => {
    const row = document.createElement('tr');

    const userCell = document.createElement('td');
    userCell.textContent = user.email;
    const passwordCell = document.createElement('td');
    passwordCell.textContent = user.password;

    row.appendChild(userCell);
    row.appendChild(passwordCell);

    tablebody.appendChild(row);
});