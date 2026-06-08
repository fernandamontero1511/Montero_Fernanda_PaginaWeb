document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    const form = document.getElementById('registrationForm');
    const successAlert = document.getElementById('formSuccess');

    // Referencias a los inputs del formulario
    const phoneInput = document.getElementById('userPhone');
    const nombreInput = document.getElementById('userName');
    const correoInput = document.getElementById('userEmail');
    const passwordInput = document.getElementById('userPassword');
    const termsCheck = document.getElementById('termsCheck');

    // Expresiones Regulares (Regex)
    const regexTelefono = /^[0-9]{8}$/; // Exactamente 8 números
    const regexNombre = /^[A-ZÁÉÍÓÚÑ][a-zA-ZñÑáéíóúÁÉÍÓÚ]*(\s[A-ZÁÉÍÓÚÑ][a-zA-ZñÑáéíóúÁÉÍÓÚ]*)*$/; // Cada palabra inicia con Mayúscula
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

    // Función auxiliar para validar campos individuales
    function validarCampo(input, regex) {
        if (regex.test(input.value.trim())) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            return true;
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            return false;
        }
    }

    // Función especial para validar el checkbox de términos
    function validarCheckbox(input) {
        if (input.checked) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            return true;
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            return false;
        }
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopPropagation();

        // Ejecutar todas las validaciones
        const isPhoneValid = validarCampo(phoneInput, regexTelefono);
        const isNombreValid = validarCampo(nombreInput, regexNombre);
        const isCorreoValid = validarCampo(correoInput, regexCorreo);
        const isPasswordValid = validarCampo(passwordInput, regexPassword);
        const isTermsValid = validarCheckbox(termsCheck);

        // Agregar la clase global de Bootstrap para estilos visuales
        form.classList.add('was-validated');

        // Si todo es válido, procedemos con el éxito
        if (isPhoneValid && isNombreValid && isCorreoValid && isPasswordValid && isTermsValid) {
            
            // Mostrar mensaje de éxito de Eroda
            successAlert.classList.remove('d-none');
            
            // Limpiar el formulario y los estados de validación
            form.reset();
            form.classList.remove('was-validated');
            
            const inputs = [phoneInput, nombreInput, correoInput, passwordInput, termsCheck];
            inputs.forEach(input => {
                input.classList.remove('is-valid', 'is-invalid');
            });

            // Ocultar la alerta automáticamente después de 5 segundos
            setTimeout(() => {
                successAlert.classList.add('d-none');
            }, 5000);
        }
    }, false);
});
//PARA EL CARRUSEL

// 1. Array con las rutas de tus imágenes de ropa/catálogo
    const imagenesCarrusel = [
         'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80',
        'https://thehappening.com/wp-content/uploads/2023/09/kjc-vlk-23-bare-700-lipstick-3ml-010oz-lip-liner-11g-0039oz-pack-hrtif-2023-09-22t063312262.jpg',   // Siguiente opción de ropa colgada
        'https://franzzu.com/wp-content/uploads/2023/05/Mujer-1.1.1.jpg'    // Otra toma estética
    ];

    let indiceActual = 0;
    const heroSection = document.querySelector('.hero-section');

    // 2. Función para cambiar el fondo
    function cambiarFondo() {
        // Cambia la propiedad background-image del CSS
        heroSection.style.backgroundImage = `url('${imagenesCarrusel[indiceActual]}')`;
        
        // Avanza al siguiente índice, y vuelve a 0 si llega al final
        indiceActual = (indiceActual + 1) % imagenesCarrusel.length;
    }

    // 3. Iniciar el carrusel de inmediato con la primera imagen
    cambiarFondo();

    // 4. Configurar el intervalo para que cambie cada 4000 milisegundos (4 segundos)
    setInterval(cambiarFondo, 4000);