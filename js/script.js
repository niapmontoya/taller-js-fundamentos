// =============================
// PARTE 1 – VARIABLES
// =============================

// Variables
let nombre = "TuNombre";
let edad = 20;
let estudiandoJS = true;

console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("Estudia JS:", estudiandoJS);


// =============================
// TIPOS DE DATOS
// =============================

// Array
let comidasFavoritas = ["Pizza", "Hamburguesa", "Sushi", "Pasta", "Tacos"];

// Objeto
let producto = {
    nombre: "Laptop",
    precio: 1200,
    disponible: true
};

console.log("Comidas favoritas:", comidasFavoritas);
console.log("Producto:", producto);


// =============================
// PARTE 2 – CONDICIONALES
// =============================

if (edad >= 18) {
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
}


// =============================
// PARTE 3 – CICLOS
// =============================

for (let i = 1; i <= 20; i++) {
    console.log(i);
}


// =============================
// PARTE 4 – FUNCIONES
// =============================

function sumar(a, b) {
    return a + b;
}

let resultado = sumar(5, 3);
console.log("Resultado suma:", resultado);


// =============================
// MINI RETO – CALCULADORA
// =============================

function sumarCalc(a, b) {
    return a + b;
}

function restarCalc(a, b) {
    return a - b;
}

function multiplicarCalc(a, b) {
    return a * b;
}

function dividirCalc(a, b) {
    return a / b;
}

console.log("Suma:", sumarCalc(10, 5));
console.log("Resta:", restarCalc(10, 5));
console.log("Multiplicación:", multiplicarCalc(10, 5));
console.log("División:", dividirCalc(10, 5));