// API pública según contratos/api.openapi.yaml. Agrega aquí las rutas de tu contrato.
import Fastify, { type FastifyInstance, type FastifyReply } from "fastify";
import type { Interno } from "./interno.ts";

export interface Opciones {
  interno: Interno;
  /** Plazo de cada llamada al servicio interno, en milisegundos. */
  plazoMs: number;
}

/** Errores con el formato estándar de RFC 9457. */
export function problema(respuesta: FastifyReply, estado: number, titulo: string): FastifyReply {
  return respuesta
    .code(estado)
    .type("application/problem+json")
    .send(JSON.stringify({ title: titulo, status: estado }));
}

export function crearApi({ interno, plazoMs }: Opciones): FastifyInstance {
  const api = Fastify();
  api.setNotFoundHandler((_, respuesta) => problema(respuesta, 404, "No existe el recurso"));
  api.setErrorHandler((error: { statusCode?: number }, _, respuesta) => {
    const estado = error.statusCode ?? 500;
    if (estado >= 500) console.error(error);
    return problema(respuesta, estado, estado < 500 ? "Petición inválida" : "Error interno");
  });

  // La usa Docker. No consulta a nadie: si falla el servicio interno, la API sigue sana.
  api.get("/salud", () => ({ estado: "activa" }));

  api.get("/v1/estado", async () => {
    try {
      await interno.revisar(new Date(Date.now() + plazoMs));
      return { api: "activa", interno: "activo", degradado: false };
    } catch {
      return { api: "activa", interno: "sin respuesta", degradado: true };
    }
  });

  return api;
}
