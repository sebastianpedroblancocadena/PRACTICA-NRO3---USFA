// Función para calcular el promedio (Equivalente a tu función double Promedio)
function calcularPromedio(notas) {
    let suma = 0;
    for (let i = 0; i < 5; i++) {
        suma += notas[i];
    }
    return suma / 5;
}

// Función principal vinculada al menú
function ejercicio1() {
    // Obtenemos la consola virtual del index.html para imprimir los resultados
    let consola = document.getElementById("consola-virtual");
    
    let nota = [];
    let notaMasBaja;
    let notaMasAlta;

    consola.innerHTML += "NOTAS DE 5 ESTUDIANTES\n";

    for (let i = 0; i < 5; i++) {
        // Usamos prompt para pedir la nota (como el cin)
        let entrada = prompt(`Ingrese la nota del estudiante ${i + 1}:`);
        let valorNota = parseFloat(entrada);

        // Validación de rango (0 - 100)
        if (isNaN(valorNota) || valorNota < 0 || valorNota > 100) {
            alert("Esa nota no es válida en el sistema.");
            entrada = prompt(`Ingrese nuevamente la nota del estudiante ${i + 1}:`);
            valorNota = parseFloat(entrada);
        }

        nota[i] = valorNota;
        consola.innerHTML += `Estudiante ${i + 1}: ${nota[i]}\n`;
    }

    // Lógica para encontrar mayor y menor
    notaMasBaja = nota[0];
    notaMasAlta = nota[0];

    for (let i = 0; i < 5; i++) {
        if (notaMasAlta < nota[i]) {
            notaMasAlta = nota[i];
        }
        if (notaMasBaja > nota[i]) {
            notaMasBaja = nota[i];
        }
    }

    // Impresión de resultados finales en la consola web
    consola.innerHTML += "\n========================================\n";
    consola.innerHTML += `PROMEDIO GENERAL: ${calcularPromedio(nota).toFixed(2)}\n`;
    consola.innerHTML += `NOTA MAS BAJA: ${notaMasBaja}\n`;
    consola.innerHTML += `NOTA MAS ALTA: ${notaMasAlta}\n`;
    consola.innerHTML += "========================================\n";
}