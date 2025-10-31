// Autor: Geisel Pacheco
// Ejercicio 8: Crear un Map con productos y precios y calcular el total de una lista de compras

// Se crea el Map con productos y sus precios
const productos = new Map([
    ["pan", 1.5],
    ["leche", 3.0],
    ["huevos", 4.2],
    ["queso", 6.5]
]);

// Lista de compras
const compras = ["pan", "leche", "queso"];

// Calcular el total
let total = 0;
for (const item of compras) {
    const precio = productos.get(item);
    if (precio !== undefined) {
        console.log(`${item}: S/ ${precio.toFixed(2)}`);
        total += precio;
    } else {
        console.log(`${item}: producto no encontrado`);
    }
}

console.log(`Precio total: S/ ${total.toFixed(2)}`);
console.log("Precio total:", total);
