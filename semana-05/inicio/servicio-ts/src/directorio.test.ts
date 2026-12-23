import { describe, expect, it } from "vitest";
import { decodificar, type Anuncio } from "./anuncio.ts";
import { Directorio } from "./directorio.ts";

const VIGENCIA = 3500;

function aqui(cambios: Partial<Anuncio> = {}): Anuncio {
  return { tipo: "AQUI", sede: "norte", puerto: 7070, arranque: 100, secuencia: 1, ...cambios };
}

describe("decodificar", () => {
  it("lee un anuncio válido", () => {
    expect(decodificar(Buffer.from("SEDES/1 AQUI norte 7070 100 1"))).toEqual(aqui());
  });
});

describe("Directorio", () => {
  it("registra una sede con la dirección de origen", () => {
    const directorio = new Directorio(VIGENCIA);
    expect(directorio.recibir(aqui(), "10.0.0.5", 0)).toBe(true);
    expect(directorio.activas(0)).toEqual([{ sede: "norte", direccion: "10.0.0.5", puerto: 7070 }]);
  });

  // Agrega aquí tus casos (al menos 8 en total). Piensa en cada regla de contratos/sedes-1.md:
  // ¿qué prueba fallaría si alguien la olvidara?
});
