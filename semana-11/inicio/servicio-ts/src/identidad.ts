// Identifica a la persona por su token, según contratos/seguridad.md. Aquí va tu código.
import { decodeJwt } from "jose";
import type { Persona, Rol } from "./datos.ts";

export const EMISOR = "https://identidad.biblioteca.example";
export const AUDIENCIA = "api-prestamos";

/** La petición no demuestra quién la hace. */
export class SinIdentidad extends Error {}

/** Devuelve la persona del encabezado Authorization o lanza SinIdentidad. */
// eslint-disable-next-line @typescript-eslint/require-await -- quita esta línea al corregir la función
export async function identificar(
  autorizacion: string | undefined,
  secreto: Uint8Array,
): Promise<Persona> {
  if (!autorizacion || secreto.length === 0) throw new SinIdentidad();
  // Defecto: decodifica el token sin comprobar nada.
  const datos = decodeJwt(autorizacion.replace("Bearer ", ""));
  return { id: Number(datos.sub), rol: datos["rol"] as Rol };
}
