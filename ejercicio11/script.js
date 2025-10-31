// Autor: Geisel Pacheco
// Ejercicio 11: Objeto con propiedades y metodo para mostrar detalles

const auto = {
    marca: "Yaris",
    modelo: "Corolla",
    año: 2020,

    detalles() {
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.año}`);
    }
};

// Prueba
auto.detalles();
