// Autor: Geisel Pacheco
// Ejercicio 7: Función que verifica si un arreglo tiene elementos duplicados usando un Set

function tieneDuplicados(arr) {
    // Un Set elimina los duplicados automáticamente
    // Si el tamaño del Set es menor al del arreglo original, había repetidos
    return new Set(arr).size !== arr.length;
}

// Prueba
const numeros1 = [1, 2, 3, 4, 5];
const numeros2 = [1, 2, 2, 3, 4];

console.log("Arreglo 1:", numeros1, "→ Tiene duplicados?", tieneDuplicados(numeros1));
console.log("Arreglo 2:", numeros2, "→ Tiene duplicados?", tieneDuplicados(numeros2));
