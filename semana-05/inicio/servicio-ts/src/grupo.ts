// Participación en un grupo multicast con node:dgram.
import type { RemoteInfo } from "node:dgram";

export interface Grupo {
  /** Envía un datagrama a todos los miembros del grupo. */
  enviar(datos: Buffer): Promise<void>;
  /** Deja el grupo y libera el puerto. */
  cerrar(): Promise<void>;
}

/**
 * Abre un socket UDP en `puerto`, se une al grupo `direccion` y llama a `alRecibir` con cada datagrama.
 * Varios procesos de la misma máquina pueden usar el mismo puerto (reuseAddr) y el emisor también recibe
 * sus propios anuncios. Los anuncios no salen de la red local (TTL de 1).
 */
export function unirse(
  direccion: string,
  puerto: number,
  alRecibir: (datos: Buffer, origen: RemoteInfo) => void,
): Promise<Grupo> {
  void alRecibir;
  return Promise.reject(new Error(`falta unirse a ${direccion}:${String(puerto)}`));
}
