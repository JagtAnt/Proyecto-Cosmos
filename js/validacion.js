window.iniciarValidacionFeedback = function() {
  const form = document.getElementById('feedback-form');
  const status = document.getElementById('form-status');

  // Si por alguna razón no está el formulario, salimos para no causar error
  if (!form) return;

  console.log("Sistema de validación de Feedback: ACTIVADO");

  // Lógica de validación individual (If/Else)
  const validarCampo = (input) => {
    const errorMsg = input.parentElement.querySelector('.error-msg');
    const valor = input.value.trim();
    let esValido = true;

    // A. Validar campo vacío requerido
    if (input.hasAttribute('required') && valor === '') {
      input.classList.add('invalid');
      if (errorMsg) errorMsg.textContent = 'Error: Rellenar este campo es obligatorio.';
      esValido = false;
    } 
    // B. Validar email
    else if (input.type === 'email' && valor !== '' && !valor.includes('@')) {
      input.classList.add('invalid');
      if (errorMsg) errorMsg.textContent = 'Error: El correo debe contener "@".';
      esValido = false;
    } 
    // C. Todo correcto
    else {
      input.classList.remove('invalid');
      if (errorMsg) errorMsg.textContent = '';
    }
    
    return esValido;
  };

  // 2. Asignar eventos inmediatos
  const inputs = form.querySelectorAll('input, select, textarea');
  
  inputs.forEach(el => {
    el.addEventListener('input', () => validarCampo(el));
    el.addEventListener('change', () => validarCampo(el));
  });

  // Evento Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evitar recarga
    let formularioValido = true;

    // Validar todos los requeridos antes de enviar
    const requeridos = form.querySelectorAll('[required]');
    requeridos.forEach(el => {
      if (!validarCampo(el)) {
        formularioValido = false;
      }
    });

    // Mensajes finales
    if (formularioValido) {
      status.textContent = "Información enviada";
      status.style.color = "#6fb3ff"; 
      form.reset();
      // Limpiar estilos visuales
      inputs.forEach(i => i.classList.remove('invalid'));
    } else {
      status.textContent = "Error: Rellenar todos los campos es obligatorio";
      status.style.color = "#ff6b6b";
    }
  });
};