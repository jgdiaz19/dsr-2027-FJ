// Lista de sedes activas. No usa la red ni el reloj: recibe la hora como dato y por eso es fácil de probar.
import type { Anuncio } from "./anuncio.ts";

export interface SedeActiva {
  sede: string;
  direccion: string;
  puerto: number;
}

export class Directorio {
  readonly #vigenciaMs: number;

  constructor(vigenciaMs: number) {
    this.#vigenciaMs = vigenciaMs;
  }

  /** Aplica un anuncio llegado en el instante `ahora` (ms). Devuelve false si las reglas 3 o 4 lo descartan. */
  recibir(anuncio: Anuncio, direccion: string, ahora: number): boolean {
    throw new Error(`falta escribir recibir: ${anuncio.sede} ${direccion} ${String(ahora)}`);
  }

  /** Sedes activas en el instante `ahora`, ordenadas por nombre. */
  activas(ahora: number): SedeActiva[] {
    throw new Error(`falta escribir activas: ${String(ahora - this.#vigenciaMs)}`);
  }
}
