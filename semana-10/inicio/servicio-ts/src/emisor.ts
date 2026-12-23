// Entrega avisos a otra sede y reintenta según contratos/avisos.md. Aquí va tu código.
import type { Aviso } from "./aviso.ts";

export interface OpcionesEmisor {
  url: string;
  secretos: string[];
  /** Milisegundos que se esperan antes de cada reintento. */
  esperas: number[];
  /** Plazo de cada intento, en milisegundos. */
  plazoMs: number;
  ahora?: () => Date;
}

export type Entrega =
  { resultado: "entregado"; intentos: number } | { resultado: "abandonado"; intentos: number };

/** Entrega el aviso con el id indicado. No lanza errores por fallas de la otra sede. */
export function entregar(id: string, aviso: Aviso, opciones: OpcionesEmisor): Promise<Entrega> {
  throw new Error(`pendiente: entregar ${id} (${aviso.type}) en ${opciones.url}`);
}
