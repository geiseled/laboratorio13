// Autor: Geisel Pacheco
// Ejercicio 9: Función que cuenta cuántas veces aparece cada palabra en un texto usando un Map

function contarPalabras(texto) {
    const palabras = texto.toLowerCase().split(" ");
    const contador = new Map();

    for (const palabra of palabras) {
        contador.set(palabra, (contador.get(palabra) || 0) + 1); // Si la palabra ya existe, suma 1; si no, empieza en 1
    }

    return contador;
}

// Prueba
const texto = "sol luna sol sol estrella luna";
const resultado = contarPalabras(texto);

console.log("Texto:", texto);
console.log("Conteo de palabras:", resultado);

