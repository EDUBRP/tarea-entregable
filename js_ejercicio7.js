/* Objetivo del ejercicio: Practicar generación de cadenas aleatorias y uso de formularios.

Ejercicio: 
Crea una página con un campo de entrada para especificar la longitud de una contraseña y un botón que 
diga “Generar contraseña”. 
• Al hacer clic en el botón, se debe mostrar una contraseña generada aleatoriamente usando 
letras, números y caracteres especiales. 
• Si la longitud es menor a 4 o el campo está vacío, muestra un mensaje de error indicando que la 
longitud debe ser mayor o igual a 4. */

// Seleccionamos los elementos
const labelLongitud = document.getElementById('longitud');
const btnGenerar = document.getElementById('generar');
const resultado = document.getElementById('resultado');
const error = document.getElementById('error');

// capturamos boton de generar
btnGenerar.addEventListener('click', () => {
    // tomamos el valor del input y lo convertimos en entero
    const longitud = parseInt(labelLongitud.value);

    // validamos si es numero o menor de 4
    if(isNaN(longitud) || longitud < 4) {
        error.textContent = 'la longitud debe ser mayor o igual a 4';
        resultado.textContent = ''; // limpiamos si hay contraseña previa
        return;
    }

    error.textContent = ''; // si pasa la validacion limpiamos mensaje de error

    // Definimos variable de los caracteres que podemos usar
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=<>?/";

    // definimos variable de la contraseña
    let password = '';

    // generamos la password caracter por caracter
    for (let i = 0; i < longitud; i++) {
        
        // elegimos un indice aleatorio dentro de caracteres
        const randomIndex = Math.floor(Math.random() * caracteres.length);

        password = password + caracteres[randomIndex];
    }

    // mostramos la password por pantalla
    resultado.textContent = 'contraseña generada: ' + password;
})