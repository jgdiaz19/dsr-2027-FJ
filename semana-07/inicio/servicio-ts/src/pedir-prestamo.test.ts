// Pruebas del cliente, con una sede falsa en lugar de la red.
import { status } from "@grpc/grpc-js";
import { describe, expect, it } from "vitest";
import { pedirPrestamo } from "./pedir-prestamo.ts";
import { sedeFalsa } from "./sede-falsa.ts";

const solicitud = { idSolicitud: "s-1", isbn: "978000000014", matricula: "S24000001" };
const opciones = { plazoMs: 200, intentos: 3, pausaMs: 5 };

describe("pedirPrestamo", () => {
  // Este caso sirve de ejemplo y cuenta. Agrega los tuyos.
  it("no reintenta si no quedan ejemplares", async () => {
    const norte = sedeFalsa([status.FAILED_PRECONDITION]);
    expect(await pedirPrestamo(norte, solicitud, opciones)).toEqual({
      estado: "rechazado",
      motivo: "sin-ejemplares",
    });
    expect(norte.recibidas).toHaveLength(1);
  });
});
