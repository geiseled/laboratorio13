// Laboratorio 13 - Estructuras de Datos
// Autor: Geisel Pacheco
// Ejercicio 5: Funcion que recibe una oracion y devuelve las palabras en mayusculas y ordenadas alfabeticamente

function reordenarPalabras(oracion) {
    let palabras = oracion.split(" ");      // separa las palabras
    let mayusculas = palabras.map(p => p.toUpperCase()); // convierte a mayusculas
    return mayusculas.sort();               // ordena alfabeticamente
}

// Prueba
const texto = "sol luna estrella planeta";
const resultado = reordenarPalabras(texto);

console.log("Oracion original:", texto);
console.log("Palabras reordenadas:", resultado);
