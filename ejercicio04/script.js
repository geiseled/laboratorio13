// Laboratorio 13 - Estructuras de Datos
// Autor: Geisel Pacheco
// Ejercicio 4: Funcion que elimina negativos, eleva al cuadrado y suma los resultados

function filtrarYTransformar(arr) {
    let suma = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= 0) {
            suma += arr[i] ** 2; // eleva al cuadrado y guarda la suma
        }
    }
    return suma;
}

// Prueba
const numeros = [2, -3, 4, -1, 5];
const resultado = filtrarYTransformar(numeros);

console.log("Arreglo original:", numeros);
console.log("Suma de cuadrados (sin negativos):", resultado);
