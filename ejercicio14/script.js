// Autor: Geisel Pacheco
// Ejercicio 14: Gestion de empleados por area y calculo de salario promedio

function gestionarEmpleados(empleados) {
    const mapaAreas = new Map();

    // Agrupar empleados por area
    for (const emp of empleados) {
        if (!mapaAreas.has(emp.area)) {
            mapaAreas.set(emp.area, { empleados: [], salarios: [] });
        }
        mapaAreas.get(emp.area).empleados.push(emp.nombre);
        mapaAreas.get(emp.area).salarios.push(emp.salario);
    }

    // Crear el objeto final con promedio por area
    const resultado = {};
    for (const [area, datos] of mapaAreas) {
        const promedio = datos.salarios.reduce((a, b) => a + b, 0) / datos.salarios.length;
        resultado[area] = {
            empleados: datos.empleados,
            promedio: Number(promedio.toFixed(2))
        };
    }

    return resultado;
}

// Prueba
const listaEmpleados = [
    { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
    { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
    { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
    { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
];

console.log(gestionarEmpleados(listaEmpleados));
