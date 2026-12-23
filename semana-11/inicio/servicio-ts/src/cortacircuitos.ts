// Cortacircuitos según contratos/seguridad.md. Aquí va tu código.
export type Estado = "cerrado" | "abierto" | "semiabierto";

/** La llamada no se hizo porque el circuito está abierto. */
export class CircuitoAbierto extends Error {}

export interface OpcionesCortacircuitos {
  /** Fallas consecutivas que abren el circuito. */
  fallas: number;
  pausaMs: number;
  ahora?: () => number;
}

export class Cortacircuitos {
  readonly #opciones: OpcionesCortacircuitos;

  constructor(opciones: OpcionesCortacircuitos) {
    this.#opciones = opciones;
  }

  get estado(): Estado {
    return this.#opciones.fallas > 0 ? "cerrado" : "abierto";
  }

  /** Defecto: siempre llama, aunque la otra parte lleve horas sin responder. */
  ejecutar<T>(operacion: () => Promise<T>): Promise<T> {
    return operacion();
  }
}
