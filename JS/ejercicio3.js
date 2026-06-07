// Función para contar positivos (Equivalente a int positiveN)
function positiveN(numbers) {
    let suma = 0;
    for (let i = 0; i < 15; i++) {
        if (numbers[i] > 0)
            suma++;
    }
    return suma;
}

// Función para contar negativos (Equivalente a int negativeN)
function negativeN(numbers) {
    let suma = 0;
    for (let i = 0; i < 15; i++) {
        if (numbers[i] < 0)
            suma++;
    }
    return suma;
}

// Función para contar ceros (Equivalente a int zeroN)
function zeroN(numbers) {
    let suma = 0;
    for (let i = 0; i < 15; i++) {
        if (numbers[i] == 0)
            suma++;
    }
    return suma;
}

// Función principal vinculada al menú
function ejercicio3() {
    let consola = document.getElementById("consola-virtual");
    let numbers = [];

    consola.innerHTML += "Escribe 15 NUMEROS\n";

    // Ciclo for para pedir los 15 números
    for (let i = 0; i < 15; i++) {
        let entrada = prompt(`Ingrese el número ${i + 1} de 15:`);
        numbers[i] = parseInt(entrada);
    }

    // Impresión de los resultados llamando a las funciones
    consola.innerHTML += "LOS NUMEROS POSITIVOS SON " + positiveN(numbers) + ".\n";
    consola.innerHTML += "LOS NUMEROS NEGATIVOS SON " + negativeN(numbers) + ".\n";
    consola.innerHTML += "LOS NUMEROS NEUTROS (0) SON " + zeroN(numbers) + ".\n";
}