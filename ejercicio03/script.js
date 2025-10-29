// Laboratorio 13 - Estructuras de Datos
// Autor: Geisel Pacheco
// Ejercicio 3: Funcion que recibe un arreglo de numeros y devuelve otro con los numeros duplicados

function doblarNumeros(arr) {
    let nuevo = [];
    for (let i = 0; i < arr.length; i++) {
        nuevo.push(arr[i] * 2);
    }
    return nuevo;
}

// Prueba
const numeros = [1, 2, 3, 4, 5];
const resultado = doblarNumeros(numeros);

console.log("Arreglo original:", numeros);
console.log("Arreglo duplicado:", resultado);
