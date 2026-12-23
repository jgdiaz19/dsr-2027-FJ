import { describe, expect, it } from "vitest";
import { analizarPeticion } from "./http.ts";

// Un ejemplo para empezar. Agrega las tuyas: un it por caso.
describe("analizarPeticion", () => {
  it("lee el método, la ruta y la versión", () => {
    const peticion = analizarPeticion("GET /salud HTTP/1.1\r\nHost: localhost\r\n\r\n");
    expect(peticion.metodo).toBe("GET");
    expect(peticion.ruta).toBe("/salud");
    expect(peticion.version).toBe("HTTP/1.1");
  });
});
