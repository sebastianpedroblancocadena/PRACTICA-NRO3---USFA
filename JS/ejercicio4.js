// Función para encontrar el número menor (Equivalente a int minor)
function minor(numberss) {
    let minor_number = numberss[0];
    for (let i = 1; i < 10; i++) {
        if (numberss[i] < minor_number)
            minor_number = numberss[i];
    }
    return minor_number;
}

// Función para encontrar el número mayor (Equivalente a int largest)
function largest(numberss) {
    let largest_number = numberss[0];
    for (let i = 1; i < 10; i++) {
        if (numberss[i] > largest_number)
            largest_number = numberss[i];
    }
    return largest_number;
}

// Función principal vinculada al menú
function ejercicio4() {
    let consola = document.getElementById("consola-virtual");
    let numberss = [];

    consola.innerHTML += "ESCRIBE 10 NUMEROS PARA VER EL MAYOR Y MENOR\n";

    // Ciclo for para pedir los 10 números
    for (let i = 0; i < 10; i++) {
        let entrada = prompt(`Ingrese el número ${i + 1} de 10:`);
        numberss[i] = parseInt(entrada);
    }

    // Impresión de resultados llamando a las funciones minor y largest
    consola.innerHTML += "NUMERO MENOR: " + minor(numberss) + "\n";
    consola.innerHTML += "NUMERO MAYOR: " + largest(numberss) + "\n";
}