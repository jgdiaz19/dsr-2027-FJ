// API con defectos de autorización. Corrígela según contratos/seguridad.md. Aquí va tu código.
import Fastify, { type FastifyInstance, type FastifyReply, type FastifyRequest } from "fastify";
import type { Datos, Perfil, Persona } from "./datos.ts";
import type { Limitador } from "./limitador.ts";

export interface OpcionesApi {
  datos: Datos;
  /** Devuelve la persona del encabezado Authorization o lanza SinIdentidad. */
  identificar: (autorizacion: string | undefined) => Promise<Persona>;
  /** Título de un libro, null si no existe. Lanza un error si el catálogo no está disponible. */
  titulo: (isbn: string) => Promise<string | null>;
  limitador: Limitador;
}

function problema(respuesta: FastifyReply, status: number, title: string): FastifyReply {
  return respuesta
    .code(status)
    .type("application/problem+json")
    .send(JSON.stringify({ title, status }));
}

const idDeRuta = (peticion: FastifyRequest): number =>
  Number((peticion.params as { id: string }).id);

export function crearApi({ datos, identificar, titulo }: OpcionesApi): FastifyInstance {
  const api = Fastify();

  api.get("/prestamos/:id", async (peticion, respuesta) => {
    await identificar(peticion.headers.authorization);
    const prestamo = datos.prestamos.get(idDeRuta(peticion));
    if (!prestamo) return problema(respuesta, 404, "No existe el préstamo");
    return { ...prestamo, titulo: await titulo(prestamo.isbn), degradado: false };
  });

  api.patch("/perfil", async (peticion, respuesta) => {
    const persona = await identificar(peticion.headers.authorization);
    const perfil = datos.perfiles.get(persona.id);
    if (!perfil) return problema(respuesta, 404, "No existe el perfil");
    return Object.assign(perfil, peticion.body as Partial<Perfil>);
  });

  api.post("/multas/:id/condonacion", async (peticion, respuesta) => {
    await identificar(peticion.headers.authorization);
    const multa = datos.multas.get(idDeRuta(peticion));
    if (!multa) return problema(respuesta, 404, "No existe la multa");
    multa.condonada = true;
    return multa;
  });

  return api;
}
