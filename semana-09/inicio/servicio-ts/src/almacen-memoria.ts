// Almacén en memoria para las pruebas. Viene dado.
import {
  DIAS_DE_PRESTAMO,
  etiqueta,
  MAXIMO_ABIERTOS,
  sumarDias,
  type Almacen,
  type Prestamo,
} from "./almacen.ts";

const TITULOS = new Map([
  ["E-001-1", "Fundamentos de Bases de Datos"],
  ["E-006-1", "Clean Code"],
  ["E-006-2", "Clean Code"],
  ["E-008-1", "Refactoring"],
  ["E-014-1", "Redes de computadoras"],
]);
const USUARIOS = 10;

export function almacenEnMemoria(): Almacen {
  const prestamos: Prestamo[] = [];
  const buscar = (id: number): Prestamo | undefined => prestamos.find((p) => p.id === id);
  const copia = (p: Prestamo | undefined): Prestamo | undefined => p && { ...p };
  return {
    listar: ({ usuario, estado, antesDe = Infinity, limite }) =>
      Promise.resolve(
        prestamos
          .filter((p) => usuario === undefined || p.usuario === usuario)
          .filter((p) => estado === undefined || (p.devuelto === null) === (estado === "abierto"))
          .filter((p) => p.id < antesDe)
          .sort((a, b) => b.id - a.id)
          .slice(0, limite)
          .map((p) => ({ ...p })),
      ),
    buscar: (id) => Promise.resolve(copia(buscar(id))),
    registrar: (ejemplar, usuario, ahora) => {
      const titulo = TITULOS.get(ejemplar);
      if (titulo === undefined) return Promise.resolve("ejemplar-desconocido");
      if (usuario > USUARIOS) return Promise.resolve("usuario-desconocido");
      const abiertos = prestamos.filter((p) => p.devuelto === null);
      if (abiertos.some((p) => p.ejemplar === ejemplar)) return Promise.resolve("ejemplar-ocupado");
      if (abiertos.filter((p) => p.usuario === usuario).length >= MAXIMO_ABIERTOS) {
        return Promise.resolve("limite-de-prestamos");
      }
      const nuevo: Prestamo = {
        id: prestamos.length + 1,
        ejemplar,
        titulo,
        usuario,
        prestado: ahora,
        vence: sumarDias(ahora, DIAS_DE_PRESTAMO),
        devuelto: null,
      };
      prestamos.push(nuevo);
      return Promise.resolve({ ...nuevo });
    },
    renovar: (leido, vence) => {
      const actual = buscar(leido.id);
      if (!actual || etiqueta(actual) !== etiqueta(leido)) return Promise.resolve(undefined);
      actual.vence = vence;
      return Promise.resolve({ ...actual });
    },
    devolver: (id, ahora) => {
      const actual = buscar(id);
      if (actual) actual.devuelto ??= ahora;
      return Promise.resolve(copia(actual));
    },
  };
}
