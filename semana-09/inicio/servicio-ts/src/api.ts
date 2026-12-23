// API de préstamos según contratos/prestamos.openapi.yaml. Aquí va tu código.
import Fastify, { type FastifyInstance } from "fastify";
import { etiqueta, type Almacen } from "./almacen.ts";

/** Construye la API. `ahora` se recibe para que las pruebas fijen la fecha. */
export function crearApi(almacen: Almacen, ahora: () => Date = () => new Date()): FastifyInstance {
  const api = Fastify();

  // Consulta de ejemplo: todavía no valida el id ni atiende If-None-Match.
  api.get("/prestamos/:id", async (peticion, respuesta) => {
    const { id } = peticion.params as { id: string };
    const prestamo = await almacen.buscar(Number(id));
    if (!prestamo) {
      return respuesta
        .code(404)
        .type("application/problem+json")
        .send(JSON.stringify({ title: "No existe el préstamo", status: 404 }));
    }
    return respuesta.header("ETag", etiqueta(prestamo)).send(prestamo);
  });

  api.post("/prestamos", () => {
    throw new Error(`pendiente: registrar un préstamo con fecha ${ahora().toISOString()}`);
  });

  return api;
}
