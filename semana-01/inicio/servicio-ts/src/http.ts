// Práctica 1. Aquí va tu código: HTTP/1.1 escrito a mano, sin node:http ni otras bibliotecas.
import type { Libro } from "./catalogo.ts";

export interface Peticion {
  metodo: string;
  ruta: string; // tal como llegó, por ejemplo /libros?orden=titulo
  version: string; // HTTP/1.1 o HTTP/1.0
  encabezados: Map<string, string>; // nombres en minúsculas
  cuerpo: string;
}

export interface Respuesta {
  estado: number;
  encabezados: Record<string, string>;
  cuerpo: string;
}

/** La petición no cumple el formato de HTTP. El servidor la responde con 400. */
export class PeticionInvalida extends Error {}

/** Convierte el texto que llegó por el socket en una petición, o lanza PeticionInvalida. */
export function analizarPeticion(texto: string): Peticion {
  throw new Error(`Falta implementar analizarPeticion (${String(texto.length)} caracteres)`);
}

/** Decide la respuesta para una petición bien formada. */
export function atender(catalogo: readonly Libro[], peticion: Peticion): Respuesta {
  throw new Error(
    `Falta implementar atender (${String(catalogo.length)} libros, ${peticion.ruta})`,
  );
}

/** Convierte la respuesta en el texto exacto que viaja por el socket. */
export function serializarRespuesta(respuesta: Respuesta): string {
  throw new Error(`Falta implementar serializarRespuesta (${String(respuesta.estado)})`);
}
