// Pruebas de DISP/1 por la red. Antes levanta el servicio: docker compose up -d --build --wait
import { afterEach, describe, expect, it } from "vitest";
import { Conexion } from "./conexion.ts";

const abiertas: Conexion[] = [];

async function abrir(): Promise<Conexion> {
  const nueva = await Conexion.abrir();
  abiertas.push(nueva);
  return nueva;
}

afterEach(() => {
  for (const una of abiertas.splice(0)) una.terminar();
});

describe("DISP/1", () => {
  // Este caso sirve de ejemplo y cuenta como el primero. Agrega los tuyos.
  it("informa los ejemplares disponibles", async () => {
    const cliente = await abrir();
    cliente.enviar("DISPONIBLE 978000000014\n");
    expect(await cliente.linea()).toBe("OK 2");
  });
});
