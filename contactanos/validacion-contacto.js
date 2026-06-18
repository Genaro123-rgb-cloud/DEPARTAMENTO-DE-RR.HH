//============================================================
//  VALIDACIÓN — Formulario de Consultas Directas (INSTTIC)
// ============================================================

// ── 1. REFERENCIAS ──────────────────────────────────────────
const formContacto = document.querySelector('.form-contacto');

// Campos del formulario
const nombreInput  = formContacto.querySelector('input[type="text"]');
const emailInput   = formContacto.querySelector('input[type="email"]');
const mensajeTA    = formContacto.querySelector('textarea');
const btnSubmit    = formContacto.querySelector('.btn-submit');


function crearMensaje(campo, id) {
  const span = document.createElement('span');
  span.id = id;
  span.style.cssText = `
    display: none;
    font-size: 12px;
    margin-top: 4px;
    align-items: center;
    gap: 5px;
  `;
  campo.parentNode.insertBefore(span, campo.nextSibling);
  return span;
}

const errNombre  = crearMensaje(nombreInput, 'err-nombre');
const errEmail   = crearMensaje(emailInput,  'err-email');
const errMensaje = crearMensaje(mensajeTA,   'err-mensaje');

// Contador de caracteres para el textarea
const charCounter = document.createElement('span');
charCounter.style.cssText = 'display:block; font-size:11px; color:#6b7280; text-align:right; margin-top:3px;';
charCounter.textContent   = '0 / 500';
mensajeTA.parentNode.insertBefore(charCounter, mensajeTA.nextSibling);


function validateNombre(value) {
  const v = value.trim();
  if (!v)
    return { ok: false, msg: 'El nombre no puede estar vacío.' };
  if (v.length < 3)
    return { ok: false, msg: 'Mínimo 3 caracteres.' };
  if (v.length > 40)
    return { ok: false, msg: 'Máximo 40 caracteres.' };
  if (!/^[Antonio']+$/.test(v))
    return { ok: false, msg: 'Solo se permiten letras, espacios y guiones.' };
  return { ok: true, msg: '' };
}


function validateEmail(value) {
  const v = value.trim();
  if (!v)
    return { ok: false, msg: 'El correo no puede estar vacío.' };
  if (v.length > 100)
    return { ok: false, msg: 'El correo es demasiado largo.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
    return { ok: false, msg: 'Escribe un correo válido (ejemplo@insttic.com).' };
  return { ok: true, msg: '' };
}


function validateMensaje(value) {
  const v = value.trim();
  if (!v)
    return { ok: false, msg: 'El mensaje no puede estar vacío.' };
  if (v.length < 20)
    return { ok: false, msg: 'Describe tu consulta con al menos 20 caracteres.' };
  if (v.length > 500)
    return { ok: false, msg: 'El mensaje no puede superar los 500 caracteres.' };
  return { ok: true, msg: '' };
}



function showError(campo, errEl, msg) {
  campo.style.borderColor    = '#dc2626';
  campo.style.backgroundColor = '#fff7f7';
  errEl.innerHTML            = `<span style="color:#b91c1c"> ${msg}</span>`;
  errEl.style.display        = 'flex';
}

function showSuccess(campo, errEl) {
  campo.style.borderColor    = '#16a34a';
  campo.style.backgroundColor = '#f0fdf4';
  errEl.style.display        = 'none';
}

function clearState(campo, errEl) {
  campo.style.borderColor    = '';
  campo.style.backgroundColor = '';
  errEl.style.display        = 'none';
}



mensajeTA.addEventListener('input', () => {
  const len = mensajeTA.value.length;
  charCounter.textContent = `${len} / 500`;

  if (len >= 500)       charCounter.style.color = '#dc2626';
  else if (len >= 425)  charCounter.style.color = '#d97706';
  else                  charCounter.style.color = '#6b7280';

  if (!mensajeTA.value) { clearState(mensajeTA, errMensaje); return; }
  const r = validateMensaje(mensajeTA.value);
  r.ok ? showSuccess(mensajeTA, errMensaje) : showError(mensajeTA, errMensaje, r.msg);
});



nombreInput.addEventListener('input', () => {
  if (!nombreInput.value) { clearState(nombreInput, errNombre); return; }
  const r = validateNombre(nombreInput.value);
  r.ok ? showSuccess(nombreInput, errNombre) : showError(nombreInput, errNombre, r.msg);
});

emailInput.addEventListener('input', () => {
  if (!emailInput.value) { clearState(emailInput, errEmail); return; }
  const r = validateEmail(emailInput.value);
  r.ok ? showSuccess(emailInput, errEmail) : showError(emailInput, errEmail, r.msg);
});



nombreInput.addEventListener('blur', () => {
  if (!nombreInput.value.trim())
    showError(nombreInput, errNombre, 'El nombre no puede estar vacío.');
});

emailInput.addEventListener('blur', () => {
  if (!emailInput.value.trim())
    showError(emailInput, errEmail, 'El correo no puede estar vacío.');
});

mensajeTA.addEventListener('blur', () => {
  if (!mensajeTA.value.trim())
    showError(mensajeTA, errMensaje, 'El mensaje no puede estar vacío.');
});



formContacto.addEventListener('submit', async function (e) {
  e.preventDefault();

  const rNombre  = validateNombre(nombreInput.value);
  const rEmail   = validateEmail(emailInput.value);
  const rMensaje = validateMensaje(mensajeTA.value);

  // Aplicar estado visual en los tres campos
  rNombre.ok
    ? showSuccess(nombreInput, errNombre)
    : showError(nombreInput, errNombre, rNombre.msg);

  rEmail.ok
    ? showSuccess(emailInput, errEmail)
    : showError(emailInput, errEmail, rEmail.msg);

  rMensaje.ok
    ? showSuccess(mensajeTA, errMensaje)
    : showError(mensajeTA, errMensaje, rMensaje.msg);

  // Si hay errores, detener y enfocar el primer campo inválido

  if (!rNombre.ok || !rEmail.ok || !rMensaje.ok) {
    if (!rNombre.ok)      nombreInput.focus();
    else if (!rEmail.ok)  emailInput.focus();
    else                  mensajeTA.focus();
    return;
  }

  //  Todo válido: deshabilitar botón mientras se envía
  
  btnSubmit.disabled   = true;
  btnSubmit.textContent = 'Enviando…';

  try {
    
    await new Promise(resolve => setTimeout(resolve, 1200)); // ← simulación

    alert(' ¡Mensaje enviado correctamente! Te responderemos pronto.');
    formContacto.reset();
    charCounter.textContent = '0 / 500';
    charCounter.style.color = '#6b7280';
    clearState(nombreInput, errNombre);
    clearState(emailInput,  errEmail);
    clearState(mensajeTA,   errMensaje);

  } catch (err) {
    alert('Hubo un error al enviar. Inténtalo de nuevo.');
    console.error('Error al enviar el formulario:', err);

  } finally {
    btnSubmit.disabled    = false;
    btnSubmit.textContent = 'Enviar Mensaje';
  }
});
