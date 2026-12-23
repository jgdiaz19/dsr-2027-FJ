// Formato SEDES/1 (contratos/sedes-1.md). codificar viene dada; decodificar es tuya.

export interface Anuncio {
  tipo: "AQUI" | "ADIOS";
  sede: string;
  puerto: number;
  arranque: number;
  secuencia: number;
}

export const MAXIMO_BYTES = 512;

export function codificar({ tipo, sede, puerto, arranque, secuencia }: Anuncio): Buffer {
  return Buffer.from(
    `SEDES/1 ${tipo} ${sede} ${String(puerto)} ${String(arranque)} ${String(secuencia)}`,
  );
}

/** Convierte un datagrama en anuncio. Si no cumple el formato devuelve undefined; nunca lanza. */
export function decodificar(datos: Buffer): Anuncio | undefined {
  // TODO: valida la longitud, el número de campos y cada valor.
  void datos;
  return undefined;
}
