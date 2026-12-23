// Pruebas de unidad: el servicio interno se sustituye por uno falso, así que no necesitan contenedores.
import { expect, it } from "vitest";
import { crearApi } from "./api.ts";
import type { Interno } from "./interno.ts";

const interno = (revisar: Interno["revisar"]): Interno => ({ revisar, cerrar: () => undefined });

it("informa que el servicio interno responde", async () => {
  const api = crearApi({
    interno: interno(() => Promise.resolve({ servicio: "interno" })),
    plazoMs: 1000,
  });
  const r = await api.inject("/v1/estado");
  expect(r.json()).toEqual({ api: "activa", interno: "activo", degradado: false });
});

it("responde 200 y lo indica cuando el servicio interno falla", async () => {
  const api = crearApi({
    interno: interno(() => Promise.reject(new Error("sin conexión"))),
    plazoMs: 1000,
  });
  const r = await api.inject("/v1/estado");
  expect(r.statusCode).toBe(200);
  expect(r.json()).toEqual({ api: "activa", interno: "sin respuesta", degradado: true });
});

it("llama al servicio interno con un plazo", async () => {
  let limite = new Date(0);
  const falso = interno((l) => {
    limite = l;
    return Promise.resolve({ servicio: "interno" });
  });
  await crearApi({ interno: falso, plazoMs: 1000 }).inject("/v1/estado");
  const falta = limite.getTime() - Date.now();
  expect(falta).toBeGreaterThan(0);
  expect(falta).toBeLessThanOrEqual(1000);
});
