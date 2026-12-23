// La sede Centro pide préstamos a la sede Norte. Aquí va tu código.
import type { SedeGrpc, Solicitud } from "./sede-grpc.ts";

export interface Opciones {
  /** Plazo de cada intento. */
  plazoMs: number;
  /** Número total de intentos, contando el primero. */
  intentos: number;
  /** Pausa antes del segundo intento; se duplica antes de cada intento posterior. */
  pausaMs: number;
}

export type Motivo = "no-registrado" | "sin-ejemplares" | "solicitud-invalida";

export type Resultado =
  | { estado: "prestado"; folio: string; vence: string }
  | { estado: "rechazado"; motivo: Motivo }
  /** No se sabe si Norte registró el préstamo. */
  | { estado: "desconocido"; intentos: number };

/** Pide un préstamo. Reintenta solo lo que puede cambiar con el tiempo. Nunca lanza. */
export function pedirPrestamo(
  sede: SedeGrpc,
  solicitud: Solicitud,
  opciones: Opciones,
): Promise<Resultado> {
  throw new Error(
    `pendiente: pedir ${solicitud.isbn}, ${String(opciones.intentos)} intentos, ${typeof sede}`,
  );
}

/** Reúne el inventario de la sede: isbn → ejemplares. Si el flujo se interrumpe, lanza FallaGrpc. */
export function leerInventario(sede: SedeGrpc, plazoMs: number): Promise<Map<string, number>> {
  throw new Error(`pendiente: inventario en ${String(plazoMs)} ms, ${typeof sede}`);
}
