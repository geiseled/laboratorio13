// Autor: Geisel Pacheco
// Ejercicio 10: Función que invierte las claves y valores de un Map

function invertirMap(map) {
    const nuevoMap = new Map();
    
    for (const [clave, valor] of map) {
        nuevoMap.set(valor, clave);
    }

    return nuevoMap;
}

// Prueba
const capitales = new Map([
    ["Peru", "Lima"],
    ["Chile", "Santiago"],
    ["Argentina", "Buenos Aires"]
]);

const invertido = invertirMap(capitales);

console.log("Map original:", capitales);
console.log("Map invertido:", invertido);

