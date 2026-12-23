// Cuenta peticiones por clave en ventanas de tiempo fijas. Viene dado: tu API decide la clave.
export class Limitador {
  readonly #maximo: number;
  readonly #ventanaMs: number;
  readonly #ahora: () => number;
  readonly #cuentas = new Map<string, { inicio: number; usadas: number }>();

  constructor(maximo: number, ventanaMs: number, ahora: () => number = Date.now) {
    this.#maximo = maximo;
    this.#ventanaMs = ventanaMs;
    this.#ahora = ahora;
  }

  /** Segundos que se debe esperar, o 0 si la petición se admite. */
  consumir(clave: string): number {
    const ahora = this.#ahora();
    let cuenta = this.#cuentas.get(clave);
    if (!cuenta || ahora - cuenta.inicio >= this.#ventanaMs) {
      cuenta = { inicio: ahora, usadas: 0 };
      this.#cuentas.set(clave, cuenta);
    }
    if (cuenta.usadas >= this.#maximo) {
      return Math.max(1, Math.ceil((cuenta.inicio + this.#ventanaMs - ahora) / 1000));
    }
    cuenta.usadas++;
    return 0;
  }
}
