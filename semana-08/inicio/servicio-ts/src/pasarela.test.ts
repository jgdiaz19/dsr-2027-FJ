// Pruebas de la traducción y de la pasarela, con servicios falsos.
import { describe, expect, it } from "vitest";
import { leerRespuesta } from "./adeudos-soap.ts";
import { adeudo, multa } from "./ejemplos.ts";

describe("leerRespuesta", () => {
  // Este caso sirve de ejemplo y cuenta. Agrega los tuyos.
  it("traduce importes y fechas", () => {
    expect(leerRespuesta(adeudo("5.00", multa("M-1", "5.00")))).toMatchObject({
      total: 5,
      multas: [{ folio: "M-1", monto: 5, fecha: "2026-08-25" }],
    });
  });
});
