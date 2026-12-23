// Recibe avisos de otras sedes según contratos/avisos.md. Aquí va tu código.
import Fastify, { type FastifyInstance } from "fastify";
import type { Aviso } from "./aviso.ts";

export interface OpcionesReceptor {
  secreto: string;
  /** Aplica el aviso en esta sede. Si falla, el aviso debe poder repetirse. */
  procesar: (aviso: Aviso, id: string) => Promise<void>;
  ahora?: () => Date;
}

export function crearReceptor(opciones: OpcionesReceptor): FastifyInstance {
  const receptor = Fastify();

  // Entrega el cuerpo como bytes: la firma se calcula sobre lo que llegó, no sobre el objeto.
  receptor.addContentTypeParser("application/json", { parseAs: "buffer" }, (_, cuerpo, listo) => {
    listo(null, cuerpo);
  });

  receptor.post("/avisos", (peticion) => {
    const bytes = peticion.body as Buffer;
    throw new Error(`pendiente: ${String(bytes.length)} bytes, ${typeof opciones.procesar}`);
  });

  return receptor;
}
