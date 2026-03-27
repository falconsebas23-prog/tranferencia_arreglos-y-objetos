// 1. Arreglo con edades de cinco personas
let edades = [15, 22, 17, 30, 18];

// 2. Recorrer con for...of y filtrar
for (let edad of edades) {
  if (edad >= 18) {
    console.log("Mayor de edad: " +edad);
  } else {
    console.log("Menor de edad: " +edad+ " (omitido)");
  }
}