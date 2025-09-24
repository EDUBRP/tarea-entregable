/* Objetivo del ejercicio: Practicar la manipulación de formularios, eventos, y lógica básica de 
JavaScript. 

Ejercicio: 
Crea una página con dos campos de entrada de números y cuatro botones: "Sumar", "Restar", 
"Multiplicar", y "Dividir". 
● Al hacer clic en cualquiera de los botones, debe mostrarse el resultado de la operación en un 
área de texto o debajo de los botones. 
● Asegúrate de validar los datos para evitar errores (como división por cero o entradas vacías). */

// seleccionamos los elementos
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');

const btnSumar = document.getElementById('sumar');
const btnRestar = document.getElementById('restar');
const btnMultiplicar = document.getElementById('multiplicar');
const btnDividir = document.getElementById('dividir');

const resultado = document.getElementById('resultado');

// realizamos una funcion para validar y obtener numeros
function obtenerNumeros() {
    const valor1 = parseFloat(num1.value);
    const valor2 = parseFloat(num2.value);

    // validamos campos vacios
    if(isNaN(valor1) || isNaN(valor2)){
        alert('por favor, ingresa dos numeros validos');
        return { valor1: 0, valor2: 0 }; //devolvemos valores neutros
    }
    return {valor1, valor2}; // sino devuelve los valores de los numeros introducidos
}

//  capturamos evenlistener para cada boton
btnSumar.addEventListener('click', () => {
    const numeros = obtenerNumeros();
    resultado.textContent = "Resultado: " + (numeros.valor1 + numeros.valor2);
});

btnRestar.addEventListener('click', () => {
    const numeros = obtenerNumeros();
    resultado.textContent = "Resultado: " + (numeros.valor1 - numeros.valor2);
});

btnMultiplicar.addEventListener('click', () => {
    const numeros = obtenerNumeros();
    resultado.textContent = "Resultado: " + (numeros.valor1 * numeros.valor2);
});

btnDividir.addEventListener('click', () => {
    const numeros = obtenerNumeros();

    // validamos la division por 0
    if(numeros.valor2 === 0){
        alert('No se puede dividir por 0');
        return;
    }
    resultado.textContent = "Resultado: " + (numeros.valor1 / numeros.valor2);
});
