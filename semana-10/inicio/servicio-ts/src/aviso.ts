// Tipos del aviso y su validación. Viene dado.
import { z } from "zod";

export const Aviso = z.object({
  type: z.literal("ejemplar.disponible"),
  timestamp: z.iso.datetime(),
  data: z.object({ ejemplar: z.string(), isbn: z.string(), sede: z.string() }),
});
export type Aviso = z.infer<typeof Aviso>;

/** Los tres encabezados de Standard Webhooks. */
export type EncabezadosFirma = Record<
  "webhook-id" | "webhook-timestamp" | "webhook-signature",
  string
>;
