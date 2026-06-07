// Función para el Mini-Asistente (Equivalente a void agentAI)
function agentAI() {
    let consola = document.getElementById("consola-virtual");
    
    // Encabezado con estilo
    consola.innerHTML += "========================================\n";
    // Usamos un span con color para simular el código de color ANSI de C++
    consola.innerHTML += "   <span style='color: #ff00ff; font-weight: bold;'>[MINI-ASISTENTE DE IA]</span>\n";
    consola.innerHTML += "========================================\n";

    consola.innerHTML += "[IA]: Hola!, ¿cual es tu nombre? :D\n";
    
    // Captura del nombre
    let name = prompt("[IA]: Hola!, ¿cual es tu nombre? :D");
    
    if (name === null || name.trim() === "") {
        name = "amigo"; // Valor por defecto si cancela o deja vacío
    }

    consola.innerHTML += "[TÚ]: " + name + "\n";
    consola.innerHTML += "[IA]: Mucho gusto " + name + ", espero que te vaya bien!.\n";
}