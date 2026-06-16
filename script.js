const submitFunction = (event) => {
     event.preventDefault(); // Evitar el envío del formulario para mostrar el mensaje de éxito

    if (!validarFormulario()) {
        event.preventDefault(); // Evitar el envío del formulario si la validación no es correcta
    }else {
       
        alert(
            'Los datos enviados fueron: \n' +
            'nombre: ' + document.getElementById('nombre').value + '\n' +
            'apellido: ' + document.getElementById('apellido').value + '\n' +
            'documento: ' + document.getElementById('documento').value + '\n' +
            'email: ' + document.getElementById('email').value + '\n' +
            'edad: ' + document.getElementById('edad').value + '\n' +
            'actividad: ' + document.getElementById('actividad').value + '\n' +
            'nivel de estudio: ' + document.getElementById('nivelEstudio').value + '\n' 
        )
    
   }
}


document.getElementById('formulario').addEventListener('submit', submitFunction) // Escucha el envio del formulario

function validarFormulario() {
    const camposTexto = document.querySelectorAll('input[type="text"]');
    let validacionCorrecta = true;

    camposTexto.forEach(campo => {
        let errorCampo = document.getElementById('error' + campo.id.charAt(0).toUpperCase() + campo.id.slice(1)); // Obtener el elemento de error correspondiente al campo
        if (campo.value.length == "") {
            mostrarError(errorCampo, 'Este campo es obligatorio'); // Mostrar mensaje de error
            validacionCorrecta = false; // Marcar la validación como incorrecta
        } else if (campo.value.length > 0 && campo.value.length < 3) {
            mostrarError(errorCampo, 'El campo debe tener al menos 3 caracteres'); // Mostrar mensaje de error
            validacionCorrecta = false; // Marcar la validación como incorrecta
        }else {
            ocultarError(errorCampo); // Ocultar mensaje de error si la validación es correcta
        }
    })
      // Validar el campo de email utilizando una expresión regular

    const email = document.getElementById('email');
    let errorEmail = document.getElementById('errorEmail'); // Obtener el elemento de error correspondiente al campo de email

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        ocultarError(errorEmail); // Ocultar mensaje de error si la validación es correcta
    } else {
        mostrarError(errorEmail, 'Por favor, ingresa un correo electrónico válido');
    }

       // validacion de edad
    const edad = document.getElementById('edad');
    const errorEdad = document.getElementById('errorEdad'); // Obtener el elemento de error correspondiente al campo de edad

    if (edad.value < 18) {
        mostrarError(errorEdad, 'Debes ser mayor de 18 años para registrarte'); // Mostrar mensaje de error
        validacionCorrecta = false; // Marcar la validación como incorrecta
    } else {
        ocultarError(errorEdad); // Ocultar mensaje de error si la validación es correcta
    }

       // Validacion de la Actividad
    const actividad = document.getElementById('actividad');
    const errorActividad = document.getElementById('errorActividad'); // Obtener el elemento de error correspondiente al campo de actividad
      
    if (actividad.value == "") {
        mostrarError(errorActividad, 'Por favor, selecciona una actividad'); // Mostrar mensaje de error
        validacionCorrecta = false; // Marcar la validación como incorrecta
    } else {
        ocultarError(errorActividad); // Ocultar mensaje de error si la validación es correcta
    }

       // Validacion de Nivel de Estudios
    const nivelEstudio = document.getElementById('nivelEstudio');
    const errorNivelEstudio = document.getElementById('errorNivelEstudio'); // Obtener el elemento de error correspondiente al campo de nivel de estudios

    if (nivelEstudio.value == "") {
        mostrarError(errorNivelEstudio, 'Por favor, selecciona tu nivel de estudios');
        validacionCorrecta = false; // Marcar la validación como incorrecta
    } else {
        ocultarError(errorNivelEstudio); // Ocultar mensaje de error si la validación es correcta
    }

        // Validacion de Terminos y Condiciones

    const aceptoTerminos = document.getElementById('aceptoTerminos');
    const errorAceptoTerminos = document.getElementById('errorTerminos'); // Obtener el elemento de error correspondiente al campo de términos y condiciones

    if (!aceptoTerminos.checked) {
        mostrarError(errorAceptoTerminos, 'Debes aceptar los términos y condiciones para registrarte');
        validacionCorrecta = false; // Marcar la validación como incorrecta
    } else {
        ocultarError(errorAceptoTerminos); // Ocultar mensaje de error si la validación es correcta
    }

        return validacionCorrecta; // Devolver el resultado de la validación
}    
    

const mostrarError = (elemento, mensaje) => {
    elemento.textContent = mensaje;
    elemento.style.display = 'block'; // Mostrar el mensaje de error
}

const ocultarError = (elemento) => {
    elemento.textContent = '';
    elemento.style.display = 'none'; // Ocultar el mensaje de error
}