// Sede de mentira para tus pruebas. Viene dada: úsala, pero no la cambies.
import { createServer, type RequestListener } from "node:http";
import type { AddressInfo } from "node:net";
import type { Sede } from "./consulta.ts";

export interface SedeFalsa {
  sede: Sede;
  /** Rutas recibidas, en orden: sirve para contar los intentos. */
  recibidas: string[];
  cerrar: () => void;
}

/** Levanta un servidor local que contesta con la función indicada. Si no contesta, simula una sede muda. */
export async function levantarSede(nombre: string, contestar: RequestListener): Promise<SedeFalsa> {
  const recibidas: string[] = [];
  const servidor = createServer((req, res) => {
    recibidas.push(req.url ?? "");
    contestar(req, res);
  });
  await new Promise<void>((lista) => servidor.listen(0, "127.0.0.1", lista));
  const { port } = servidor.address() as AddressInfo;
  return {
    sede: { nombre, url: `http://127.0.0.1:${String(port)}` },
    recibidas,
    cerrar: () => {
      servidor.closeAllConnections();
      servidor.close();
    },
  };
}
