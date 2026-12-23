// Firma y verificación de avisos según contratos/avisos.md. Aquí va tu código.
import type { IncomingHttpHeaders } from "node:http";
import type { EncabezadosFirma } from "./aviso.ts";

export const TOLERANCIA_S = 300;

/** Encabezados para enviar `cuerpo`. `secretos` lleva dos valores mientras se cambia de secreto. */
export function firmar(
  id: string,
  cuerpo: string,
  secretos: string[],
  ahora: Date,
): EncabezadosFirma {
  throw new Error(
    `pendiente: firmar ${id}.${String(ahora.getTime())}.${cuerpo} con ${String(secretos.length)}`,
  );
}

/** Dice si el aviso es auténtico y reciente. Nunca lanza un error: ante la duda, responde false. */
export function verificar(
  encabezados: IncomingHttpHeaders,
  cuerpo: Buffer,
  secreto: string,
  ahora: Date,
): boolean {
  throw new Error(
    `pendiente: verificar ${String(cuerpo.length)} bytes de ${String(encabezados["webhook-id"])}, ${secreto}, ${ahora.toISOString()}`,
  );
}
