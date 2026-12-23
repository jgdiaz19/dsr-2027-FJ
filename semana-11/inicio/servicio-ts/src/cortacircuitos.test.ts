// Pruebas del cortacircuitos. El reloj se simula: ninguna prueba necesita esperar.
import { describe, expect, it } from "vitest";
import { Cortacircuitos } from "./cortacircuitos.ts";

describe("cortacircuitos", () => {
  // Este caso sirve de ejemplo y cuenta. Agrega los tuyos.
  it("cerrado, entrega el resultado de la llamada", async () => {
    const reloj = 0;
    const circuito = new Cortacircuitos({ fallas: 3, pausaMs: 1000, ahora: () => reloj });
    expect(await circuito.ejecutar(() => Promise.resolve("título"))).toBe("título");
    expect(circuito.estado).toBe("cerrado");
  });
});
