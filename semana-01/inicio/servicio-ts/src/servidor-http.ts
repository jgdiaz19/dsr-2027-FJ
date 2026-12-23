// Une tu código con un socket TCP. Viene dado: léelo, pero no lo cambies.
// Uso, desde la carpeta servicio-ts:  node src/servidor-http.ts
import { createServer, type Socket } from "node:net";
import { CATALOGO } from "./catalogo.ts";
import {
  analizarPeticion,
  atender,
  PeticionInvalida,
  serializarRespuesta,
  type Respuesta,
} from "./http.ts";

const PUERTO = Number(process.env.PUERTO ?? "8080");
const MAXIMO = 8 * 1024; // bytes que se aceptan de encabezados

function falla(estado: number, error: string): Respuesta {
  return {
    estado,
    encabezados: { "Content-Type": "application/json; charset=utf-8" },
    cuerpo: JSON.stringify({ error }),
  };
}

function responder(texto: string): Respuesta {
  try {
    return atender(CATALOGO, analizarPeticion(texto));
  } catch (error) {
    if (error instanceof PeticionInvalida) return falla(400, error.message);
    console.error(error);
    return falla(500, "error interno");
  }
}

function conversar(socket: Socket): void {
  let recibido = "";
  let contestada = false;
  const contestar = (respuesta: Respuesta): void => {
    contestada = true;
    console.log(`${recibido.split("\r\n", 1)[0] ?? ""} -> ${String(respuesta.estado)}`);
    socket.end(serializarRespuesta(respuesta));
  };

  socket.setEncoding("utf8");
  socket.setTimeout(5000, () => socket.destroy()); // nadie retiene la conexión sin hablar
  socket.on("error", () => socket.destroy());
  // TCP entrega un flujo de bytes: una petición puede llegar en varios pedazos.
  socket.on("data", (pedazo) => {
    if (contestada) return;
    recibido += pedazo.toString();
    if (recibido.includes("\r\n\r\n")) contestar(responder(recibido));
    else if (Buffer.byteLength(recibido) > MAXIMO) {
      contestar(falla(431, "encabezados demasiado grandes"));
    }
  });
}

createServer(conversar).listen(PUERTO, () => {
  console.log(`Catálogo de la sede Centro en http://localhost:${String(PUERTO)}`);
});
