/* Objetivo del ejercicio: Practicar eventos en tiempo real y manipulación avanzada del DOM.

Ejercicio: 
Crea una página con un campo de texto donde el usuario pueda escribir un párrafo. 
• Muestra en tiempo real el número de caracteres y palabras ingresados debajo del campo. 
• Palabras deben ser separadas por espacios, y los caracteres no deben incluir espacios ni saltos de 
línea. */

// Seleccionamos los elementos
const campoTexto = document.getElementById('parrafo');
const caracteres = document.getElementById('caracteres');
const palabras = document.getElementById('palabras');

// Capturamos el input
campoTexto.addEventListener('input', () => {
    const texto = campoTexto.value; // lo que escribe el usuario
    const caracteresSinEspacios = texto.replace(/\s/g, ""); // esto elimina todos los espacios y saltos de linea
    const numCaracteres = caracteresSinEspacios.length; // contamos caracteres sin espacios ni saltos

    const palabrasArray = texto.split(/\s+/).filter(function(p) { // split(/\s+/) devuelve array con las palabras 
        return p !== "";                                          // que se han separado por uno o mas espacios en blanco
    });                                                           // y la funcion elimina los elementos vacíos ("") 
                                                                  // que aparecen cuando hay espacios al inicio/fin o el texto fue vacío.
    const numPalabras = palabrasArray.length;

    //Actualizamos DOM
    caracteres.textContent = numCaracteres;
    palabras.textContent = numPalabras;
})