// 1. Crear el objeto libro
let libro={
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  paginas: 471,
  genero: "Realismo mágico"
};
// 2. Mensaje descriptivo con template literals
console.log(
  "El libro '" +libro.titulo+ "' del autor " +
  libro.autor + ", con " +libro.paginas+
  " páginas, pertenece al género " +
  libro.genero + "."
);
// También con template literal (backticks)
console.log(
  "El libro", libro.titulo, "del autor", libro.autor,
  "con", libro.paginas, "páginas",
  "pertenece al género", libro.genero + "."
);