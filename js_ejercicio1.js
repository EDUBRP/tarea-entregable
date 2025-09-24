/* Objetivo del ejercicio: Practicar eventos en JavaScript y manipulación de estilos del DOM.

Ejercicio: 
Crea una página web con un botón que diga "Cambiar color". Cada vez que el usuario haga clic en el 
botón, el color de fondo de la página debe cambiar a un color aleatorio. */

// Primero seleccionamos el boton
const button = document.getElementById('button');

// hacemos el addevenlistener
button.addEventListener('click', () => {
    // Generamos numero aleatorio entre 0 y 255
    const Color1 = Math.floor(Math.random() * 256);
    const Color2 = Math.floor(Math.random() * 256);
    const Color3 = Math.floor(Math.random() * 256);

    // creamos el color
    const ColorAleatorio = `rgb(${Color1}, ${Color2}, ${Color3})`;

    // lo aplicamos al color de fondo
    document.body.style.backgroundColor = ColorAleatorio;
})
