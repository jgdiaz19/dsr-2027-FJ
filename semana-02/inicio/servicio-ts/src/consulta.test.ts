import { afterEach, describe, expect, it } from "vitest";
import { consultarSede, type Opciones } from "./consulta.ts";
import { levantarSede, type SedeFalsa } from "./sede-falsa.ts";

const opciones: Opciones = { esperaMs: 200, intentos: 3, pausaMs: 10 };
const abiertas: SedeFalsa[] = [];

afterEach(() => {
  for (const falsa of abiertas.splice(0)) falsa.cerrar();
});

describe("consultarSede", () => {
  // Este caso sirve de ejemplo y cuenta como el primero. Agrega los tuyos.
  it("devuelve los ejemplares que informa la sede", async () => {
    const norte = await levantarSede("norte", (_peticion, respuesta) => {
      respuesta.end(JSON.stringify({ disponibles: 2 }));
    });
    abiertas.push(norte);

    expect(await consultarSede(norte.sede, "978000000014", opciones)).toEqual({
      sede: "norte",
      estado: "consultada",
      disponibles: 2,
      intentos: 1,
    });
    expect(norte.recibidas).toEqual(["/libros/978000000014"]);
  });
});
