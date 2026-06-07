function ejercicio2() {
    let consola = document.getElementById("consola-virtual");
    let Election;

    do {
        let numeros = [];
        let numeroAbuscar;
        let Cantidad = 0;

        consola.innerHTML += "NUMEROS\n";

        // Ciclo for para pedir los 10 números
        for (let i = 0; i < 10; i++) {
            let entrada = prompt(`Ingrese número para la posición ${i + 1}:`);
            numeros[i] = parseFloat(entrada);
        }

        consola.innerHTML += "\nNUMERO A BUSCAR: ";
        let entradaBuscar = prompt("NUMERO A BUSCAR:");
        numeroAbuscar = parseFloat(entradaBuscar);

        // Ciclo for para contar las coincidencias
        for (let i = 0; i < 10; i++) {
            if (numeroAbuscar == numeros[i]) {
                Cantidad++;
            }
        }

        // Condiciones idénticas a tu C++
        if (Cantidad > 0) {
            if (Cantidad == 1) {
                consola.innerHTML += "El numero " + numeroAbuscar + " si existe en el arreglo\n";
                consola.innerHTML += "Aparece " + Cantidad + " Vez";
            } else {
                consola.innerHTML += "El numero " + numeroAbuscar + " si existe en el arreglo\n";
                consola.innerHTML += "Aparece " + Cantidad + " Veces";
            }
        } else {
            consola.innerHTML += "El numero " + numeroAbuscar + " NO existe en el arreglo\n";
        }

        consola.innerHTML += "\nQuieres probar otro numero? (1 True o 0 False)\n";
        let entradaElection = prompt("Quieres probar otro numero? (1 para Sí, 0 para No):");
        
        // Convertimos la entrada a número (1 o 0) para evaluar el while como en C++
        Election = parseInt(entradaElection);

    } while (Election == 1);
}