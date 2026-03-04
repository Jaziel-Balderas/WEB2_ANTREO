const form = document.getElementById('registerForm');
const fullname = document.getElementById('fullname');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const passwordError = document.getElementById('passwordError');
const birthdate = document.getElementById('birthdate');
const gender = document.getElementById('gen');
const photo = document.getElementById('photo');
const country = document.getElementById('country');
const nationality = document.getElementById('nationality');
const shippingAddress = document.getElementById('shipping_address');
const registerBtn = document.getElementById('registerBtn');
const successMessage = document.getElementById('successMessage');
const photoPlaceholder = document.getElementById('photoPlaceholder');


photo.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const photoPreview = document.querySelector('.photo-preview');
            photoPreview.innerHTML = `<img src="${e.target.result}" alt="Vista previa">`;
        };
        reader.readAsDataURL(file);
    }
});


function validateField(input, condition, errorId, defaultMessage) {
    const errorElement = document.getElementById(errorId);
    if (!condition) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.textContent = defaultMessage;
        errorElement.classList.add('show');
        return false;
    } else {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.classList.remove('show');
        return true;
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidAge(birthdate) {
    const today = new Date();
    const birth = new Date(birthdate);
    const age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        return age - 1 >= 13;
    }
    return age >= 13;
}

fullname.addEventListener('input', () => validateField(fullname, fullname.value.trim() !== '', 'fullnameError', 'El nombre completo es obligatorio'));
username.addEventListener('input', () => validateField(username, username.value.trim() !== '', 'usernameError', 'El nombre de usuario es obligatorio'));
email.addEventListener('input', () => validateField(email, email.value.trim() !== '' && isValidEmail(email.value), 'emailError', 'Ingresa un email válido'));
gender.addEventListener('change', () => validateField(gender, gender.value.trim() !== '' && gender.value.trim() !== 'Selecciona un género', 'genError', 'Debes seleccionar un género'));
country.addEventListener('input', () => validateField(country, country.value.trim() !== '', 'countryError', 'El país es obligatorio'));
nationality.addEventListener('input', () => validateField(nationality, nationality.value.trim() !== '', 'nationalityError', 'La nacionalidad es obligatoria'));
shippingAddress.addEventListener('input', () => validateField(shippingAddress, shippingAddress.value.trim() !== '', 'addressError', 'La dirección es necesaria para tus pedidos'));

birthdate.addEventListener('change', function () {
    const isValid = birthdate.value !== '' && isValidAge(birthdate.value);
    const errorMsg = birthdate.value === '' ? 'La fecha de nacimiento es obligatoria' : 'Debes ser mayor de 13 años';
    validateField(birthdate, isValid, 'birthdateError', errorMsg);
});


function checkPasswordRequirements(passwordValue) {
    const requirementsRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?=.{8,})/;
    return requirementsRegex.test(passwordValue);
}

password.addEventListener('input', function () {
    const isValid = checkPasswordRequirements(password.value);
    const errorMessage = "Debe tener 8+ caracteres, Mayúscula, Minúscula, Número y Símbolo.";

    validateField(password, isValid, 'passwordError', errorMessage);
});

password.addEventListener('blur', function () {
    const isValid = checkPasswordRequirements(password.value);
    const errorMessage = "Debe tener 8+ caracteres, Mayúscula, Minúscula, Número y Símbolo.";
    validateField(password, isValid, 'passwordError', errorMessage);
});

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const isFullnameValid = validateField(fullname, fullname.value.trim() !== '', 'fullnameError', 'El nombre completo es obligatorio');
    const isUsernameValid = validateField(username, username.value.trim() !== '', 'usernameError', 'El nombre de usuario es obligatorio');
    const isEmailValid = validateField(email, email.value.trim() !== '' && isValidEmail(email.value), 'emailError', 'Ingresa un email válido');
    const isPasswordValid = checkPasswordRequirements(password.value);
    const isGenderValid = validateField(gender, gender.value.trim() !== '' && gender.value.trim() !== 'Selecciona un género', 'genError', 'Debes seleccionar un género');
    const isBirthdateValid = validateField(birthdate, birthdate.value !== '' && isValidAge(birthdate.value), 'birthdateError', birthdate.value === '' ? 'La fecha de nacimiento es obligatoria' : 'Debes ser mayor de 13 años');
    const isCountryValid = validateField(country, country.value.trim() !== '', 'countryError', 'El país es obligatorio'); // NUEVA VALIDACIÓN
    const isNationalityValid = validateField(nationality, nationality.value.trim() !== '', 'nationalityError', 'La nacionalidad es obligatoria'); // NUEVA VALIDACIÓN
    const isAddressValid = validateField(shippingAddress, shippingAddress.value.trim() !== '', 'addressError', 'La dirección es necesaria para tus pedidos');
    if (!isPasswordValid) {
        passwordError.textContent = "Debe tener 8 o más caracteres, Mayúscula, Minúscula, Número y Símbolo.";
        validateField(password, false, 'passwordError', passwordError.textContent);
    }

    const isAllValid = isFullnameValid && isUsernameValid && isEmailValid && isPasswordValid && isBirthdateValid && isGenderValid && isCountryValid && isNationalityValid && isAddressValid;
    if (isAllValid) {
        registerBtn.disabled = true;
        registerBtn.textContent = 'Enviando...';
        successMessage.textContent = 'Datos validados. Enviando al servidor...';
        successMessage.classList.add('show');

        const sendData = (photoBase64 = null) => {
            const data = {
                usu_name: fullname.value,
                usu_nameuser: username.value,
                usu_mail: email.value,
                usu_pass: password.value,
                usu_gen: gender.value,
                usu_birth: birthdate.value,
                usu_country: country.value,
                usu_nationality: nationality.value,
                usu_photo: photoBase64,
                direccion_envio: shippingAddress.value
            };

            fetch('../Controlador/RegisterController.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
                .then(res => res.json())
                .then(data => {
                    registerBtn.disabled = false;
                    registerBtn.textContent = 'Crear Cuenta';

                    if (data.success) {
                        successMessage.textContent = data.message + ' Redirigiendo...';
                        successMessage.classList.add('show');

                        setTimeout(() => {
                            if (data.redirect_url) {
                                window.location.href = data.redirect_url;
                            } else {
                                console.error("Error: La respuesta del servidor no incluyó redirect_url");
                                window.location.href = '../Vista/sign-In.html';
                            }
                        }, 2000);
                    } else {
                        successMessage.classList.remove('show');
                        const msgError = data.message.toLowerCase();
                        if (data.message.toLowerCase().includes('correo')) {
                            validateField(email, false, 'emailError', data.message);
                            email.focus();
                        }
                        else if (data.message.toLowerCase().includes('usuario')) {
                            validateField(username, false, 'usernameError', data.message);
                            username.focus();
                        }
                        else {
                            successMessage.style.background = "rgba(255, 71, 87, 0.2)";
                            successMessage.style.color = "#ff4757";
                            successMessage.textContent = data.message;
                            successMessage.classList.add('show');
                        }
                    }
                })
                .catch((error) => {
                    console.error("Error detallado:", error);
                    registerBtn.disabled = false;
                    registerBtn.textContent = 'Crear Cuenta';
                    successMessage.textContent = 'Error: ' + error.message;
                    successMessage.classList.add('show');
                });
        };

        if (photo.files.length) {
            const reader = new FileReader();
            reader.onload = () => sendData(reader.result);
            reader.readAsDataURL(photo.files[0]);
        } else {
            sendData();
        }

    } else {
        registerBtn.disabled = false;
        registerBtn.textContent = 'Crear Cuenta';
        successMessage.classList.remove('show');

        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.focus();
        }
    }
});