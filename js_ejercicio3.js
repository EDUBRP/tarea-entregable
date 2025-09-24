/* Objetivo del ejercicio: Trabajar con la creación, eliminación y manipulación de elementos del DOM. 

Ejercicio: 
Crea una página con un campo de texto, un botón que diga "Agregar", y una lista vacía debajo. 
● Cuando el usuario escriba un texto y haga clic en "Agregar", el texto debe añadirse como un 
nuevo elemento de la lista. 
● Añade un botón al lado de cada elemento para eliminarlo de la lista. */

// Seleccionamos elementos 
const entrada = document.getElementById('entrada');
const button = document.getElementById('btn-agregar');
const lista = document.getElementById('lista');

// Capturamos el click
button.addEventListener('click', () => {
    // variable para el texto y verificar que no este vacio
    const texto = entrada.value;
    if(texto === '') {
        alert('Por favor escriba algo antes de agregar');
        return;
    }

    // creamos el li
    const li = document.createElement('li');
    li.textContent= texto;

    // creamos boton para eliminar elementos
    const botonEliminar = document.createElement('button');
    botonEliminar.textContent = 'Eliminar';
    // le damos un poco de margen para que no este pegados
    botonEliminar.style.marginLeft = "10px";
    li.appendChild(botonEliminar);
    lista.appendChild(li);

    // capturamos el boto de eliminar para borrar elementos
    botonEliminar.addEventListener('click', () => {
        lista.removeChild(li);
    })

    // limpiamos el campo de texto
    entrada.value = '';
})