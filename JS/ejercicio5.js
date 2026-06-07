// Función para contar y mostrar resultados (Equivalente a void approved)
function approved(scores) {
    let consola = document.getElementById("consola-virtual");
    let aprove = 0;
    let failed = 0;

    for (let i = 0; i < 10; i++) {
        if (scores[i] < 51) {
            failed++;
        } else {
            aprove++;
        }
    }

    consola.innerHTML += "REPROBADOS: " + failed + "\n";
    consola.innerHTML += "APROBADOS: " + aprove + "\n";
}

// Función principal vinculada al menú
function ejercicio5() {
    let consola = document.getElementById("consola-virtual");
    let scores = [];

    // Ciclo for para pedir las 10 notas
    for (let i = 0; i < 10; i++) {
        let entrada = prompt(`Ingresa la nota del estudiante ${i + 1}:`);
        let valorNota = parseFloat(entrada);

        // Ciclo while de validación idéntico a tu C++ (Rango 0-100)
        while (isNaN(valorNota) || valorNota < 0 || valorNota > 100) {
            consola.innerHTML += "El numero " + (isNaN(valorNota) ? entrada : valorNota) + " salio del rango permitido (0-100)\n";
            entrada = prompt(`Ingresa la nota del estudiante ${i + 1}:`);
            valorNota = parseFloat(entrada);
        }

        scores[i] = valorNota;
        consola.innerHTML += "Ingresa la nota del estudiante " + (i + 1) + ": " + scores[i] + "\n";
    }

    // Llamamos a la función para imprimir el recuento final
    approved(scores);
}