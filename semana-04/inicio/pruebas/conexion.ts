// Conexión TCP en crudo para tus pruebas. Viene dada: úsala, pero no la cambies.
import { connect, type Socket } from "node:net";

const [HOST = "localhost", PUERTO = "7070"] = (process.env["SERVIDOR"] ?? "localhost:7070").split(
  ":",
);

export class Conexion {
  readonly #socket: Socket;
  #recibido = "";
  #cerrada = false;

  private constructor(socket: Socket) {
    this.#socket = socket;
    socket.setEncoding("utf8");
    socket.on("data", (pedazo) => {
      this.#recibido += pedazo.toString();
    });
    socket.on("close", () => {
      this.#cerrada = true;
    });
    socket.on("error", () => undefined); // después de un error siempre llega «close»
  }

  static async abrir(): Promise<Conexion> {
    const socket = connect(Number(PUERTO), HOST);
    await new Promise<void>((lista, falla) => {
      socket.once("connect", lista);
      socket.once("error", falla);
    });
    socket.removeAllListeners("error");
    return new Conexion(socket);
  }

  /** Envía el texto tal cual: incluye tú el salto de línea. */
  enviar(texto: string): void {
    this.#socket.write(texto);
  }

  /** Siguiente línea recibida, sin su salto. Falla si no llega antes del límite. */
  async linea(limiteMs = 1500): Promise<string> {
    await this.#esperar(() => this.#recibido.includes("\n"), limiteMs, "no llegó una línea");
    const corte = this.#recibido.indexOf("\n");
    const linea = this.#recibido.slice(0, corte);
    this.#recibido = this.#recibido.slice(corte + 1);
    return linea;
  }

  /** Se cumple cuando el servidor cierra la conexión. */
  async cierre(limiteMs = 1500): Promise<void> {
    await this.#esperar(() => this.#cerrada, limiteMs, "el servidor no cerró la conexión");
  }

  terminar(): void {
    this.#socket.destroy();
  }

  async #esperar(listo: () => boolean, limiteMs: number, falla: string): Promise<void> {
    const fin = performance.now() + limiteMs;
    while (!listo()) {
      if (performance.now() > fin) throw new Error(`${falla} en ${String(limiteMs)} ms`);
      await new Promise((sigue) => setTimeout(sigue, 5));
    }
  }
}
