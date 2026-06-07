// Función para calcular la venta total (Equivalente a double total)
function total(sell) {
    let maths = 0;
    for (let i = 0; i < 7; i++) {
        maths += sell[i];
    }
    return maths;
}

// Función para calcular el promedio de ventas (Equivalente a double average)
function average(sell) {
    let maths = 0;
    for (let i = 0; i < 7; i++) {
        maths += sell[i];
    }
    return (maths / 7);
}

// Función principal vinculada al menú
function ejercicio6() {
    let consola = document.getElementById("consola-virtual");
    let sell = [];

    // Ciclo for para registrar las ventas de los 7 días
    for (let i = 0; i < 7; i++) {
        let entrada = prompt(`Registre la venta del día ${i + 1}:`);
        sell[i] = parseFloat(entrada);

        // Imprime en la consola virtual lo que se va registrando
        consola.innerHTML += "Registre la venta de el dia " + (i + 1) + ": " + sell[i] + "\n";
    }

    // Impresión de resultados con las funciones y la unidad "Bs" al final como tu código
    consola.innerHTML += "Venta total: " + total(sell) + "Bs\n";
    consola.innerHTML += "Promedio de ventas: " + average(sell).toFixed(2) + "Bs\n";
}