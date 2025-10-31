// Autor: Geisel Pacheco
// Ejercicio 13: Funcion que combina dos catalogos manteniendo el precio mas bajo y dos decimales

function combinarCatalogos(tiendaA, tiendaB) {
    const combinado = { ...tiendaA };

    for (const producto in tiendaB) {
        if (combinado.hasOwnProperty(producto)) {
            // Si ya existe, se queda el precio mas bajo
            combinado[producto] = Math.min(combinado[producto], tiendaB[producto]);
        } else {
            // Si no existe, se agrega
            combinado[producto] = tiendaB[producto];
        }
    }

    // Redondear todos los precios a dos decimales
    for (const producto in combinado) {
        combinado[producto] = Number(combinado[producto].toFixed(2));
    }

    return combinado;
}

// Prueba
const tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
const tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };

const catalogoFinal = combinarCatalogos(tiendaA, tiendaB);

console.log("Catalogo combinado:", catalogoFinal);

