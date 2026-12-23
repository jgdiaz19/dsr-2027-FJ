// Cliente de DISP/1 para la sede Centro. Aquí va tu código.

export interface Destino {
  host: string;
  puerto: number;
  /** Tiempo máximo para conectar y para cada respuesta. */
  esperaMs: number;
}

/** El servidor respondió «ERROR <codigo> ...» o algo que no cumple el protocolo (código 0). */
export class ErrorProtocolo extends Error {
  readonly codigo: number;

  constructor(codigo: number, mensaje: string) {
    super(mensaje);
    this.name = "ErrorProtocolo";
    this.codigo = codigo;
  }
}

/** No hubo respuesta a tiempo o se perdió la conexión: no se sabe si el servidor recibió la petición. */
export class SinRespuesta extends Error {
  override readonly name = "SinRespuesta";
}

export interface Cliente {
  /** Ejemplares disponibles, o undefined si la sede no tiene registrado el libro (404). */
  disponible(isbn: string): Promise<number | undefined>;
  /** Todos los libros registrados y sus ejemplares. */
  listar(): Promise<Map<string, number>>;
  /** Se despide con ADIOS y cierra la conexión. */
  cerrar(): Promise<void>;
}

/**
 * Abre una conexión, se presenta con «HOLA centro» y comprueba que la respuesta empiece con
 * «OK DISP/1»; si no, cierra y lanza ErrorProtocolo. Las peticiones simultáneas comparten el socket y
 * cada una recibe su propia respuesta.
 */
export function conectar(destino: Destino): Promise<Cliente> {
  throw new Error(`pendiente: conectar con ${destino.host}:${String(destino.puerto)}`);
}
