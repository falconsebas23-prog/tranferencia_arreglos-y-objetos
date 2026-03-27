// 1. Arreglo inicial
let frutas = ["Manzana", "Pera", "Uva"];

// 2. Agregar "Banano" al inicio
frutas.unshift("Banano");

// 3. Retirar el último elemento
frutas.pop();

// 4. Mostrar arreglo final
console.log("Arreglo final:", frutas);

// 5. Recorrer con for...of
for (let fruta of frutas) {
  console.log(fruta);
}