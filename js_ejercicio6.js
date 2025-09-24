/* Objetivo del ejercicio: Practicar manejo de eventos, funciones de temporización y manipulación del 
DOM. 

Ejercicio: 
Crea una página con un temporizador que comience en 00:00:00. Incluye tres botones: “Iniciar”, “Pausar” 
y “Reiniciar”. 
• Al hacer clic en “Iniciar”, el temporizador debe comenzar a contar los segundos, minutos y horas. 
• “Pausar” detiene el conteo pero mantiene el tiempo actual. 
• “Reiniciar” pone el temporizador en 00:00:00. */


// Seleccionamos los elementos
const tiempo = document.getElementById('tiempo');
const btnInicar = document.getElementById('iniciar');
const btnPausar = document.getElementById('pausar');
const btnReiniciar = document.getElementById('reiniciar');

// variables
let segundos = 0;
let minutos = 0;
let horas = 0;
let activo = false; // indica si el temporizador esta activo

// realizamos funcion para formatear
function formatear(num) {
    if(num <10) {
        return '0' + num;
    } else {
        return num;
    }
}

// funcion para actualizar pantalla
function actualizarPantalla() {
    tiempo.textContent = formatear(horas) + ':' + formatear(minutos) + ':' + formatear(segundos);
}

//funcion para contar el tiempo
function contar() {
    if(!activo) return; // para si esta el temporizador pausado no seguimos

    segundos++;
    if(segundos === 60) {
        segundos = 0;
        minutos++;
        if(minutos === 60) {
            minutos = 0;
            horas++
        }
    }

    actualizarPantalla();

    // volvemos a llamar a la funcion dentro de 1 segundo
    setTimeout(contar, 1000);
}

// capturamos boton de iniciar
btnInicar.addEventListener('click', () => {
    if(!activo) { // solo entra si el temporizador no esta corriendo ya
        activo = true;
        contar();
    }
});

// capturamos boton de pausar
btnPausar.addEventListener("click", () => {
  activo = false;
});

// capturamos boton de reiniciar
btnReiniciar.addEventListener('click', () => {
    activo = false;
    segundos = 0;
    minutos = 0;
    horas = 0;

    actualizarPantalla();
});