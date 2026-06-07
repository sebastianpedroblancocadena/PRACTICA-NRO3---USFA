// Función para mostrar orden inverso (Equivalente a void reverses)
function reverses(words) {
    let consola = document.getElementById("consola-virtual");
    for (let i = 9; i >= 0; i--) {
        consola.innerHTML += words[i] + " ";
    }
}

// Función para mostrar orden original (Equivalente a void original)
function original(words) {
    let consola = document.getElementById("consola-virtual");
    for (let i = 0; i < 10; i++) {
        consola.innerHTML += words[i] + " ";
    }
}

// Función principal vinculada al menú
function ejercicio7() {
    let consola = document.getElementById("consola-virtual");
    let words = [];

    // Ciclo for para pedir los 10 números
    for (let i = 0; i < 10; i++) {
        let entrada = prompt(`Ingrese el número ${i + 1}:`);
        words[i] = parseInt(entrada);
        
        // Reflejamos la entrada en la consola virtual
        consola.innerHTML += "Ingrese el numero " + (i + 1) + ": " + words[i] + "\n";
    }

    consola.innerHTML += "ORDEN ORIGINAL: ";
    original(words);
    
    consola.innerHTML += "\nORDEN INVERSO: ";
    reverses(words);
    
    consola.innerHTML += "\n";
}