// Creamos un arreglo con nombres repetidos
const nombres = ["Ana", "Luis", "Pedro", "Ana", "María", "Pedro"];

// Creamos un Set a partir del arreglo
const nombresUnicos = new Set(nombres);

// Mostramos el resultado
console.log(nombres);
console.log(nombresUnicos); // { 'Ana', 'Luis', 'Pedro', 'María' }

// Si queremos volver a tenerlo como arreglo, nos lo permite javascript
const listaSinDuplicados = [...nombresUnicos];
console.log(listaSinDuplicados); // ['Ana', 'Luis', 'Pedro', 'María']
