// 1. Arreglo de objetos
let productos = [
  { nombre:"Teclado mecánico", precio: 180000, disponible: true },
  { nombre:"Mouse inalámbrico", precio: 95000, disponible: true },
  { nombre:"Monitor 24\"", precio: 750000, disponible: false }
];
// 2. Recorrer y mostrar solo el nombre
for (let producto of productos) {
  console.log("Producto:", producto.nombre);
}