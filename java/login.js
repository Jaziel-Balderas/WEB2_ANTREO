const form = document.getElementById('loginForm');
const serverMessage = document.getElementById('serverMessage');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const loginBtn = document.getElementById('loginBtn');
    loginBtn.disabled = true;
    loginBtn.textContent = 'Verificando...';
    serverMessage.classList.remove('show');

    // EXTRAEMOS LOS DATOS Y LOS CONVERTIMOS A JSON
    const loginData = {
        user_input: document.getElementById('user_input').value,
        password: document.getElementById('password').value
    };

    fetch('../Controlador/LoginController.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(loginData)
    })
        .then(async res => {
            const text = await res.text();
            try {
                return JSON.parse(text);
            } catch (err) {
                console.error("Respuesta no JSON:", text);
                throw new Error("Error en el servidor");
            }
        })
        .then(data => {
            loginBtn.disabled = false;
            loginBtn.textContent = 'Iniciar Sesión';

            if (data.success) {
                serverMessage.style.color = '#2ed573';
                serverMessage.textContent = data.message;
                serverMessage.classList.add('show');

                setTimeout(() => {
                    window.location.href = data.redirect_url;
                }, 1500);
            } else {
                serverMessage.style.color = '#ff4757';
                serverMessage.textContent = data.message;
                serverMessage.classList.add('show');
            }
        })
        .catch(err => {
            loginBtn.disabled = false;
            loginBtn.textContent = 'Iniciar Sesión';
            console.error('Error:', err);
            serverMessage.textContent = "Error de conexión con el servidor.";
            serverMessage.classList.add('show');
        });
});