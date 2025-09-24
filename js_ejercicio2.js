/* Objetivo del ejercicio: Practicar el manejo de eventos y la actualización del contenido del DOM. 

Ejercicio: 
Crea una página con un botón que diga "Contar clics" y un texto inicial que muestre "Clics: 0". Cada 
vez que se haga clic en el botón, el texto debe actualizarse para mostrar el número total de clics 
realizados. */

// Seleccionamos el boton y el contador
const button = document.getElementById('button');
const contadorTexto = document.getElementById('contador');

// Creamos una variable para guardar los clics
let contador = 0;

// realizamos el addevenlistener del boton
button.addEventListener('click', () => {
    contador++;

    // actualizamos el texto del parrafo
    contadorTexto.textContent = 'Clics: ' + contador;
})