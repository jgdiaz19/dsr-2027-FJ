// Un servicio HTTP de mentira para tus pruebas. Viene dado.
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";

export interface Recibida {
  metodo: string;
  ruta: string;
  encabezados: Record<string, string | string[] | undefined>;
  cuerpo: string;
}

export interface Contestacion {
  estado?: number;
  tipo?: string;
  cuerpo?: string;
  /** Codificación del cuerpo; el sistema de adeudos usa latin1. */
  codificacion?: BufferEncoding;
  esperaMs?: number;
}

export interface ServicioFalso {
  url: string;
  recibidas: Recibida[];
  cerrar: () => void;
}

/** Contesta siempre lo mismo y guarda lo que recibe. */
export async function levantar(contestacion: Contestacion): Promise<ServicioFalso> {
  const { estado = 200, tipo = "text/xml; charset=ISO-8859-1", cuerpo = "" } = contestacion;
  const recibidas: Recibida[] = [];
  const servidor = createServer((peticion, respuesta) => {
    let texto = "";
    peticion.setEncoding("utf8").on("data", (pedazo: string) => (texto += pedazo));
    peticion.on("end", () => {
      recibidas.push({
        metodo: peticion.method ?? "",
        ruta: peticion.url ?? "",
        encabezados: peticion.headers,
        cuerpo: texto,
      });
      setTimeout(() => {
        respuesta.writeHead(estado, { "Content-Type": tipo });
        respuesta.end(Buffer.from(cuerpo, contestacion.codificacion ?? "latin1"));
      }, contestacion.esperaMs ?? 0);
    });
  });
  await new Promise<void>((listo) => servidor.listen(0, "127.0.0.1", listo));
  const { port } = servidor.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${String(port)}`,
    recibidas,
    cerrar: () => {
      servidor.closeAllConnections();
      servidor.close();
    },
  };
}
