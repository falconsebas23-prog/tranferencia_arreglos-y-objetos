// 1. Arreglo con seis notas
let notas = [3.5, 4.2, 2.8, 5.0, 3.9, 4.6];

// 2. Variables acumuladoras
let suma = 0;

// 3. Recorrer con for y acumular
for (let i = 0; i < notas.length; i++) {
  console.log("Nota [" + i + "]: " + notas[i]);
  suma = suma + notas[i];
}

// 4. Calcular promedio
let promedio = suma / notas.length;

console.log("Suma total : " + suma);
console.log("Promedio   : " + promedio.toFixed(2));