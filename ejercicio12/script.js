// Autor: Geisel Pacheco
// Ejercicio 12: Funcion que cuenta cuantas veces aparece cada letra en un texto

function contarLetras(texto) {
    const contador = {};
    const letras = texto.toLowerCase();

    for (const letra of letras) {
        if (letra.match(/[a-z]/)) { // solo cuenta letras
            contador[letra] = (contador[letra] || 0) + 1;
        }
    }

    return contador;
}

// Prueba
const texto = "banana";
const resultado = contarLetras(texto);

console.log("Texto:", texto);
console.log("Conteo de letras:", resultado);

