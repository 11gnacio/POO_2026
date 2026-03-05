console.log("Conectado");

//Guía de Ejercicios: Manipulación Avanzada de Arreglos y Matrices

/*
Ejercicio 1: El Mensaje Desordenado (Push y Pop)
Instrucciones: Crea una función llamada construirFrase. Dentro de ella, define el arreglo let palabras = ["programar", "es"];.
Usa .push() para agregar "increíble" al final.
Usa .push() para agregar "borrar" al final.
Usa .pop() para eliminar "borrar".
Muestra con alert() la frase unida por espacios.
*/

// Ejercicio 1
function construirFraces() {
    let palabras = ["programar", "es"]
    palabras.push("increíble")
    palabras.push("borrar")
    palabras.pop()
    alert(palabras)
}

// Ejercicio 2
function dos() {
    let alumnos = ["Juan", "María", "Pedro"]
    alumnos.unshift("Luis")
    persona = alumnos.shift()
    alert(`Entró ${persona} y la fila ahora es ${alumnos}`)
}

// Ejercicio 3
function tres() {
    let datos = [3, "gatos", "negros", "duermen"]
    datos[0] += 2;
    datos.push("plácidamente")
    alert(datos.join(" "));
}

// Ejercicio 4
function cuatro() {
    let matriz = [
        [10, 20],
        [30, 40]
    ];

    let final = matriz[0][0] + matriz[1][1];
    alert(`El resultado de ${final}`)
}

// Ejercicio 5
function operarIntruso() {
    let datos = [1, [2, [3, 4]]];
    datos[1][1].push(5);
    alert(datos);
}


// Ejercicio 6 

function traducirAcciones() {
    let sujeto = ["El programador", "La computadora"]
    let vebos = [["codifica", "analiza"], ["falla", "reinicia"]];
    alert(`${sujeto[0]} ${vebos[0][1]}`)
}

// Ejercicio 7 

function limpiarDatos() {
    let inventario = ["Error", "Laptop", "Mouse", "Teclado", "Virus"]
    inventario.shift();
    inventario.pop();
    inventario.unshift("Monitor")
    alert(`${inventario.join(" - ")}`)
}

// Ejercicio 8

function matriz() {
    let tablero = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0]
    ];
    tablero[0][0] = 1;
    tablero[1][1] = 1;
    alert(tablero)
}

function medico() {
    let pacientes = ["Ana", "Betto"];
    pacientes.push("Carlos", "Diana");
    pacientes.shift();
    pacientes.unshift("Sonia");

    alert(`Quedan ${pacientes.length} y el siguiente es ${pacientes[1]}`)
}

function ejercicio() {
    let caja = [
        ["frutas", "verduras"],
        [["manzana", "pera"], ["tomate", "lechuga"]]
    ];

    alert(`En la cansta hay ${caja[0][1]} y ${caja[1][1][1]}.`)
}