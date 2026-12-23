// Resguardo del cliente (stub): convierte una llamada en un mensaje y la respuesta en un valor. Aquí va tu código.
import type { Transporte } from "./rpc.ts";

export interface OpcionesCliente {
  /** Tiempo máximo de cada llamada. */
  esperaMs: number;
}

export class ClienteRpc {
  readonly #enviar: Transporte;
  readonly #opciones: OpcionesCliente;

  constructor(enviar: Transporte, opciones: OpcionesCliente) {
    this.#enviar = enviar;
    this.#opciones = opciones;
  }

  /** Llamada síncrona: espera el resultado. Lanza ErrorRpc o SinRespuesta. */
  llamar(metodo: string, params: unknown): Promise<unknown> {
    throw new Error(
      `pendiente: llamar ${metodo} ${JSON.stringify(params)} ${String(this.#opciones.esperaMs)} ${typeof this.#enviar}`,
    );
  }

  /** Notificación: se envía sin id y no tiene resultado. */
  avisar(metodo: string, params: unknown): Promise<void> {
    throw new Error(`pendiente: avisar ${metodo} ${JSON.stringify(params)}`);
  }
}

/** Lo que otra parte del programa ve: una sede como si fuera local. */
export interface Sede {
  /** Ejemplares disponibles, o undefined si el libro no está registrado (error 1001). */
  disponibles(isbn: string): Promise<number | undefined>;
  /** Folio del préstamo. */
  prestar(isbn: string, matricula: string): Promise<string>;
}

/** Construye la sede remota sobre el cliente. Comprueba la forma de cada resultado antes de usarlo. */
export function sedeRemota(cliente: ClienteRpc): Sede {
  throw new Error(`pendiente: sede remota con ${cliente.constructor.name}`);
}
