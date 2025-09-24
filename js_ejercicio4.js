/* Objetivo del ejercicio: Practicar la interacción entre eventos del DOM y lógica en JavaScript. 

Ejercicio: 
Crea una página con un campo de texto y una lista predefinida de elementos. 
● Mientras el usuario escribe en el campo, la lista debe actualizarse en tiempo real para 
mostrar solo los elementos que contienen el texto escrito. 
Ejemplo: Si la lista contiene ["Perro", "Gato", "Pez"] y el usuario escribe "Ga", solo "Gato" debe 
quedar visible. */

// seleccionamos campos de texto y lista
const entrada = document.getElementById('entrada');
const lista = document.getElementById('lista');
const elementos = document.getElementsByTagName('li');

// capturamos el input cuando escribe el usuario
entrada.addEventListener('input', () => {
    // seleccionamos el texto
    const texto = entrada.value.toLowerCase(); // lo pasamos a minuscula para comparar mejor

    // recorremos todos los elementos de la lista y seleccionamos el contenido
    for (let li of elementos) {
        const contenido = li.textContent.toLowerCase();
        // si el texto esta dentro del contenido mostramos el li si no lo ocultamos
        if (contenido.includes(texto)) { // includes devuelve true si el contenido contiene lo que el usuario escribio.
            li.style.display = ''; // si coincide visible
        } else {
            li.style.display = 'none'; // si no coincide no lo muestra
        }
    }
});