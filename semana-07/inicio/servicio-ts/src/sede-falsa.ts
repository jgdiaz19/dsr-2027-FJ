// Una sede en memoria para tus pruebas del cliente. Viene dada.
import { FallaGrpc, type Disponibilidad, type SedeGrpc, type Solicitud } from "./sede-grpc.ts";
import type { status } from "@grpc/grpc-js";

export interface SedeFalsa extends SedeGrpc {
  /** Lo que recibió en cada intento, en orden. */
  readonly recibidas: { solicitud: Solicitud; limite: Date }[];
}

/**
 * Contesta cada intento con el siguiente guion: un código de falla o un folio.
 * Cuando se acaban, repite el último.
 */
export function sedeFalsa(guion: (status | string)[], libros: Disponibilidad[] = []): SedeFalsa {
  const recibidas: SedeFalsa["recibidas"] = [];
  return {
    recibidas,
    prestar: (solicitud, limite) => {
      const paso = guion[Math.min(recibidas.length, guion.length - 1)] ?? "N-1";
      recibidas.push({ solicitud, limite });
      return typeof paso === "string"
        ? Promise.resolve({ folio: paso, vence: "2027-04-27" })
        : Promise.reject(new FallaGrpc(paso, "falla de prueba"));
    },
    async *listarInventario() {
      for (const libro of libros) yield await Promise.resolve(libro);
    },
    cerrar: () => undefined,
  };
}
