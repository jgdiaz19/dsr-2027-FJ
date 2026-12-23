// Pasarela: recibe una petición, decide qué servicio la atiende y traduce la respuesta. Aquí va tu código.
import type { Configuracion, Peticion, Respuesta } from "./tipos.ts";

/** Atiende una petición según contratos/pasarela.md. Nunca lanza. */
export function atender(peticion: Peticion, configuracion: Configuracion): Promise<Respuesta> {
  throw new Error(`pendiente: ${peticion.metodo} ${peticion.ruta} (${configuracion.adeudos})`);
}
