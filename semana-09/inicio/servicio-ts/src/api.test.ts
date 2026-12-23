// Pruebas de la API. inject() envía la petición sin abrir un puerto.
import { describe, expect, it } from "vitest";
import { almacenEnMemoria } from "./almacen-memoria.ts";
import { crearApi } from "./api.ts";

const HOY = new Date("2027-04-27T15:00:00Z");

describe("API de préstamos", () => {
  // Este caso sirve de ejemplo y cuenta. Agrega los tuyos.
  it("responde 404 con el formato de problema", async () => {
    const api = crearApi(almacenEnMemoria(), () => HOY);
    const r = await api.inject({ method: "GET", url: "/prestamos/99" });
    expect(r.statusCode).toBe(404);
    expect(r.headers["content-type"]).toContain("application/problem+json");
  });
});
