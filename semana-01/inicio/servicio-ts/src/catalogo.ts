// Catálogo de la sede Centro. Viene dado: no lo cambies.
export interface Libro {
  isbn: string;
  titulo: string;
  autor: string;
  ejemplares: number;
}

export const CATALOGO: readonly Libro[] = [
  {
    isbn: "9780307474728",
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    ejemplares: 4,
  },
  { isbn: "9786071604262", titulo: "Pedro Páramo", autor: "Juan Rulfo", ejemplares: 2 },
  {
    isbn: "9780307455314",
    titulo: "Los detectives salvajes",
    autor: "Roberto Bolaño",
    ejemplares: 1,
  },
];
