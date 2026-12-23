// Resguardo del servidor (skeleton): convierte un texto en llamadas y su resultado en texto. Aquí va tu código.
import type { Procedimientos } from "./rpc.ts";

/**
 * Atiende un mensaje de JSON-RPC 2.0 y devuelve el texto de la respuesta, o undefined si no hay nada que
 * responder. Nunca lanza: toda falla se expresa como un error del protocolo.
 */
export function atender(
  texto: string,
  procedimientos: Procedimientos,
): Promise<string | undefined> {
  throw new Error(`pendiente: atender ${texto} con ${String(procedimientos.size)} procedimientos`);
}
