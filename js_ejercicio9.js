/* Objetivo del ejercicio: Practicar persistencia de datos con localStorage.

Ejercicio: 
Crea una aplicación de lista de tareas. 
• Cada tarea debe incluir un texto y un checkbox para marcarla como completada. 
• Las tareas se deben guardar en localStorage para que persistan incluso si la página se recarga. 
• Debe incluir un botón para limpiar todas las tareas completadas y actualizar el localStorage. */

// Seleccionamos elementos
const input = document.getElementById('nuevaTarea');
const btnAgregar = document.getElementById('agregar');
const btnEliminar = document.getElementById('eliminar');
const lista = document.getElementById('lista')

// creamos array para guardar nuestras tareas
let tareas = [];

// creamos funcion para almacenar en localStorage
function guardarTareas() {
    localStorage.setItem('tareas', JSON.stringify(tareas)); // pasamos las tareas a string
}

// creamos funcion para cargar desde localStorage
function cargarTareas() {
    const cargarTareas = localStorage.getItem('tareas');

    if (cargarTareas) {
        tareas = JSON.parse(cargarTareas); // convertimos el string a array otra vez
    }
}

// creamos funcion para renderizar las tareas de la pantalla
function mostrarTareas() {
    lista.innerHTML = ''; //limpiamos lista antes de volver a escribir

    // funcion para recorrer el array de tareas (tarea: objeto actual
    // index: posicion en el array que usamos para actualizar array cuando cambie el checkbox)
    tareas.forEach((tarea, index) => {
        const li = document.createElement('li');

        //creamos el chekbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tarea.completada; // marca el checkbox si la tarea está guardada como completada.

        // creamos el texto
        const span = document.createElement('span');
        span.textContent = tarea.texto;
        if (tarea.completada) {
            span.classList.add('completada');
        }

        // Capturamos evento para marcar y desmarcar tarea
        checkbox.addEventListener('change', () => {
            // Actualizamos la propiedad completada del objeto tareas con el estado actual del checkbox (true o false)
            tareas[index].completada = checkbox.checked;  
            guardarTareas(); // llamamos a guardarTareas para escribir el array actualizado en localStorage                             
            mostrarTareas(); // llamamos a mostrarTareas de nuevo para re-renderizar la lista y reflejar visualmente el cambio                                                
        });
        
        // apendeamos al li el checkbox y span y el li a la lista
        li.appendChild(checkbox);
        li.appendChild(span);
        lista.appendChild(li);
    });
}

// capturamos evento para agregar tarea
btnAgregar.addEventListener('click', () => {
    const texto = input.value;
    if(texto === '') return; // para no agregar tareas vacias

    tareas.push({texto: texto, completada: false}); // pushea objeto nuevo  al array de tareas
    guardarTareas();
    mostrarTareas();

    // limpiamos el input
    input.value = '';
})

// capturamos evento para eliminar todas las tareas
btnEliminar.addEventListener('click', () => {
    // creamos array para las tareas no completadas
    let tareasNoCompletadas = [];

    // recorremos todas las tareas
    for (let tarea of tareas) {
        if (!tarea.completada) {
            tareasNoCompletadas.push(tarea);
        }
    }
    // reemplazamos el array original por el nuevo
    tareas = tareasNoCompletadas;

    // guardamos en localStorage y actualizamos lista
    guardarTareas();
    mostrarTareas();
})

// inicializamos
cargarTareas();
mostrarTareas();