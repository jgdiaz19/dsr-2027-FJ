// Pruebas de identidad y autorización.
import { describe, expect, it } from "vitest";
import { crearApi } from "./api.ts";
import { crearDatos, type Persona } from "./datos.ts";
import { Limitador } from "./limitador.ts";

const PERSONA_1: Persona = { id: 1, rol: "estudiante" };

// La identidad se sustituye por una persona fija: aquí se prueba qué puede hacer, no quién es.
const apiPara = (persona: Persona) =>
  crearApi({
    datos: crearDatos(),
    identificar: () => Promise.resolve(persona),
    titulo: () => Promise.resolve("Redes de computadoras"),
    limitador: new Limitador(100, 1000),
  });

describe("autorización", () => {
  // Este caso sirve de ejemplo y cuenta. Agrega los tuyos.
  it("cada persona consulta sus préstamos", async () => {
    const r = await apiPara(PERSONA_1).inject({ method: "GET", url: "/prestamos/1" });
    expect(r.json()).toMatchObject({ persona: 1, titulo: "Redes de computadoras" });
  });
});
