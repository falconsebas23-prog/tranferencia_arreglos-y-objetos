// 1. Arreglo inicial
let aprendices = [
  "Ana Torres",
  "Luis Gómez",
  "María Pérez",
  "Carlos Ruiz",
  "Sofía Castro"
];

// 2. Agregar al final
aprendices.push("Diego Mora");

// 3. Eliminar el primero
aprendices.shift();

// ── for tradicional ──
for (let i = 0; i < aprendices.length; i++) {
  console.log(aprendices[i]);
}

// ── for...of ──
for (let nombre of aprendices) {
  console.log(nombre);
}

// 4. Total registrados
console.log("Total:", aprendices.length);