// Consulta de disponibilidad en varias sedes. Aquí va tu código.

export interface Sede {
  nombre: string;
  /** Dirección base, por ejemplo http://localhost:4001 */
  url: string;
}

export interface Opciones {
  /** Tiempo máximo de cada intento, con la lectura del cuerpo incluida. */
  esperaMs: number;
  /** Número total de intentos, contando el primero. */
  intentos: number;
  /** Pausa antes del segundo intento; se duplica antes de cada intento posterior. */
  pausaMs: number;
}

/** Por qué no se conoce la respuesta de una sede. */
export type Motivo = "tiempo" | "conexion" | "servidor" | "respuesta";

export type Resultado =
  | { sede: string; estado: "consultada"; disponibles: number; intentos: number }
  | { sede: string; estado: "sin-respuesta"; motivo: Motivo; intentos: number };

export interface Disponibilidad {
  isbn: string;
  /** Suma de los ejemplares de las sedes que respondieron. */
  disponibles: number;
  /** Verdadero solo si respondieron todas las sedes. */
  completa: boolean;
  sedes: Resultado[];
}

/** Pregunta a una sede. Nunca lanza: toda falla se expresa en el resultado. */
export function consultarSede(sede: Sede, isbn: string, opciones: Opciones): Promise<Resultado> {
  throw new Error(
    `pendiente: consultar ${isbn} en ${sede.nombre} (${String(opciones.esperaMs)} ms)`,
  );
}

/** Pregunta a todas las sedes a la vez y reúne lo que contesten, en el orden recibido. */
export function consultarRed(
  sedes: readonly Sede[],
  isbn: string,
  opciones: Opciones,
): Promise<Disponibilidad> {
  throw new Error(
    `pendiente: consultar ${isbn} en ${String(sedes.length)} sedes (${String(opciones.intentos)} intentos)`,
  );
}
