// 1. Objeto personal — termo
let termo = {
  marca: "Hydro Flask",
  color: "Verde oliva",
  capacidad: "946 ml",
  material: "Acero inoxidable",
  temperatura: "24 horas frío / 12 caliente"
};
// 2. Recorrer con for...of + Object.entries()
for (let [clave, valor] of Object.entries(termo)) {
  console.log(clave+ ":" +valor);
}