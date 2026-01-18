submitFunction = (event) => {
    if(!validarFormulario()){
        event.preventDefault();
    }else{
        event.preventDefault();

        alert(
            'Los datos enviados fueron: \n' + '\n' +
            'Nombre: ' + document.getElementById('nombre').value + '\n' + 
            'Apellido: ' + document.getElementById('apellido').value + '\n'+
            'Documento: ' + document.getElementById('documento').value + '\n'+
            'Email: ' + document.getElementById('email').value + '\n'+
            'Edad: ' + document.getElementById('edad').value + '\n'+
            'Actividad: ' + document.getElementById('actividad').value + '\n'+
            'Nivel de estudio: ' + document.getElementById('nivelEstudio').value + '\n'
        )
    }
}

document.getElementById('formulario').addEventListener('submit', submitFunction)

validarFormulario = () => {
    // Validación de inputs type text
    const campoTexto = document.querySelectorAll("input[type='text']");
    let validacionCorrecta = true;

    campoTexto.forEach(campo => {
        let errorCampo = document.getElementById('error' + campo.id.charAt(0).toUpperCase() + campo.id.slice(1));
        if(campo.value.length == 0){
            mostrarError(errorCampo, 'Este campo es requerido.')
            validacionCorrecta = false;
        }else if(campo.value.length > 0 && campo.value.length < 3){
            mostrarError(errorCampo, 'Este campo debe tener al menos 3 (tres) caracteres.')
            validacionCorrecta = false;
        }else {ocultarError(errorCampo)}
    })

    // Validación de input type email
    const email = document.getElementById('email');
    let errorEmail = document.getElementById('errorEmail');

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
        ocultarError(errorEmail)
    }else{
        mostrarError(errorEmail, 'Por favor, ingrese un correo electrónico válido.')
    }

    // Validación de input type number
    const edad = document.getElementById('edad');
    const errorEdad = document.getElementById('errorEdad');

    if(edad.value < 18){
        mostrarError(errorEdad, 'Flaco sos re menor.')
        validacionCorrecta = false;
    }else{
        ocultarError(errorEdad)
    }

    // Validación de selects
    const actividad = document.getElementById('actividad');
    const errorActividad = document.getElementById('errorActividad');

    if(actividad.value == ''){
        mostrarError(errorActividad, 'Por favor, seleccione una actividad.')
        validacionCorrecta = false;
    }else {
        ocultarError(errorActividad)
    }

    const nivelEstudio = document.getElementById('nivelEstudio');
    const errorNivelEstudio = document.getElementById('errorNivelEstudio');

    if(nivelEstudio.value == ''){
        mostrarError(errorNivelEstudio, 'Por favor, seleccione un nivel de estudio.')
        validacionCorrecta = false
    }else{ocultarError(errorNivelEstudio)}

    //Validación de checkbox

    const aceptoTerminos = document.getElementById('aceptoTerminos');
    const errorAceptoTerminos = document.getElementById('errorAceptoTerminos');

    if(!aceptoTerminos.checked){
        mostrarError(errorAceptoTerminos, 'Debe aceptar nuestros términos y condiciones.')
        validacionCorrecta = false
    }else{
        ocultarError(errorAceptoTerminos)
    }

    return validacionCorrecta;
}
    



const mostrarError = (elemento, mensaje) => {
    elemento.textContent = mensaje;
    elemento.style.display = 'block';
}

const ocultarError = (elemento) => {
    elemento.textContent = '';
    elemento.style.display = 'none';
}