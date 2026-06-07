// Función para sumar (Equivalente a void add)
function add() {
    let consola = document.getElementById("consola-virtual");
    let num1, num2;
    
    let entrada1 = prompt("INGRESE EL PRIMER NUMERO:");
    num1 = parseInt(entrada1);
    consola.innerHTML += "INGRESE EL PRIMER NUMERO: " + num1 + "\n";
    
    let entrada2 = prompt("INGRESE EL SEGUNDO NUMERO:");
    num2 = parseInt(entrada2);
    consola.innerHTML += "INGRESE EL SEGUNDO NUMERO: " + num2 + "\n";
    
    consola.innerHTML += "SUMA: " + (num1 + num2) + "\n";
}

// Función para multiplicar (Equivalente a void multiply)
function multiply() {
    let consola = document.getElementById("consola-virtual");
    let number;
    
    let entrada = prompt("Ingresa el numero para ver su tabla de multiplicar:");
    number = parseInt(entrada);
    consola.innerHTML += "Ingresa el numero para ver su tabla de multiplicar: " + number + "\n";
    
    for (let i = 1; i < 11; i++) {
        consola.innerHTML += number + " x " + i + " = " + (number * i) + "\n";
    }
}

// Función para verificar par/impar (Equivalente a void paird)
function paird() {
    let consola = document.getElementById("consola-virtual");
    let pairr;
    
    let entrada = prompt("Escribe un numero para comprobar si es par:");
    pairr = parseInt(entrada);
    consola.innerHTML += "Escribe un numero para comprobar si es par: " + pairr + "\n";
    
    if (pairr % 2 == 0) {
        consola.innerHTML += "ES PAR\n";
    } else {
        consola.innerHTML += "ES IMPAR\n";
    }
}

// Función para despedida (Equivalente a void leave)
function leave() {
    let consola = document.getElementById("consola-virtual");
    consola.innerHTML += "GRACIAS POR USAR EL SISTEMA :)\n";
}

// Función principal vinculada al menú general
function ejercicio8() {
    let consola = document.getElementById("consola-virtual");
    let option;

    do {
        consola.innerHTML += "\n===MENU===\n1. Sumar dos numeros\n2. Mostrar la tabla de multiplicar\n3. Verificar si un numero es par\n4. Salir\n\n";
        
        let entradaOpcion = prompt("===MENU===\n1. Sumar dos numeros\n2. Mostrar la tabla de multiplicar\n3. Verificar si un numero es par\n4. Salir\n\nElija una opción:");
        option = parseInt(entradaOpcion);

        // Ciclo while para validar que la opción esté entre 1 y 4
        while (option > 4 || option < 1) {
            consola.innerHTML += ">>>>NUMERO INVALIDO EN EL SISTEMA\nINGRESE OTRA VEZ EL NUMERO: \n";
            entradaOpcion = prompt(">>>>NUMERO INVALIDO EN EL SISTEMA\nINGRESE OTRA VEZ EL NUMERO:");
            option = parseInt(entradaOpcion);
        }

        // Estructura de condiciones exacta a tu C++
        if (option == 1) add();
        else if (option == 2) multiply();
        else if (option == 3) paird();
        else if (option == 4) leave();
        else {
            consola.innerHTML += "ERROR 404\n";
        }

    } while (!(option == 4));
}