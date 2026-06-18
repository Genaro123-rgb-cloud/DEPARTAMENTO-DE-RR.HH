
document.addEventListener('DOMContentLoaded', () => {
    // Selección de elementos del formulario e inputs
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    // Elementos de mensajes de error/éxito individuales
    const errUsername = document.getElementById('err-username');
    const okUsername = document.getElementById('ok-username');
    const errPassword = document.getElementById('err-password');
    
    // Elementos de alertas globales (Toasts)
    const toastSuccess = document.getElementById('toastSuccess');
    const toastError = document.getElementById('toastError');

    // Credenciales estrictas requeridas
    const VALID_USER = "Fermin";
    const VALID_PASS = "F1234567";

    // Escuchamos el evento cuando se presiona el botón de enviar
    loginForm.addEventListener('submit', (e) => {
        // REGLA DE ORO: Frenamos el comportamiento por defecto inmediatamente.
        // Esto evita que el formulario intente procesarse solo o recargue la página.
        e.preventDefault();

        // Limpiamos cualquier rastro de alertas o mensajes anteriores
        resetFormStates();

        // Obtenemos los valores escritos eliminando espacios accidentales al inicio/final
        const usernameValue = usernameInput.value.trim();
        const passwordValue = passwordInput.value.trim();

        // Esta variable controlará si el formulario se bloquea o continúa
        let tieneErrores = false;

        // --- VALIDACIÓN ESTRICTA DEL USUARIO ---
        if (usernameValue === "") {
            showFieldError(errUsername, "El campo usuario no puede estar vacío.");
            tieneErrores = true;
        } else if (usernameValue !== VALID_USER) {
            showFieldError(errUsername, "Usuario incorrecto.");
            tieneErrores = true; // Se activa el bloqueo
        } else {
            // El usuario es exactamente "Fermin", se muestra el indicador de éxito
            okUsername.style.display = 'flex'; 
        }

        // --- VALIDACIÓN ESTRICTA DE LA CONTRASEÑA ---
        if (passwordValue === "") {
            showFieldError(errPassword, "El campo contraseña no puede estar vacío.");
            tieneErrores = true;
        } else if (passwordValue !== VALID_PASS) {
            showFieldError(errPassword, "Contraseña incorrecta.");
            tieneErrores = true; // Se activa el bloqueo
        }

        // --- CONTROL DE ACCESO ---
        if (tieneErrores) {
            // SI HAY ERRORES: Mostramos la alerta de error global y cortamos la ejecución.
            toastError.style.display = 'flex';
            
            // Desaparece el aviso de error a los 4 segundos de manera estética
            setTimeout(() => {
                toastError.style.display = 'none';
            }, 4000);

            // Al ejecutar un "return", el código se detiene AQUÍ. No hay redirección posible.
            return; 
        }

        // SI NO HAY ERRORES: Significa que es "Fermin" y "F1234567". Procedemos al éxito.
        toastSuccess.style.display = 'flex';
        
        // Bloqueamos los campos y el botón para evitar que hagan doble clic mientras redirige
        usernameInput.disabled = true;
        passwordInput.disabled = true;
        const btnSubmit = document.getElementById('btnSubmit');
        if (btnSubmit) btnSubmit.disabled = true;

        // Esperamos 2 segundos para que el usuario lea el mensaje de éxito y redirigimos de forma segura
        setTimeout(() => {
            window.location.href = "../interfaz principal/index.html";
        }, 2000);
    });

    // Función auxiliar para inyectar y mostrar el texto del error
    function showFieldError(element, message) {
        const span = element.querySelector('span');
        if (span) span.textContent = message;
        element.style.display = 'flex'; 
    }

    // Función auxiliar para ocultar todos los mensajes visuales antes de evaluar
    function resetFormStates() {
        errUsername.style.display = 'none';
        okUsername.style.display = 'none';
        errPassword.style.display = 'none';
        toastSuccess.style.display = 'none';
        toastError.style.display = 'none';
    }
});