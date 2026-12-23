// Dónde se guardan los préstamos. Viene dado: tu API usa la interfaz y no sabe si hay una base de datos.
import { createHash } from "node:crypto";

export interface Prestamo {
  id: number;
  ejemplar: string;
  titulo: string;
  usuario: number;
  prestado: Date;
  vence: Date;
  devuelto: Date | null;
}

export interface Filtro {
  usuario?: number | undefined;
  estado?: "abierto" | "devuelto" | undefined;
  /** Solo los préstamos con id menor que este. */
  antesDe?: number | undefined;
  limite: number;
}

/** Por qué no se registró un préstamo. */
export type Impedimento =
  "ejemplar-desconocido" | "usuario-desconocido" | "ejemplar-ocupado" | "limite-de-prestamos";

export interface Almacen {
  /** Préstamos por id descendente. */
  listar(filtro: Filtro): Promise<Prestamo[]>;
  buscar(id: number): Promise<Prestamo | undefined>;
  registrar(ejemplar: string, usuario: number, ahora: Date): Promise<Prestamo | Impedimento>;
  /** Cambia el vencimiento solo si el préstamo sigue igual que `leido`; si no, devuelve undefined. */
  renovar(leido: Prestamo, vence: Date): Promise<Prestamo | undefined>;
  /** Conserva la fecha original si ya estaba devuelto. */
  devolver(id: number, ahora: Date): Promise<Prestamo | undefined>;
}

export const DIAS_DE_PRESTAMO = 14;
export const MAXIMO_ABIERTOS = 3;

export const sumarDias = (fecha: Date, dias: number): Date =>
  new Date(fecha.getTime() + dias * 24 * 60 * 60 * 1000);

/** ETag del préstamo: cambia si cambia cualquiera de sus datos. */
export const etiqueta = (prestamo: Prestamo): string =>
  `"${createHash("sha256").update(JSON.stringify(prestamo)).digest("base64url").slice(0, 16)}"`;
