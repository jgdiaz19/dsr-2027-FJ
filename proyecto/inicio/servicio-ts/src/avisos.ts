// Canal de avisos por SSE según contratos/avisos.md.
import type { ServerResponse } from "node:http";
import Fastify, { type FastifyInstance } from "fastify";

export interface CanalAvisos {
  servidor: FastifyInstance;
  /** Envía un aviso a todas las conexiones abiertas. */
  publicar(tipo: string, datos: unknown): void;
}

export function crearAvisos(): CanalAvisos {
  const conexiones = new Set<ServerResponse>();
  const servidor = Fastify({ forceCloseConnections: true });

  const enviar = (salida: ServerResponse, tipo: string, datos: unknown): void => {
    salida.write(`event: ${tipo}\ndata: ${JSON.stringify(datos)}\n\n`);
  };

  servidor.get("/salud", () => ({ estado: "activa" }));

  // Todavía no comprueba quién se conecta: hazlo antes de enviar datos de una persona.
  servidor.get("/v1/avisos", (peticion, respuesta) => {
    respuesta.hijack();
    const salida = respuesta.raw;
    salida.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-store" });
    enviar(salida, "conectado", {});
    conexiones.add(salida);
    peticion.raw.on("close", () => conexiones.delete(salida));
  });

  return {
    servidor,
    publicar: (tipo, datos) => {
      for (const salida of conexiones) enviar(salida, tipo, datos);
    },
  };
}
