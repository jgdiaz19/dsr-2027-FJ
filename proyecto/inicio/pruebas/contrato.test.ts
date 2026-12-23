// Pruebas de contrato por la red. Antes levanta los contenedores con `npm run arriba`.
// Agrega al menos una prueba por operación del contrato, incluidos sus errores.
import { describe, expect, it } from "vitest";

const API = process.env["URL_API"] ?? "http://localhost:3000";
const AVISOS = process.env["URL_AVISOS"] ?? "http://localhost:3001";

describe("contrato de la API", () => {
  it("GET /v1/estado informa que el servicio interno responde", async () => {
    const r = await fetch(`${API}/v1/estado`);
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({ api: "activa", interno: "activo", degradado: false });
  });

  it("una ruta desconocida responde 404 con problem+json", async () => {
    const r = await fetch(`${API}/no-existe`);
    expect(r.status).toBe(404);
    expect(r.headers.get("content-type")).toMatch(/^application\/problem\+json/);
  });
});

describe("canal de avisos", () => {
  it("al conectarse envía el aviso «conectado»", async () => {
    const control = new AbortController();
    const r = await fetch(`${AVISOS}/v1/avisos`, { signal: control.signal });
    expect(r.headers.get("content-type")).toMatch(/^text\/event-stream/);
    const primero = await r.body?.getReader().read();
    expect(new TextDecoder().decode(primero?.value)).toContain("event: conectado");
    control.abort();
  });
});
