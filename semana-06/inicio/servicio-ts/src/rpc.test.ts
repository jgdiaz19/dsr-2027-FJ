// Pruebas de los dos resguardos. No necesitan red: el transporte es una función.
import { describe, expect, it } from "vitest";
import { crearProcedimientos } from "./procedimientos.ts";
import { atender } from "./rpc-servidor.ts";

/** Envía un mensaje al servidor y devuelve su respuesta como objeto. */
async function enviar(mensaje: unknown): Promise<unknown> {
  const texto = await atender(JSON.stringify(mensaje), crearProcedimientos());
  return texto === undefined ? undefined : JSON.parse(texto);
}

describe("atender", () => {
  // Este caso sirve de ejemplo y cuenta como el primero. Agrega los tuyos.
  it("ejecuta el procedimiento y repite el id", async () => {
    const params = { isbn: "978000000014" };
    expect(
      await enviar({ jsonrpc: "2.0", id: 7, method: "ejemplares.disponibles", params }),
    ).toEqual({ jsonrpc: "2.0", id: 7, result: { disponibles: 2 } });
  });
});
