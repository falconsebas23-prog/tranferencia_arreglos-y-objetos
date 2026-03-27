// Punto A
let coloresFavoritos = ["Azul", "Verde", "Rojo", "Negro"];
console.log("a. Colores favoritos");
for (let color of coloresFavoritos) {
  console.log(color);
}
// PUnto B
let estudiante = {
  nombre: "Santiago Orozco",
  edad: 17,
  programa: "Programador de Software",
  ficha: "3315656"
};
console.log("b. Aprendiz ");
for (let [clave, valor] of Object.entries(estudiante)) {
  console.log(clave + ": " + valor);
}
// Punto C
let precios = [35000, 42000, 28000, 51000, 38000];
console.log("c. Precios camisetas ");
for (let precio of precios) {
  console.log("Precio: $" + precio);
}
// Punto D
let computador = {
  marca: "Lenovo",
  procesador: "Intel Core i7",
  ram: "16 GB",
  almacenamiento: "512 GB SSD",
  precio: 3200000
};
console.log("d. Computador ");
for (let [clave, valor] of Object.entries(computador)) {
  console.log(clave + ": " + valor);
}