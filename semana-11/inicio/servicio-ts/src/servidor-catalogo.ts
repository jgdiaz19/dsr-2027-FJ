// Catálogo de laboratorio. Viene dado. Cambia su comportamiento con: curl -X POST localhost:3001/modo/lento
import { createServer } from "node:http";
import { setTimeout as esperar } from "node:timers/promises";

const LIBROS = new Map([
  ["978000000006", "Clean Code"],
  ["978000000014", "Redes de computadoras"],
]);
let modo = "normal";
let consultas = 0;

createServer((peticion, respuesta) => {
  const [, ruta, valor = ""] = (peticion.url ?? "").split("/");
  const responder = (estado: number, datos: object): void => {
    respuesta.writeHead(estado, { "Content-Type": "application/json" }).end(JSON.stringify(datos));
  };
  if (ruta === "modo") {
    if (peticion.method === "POST") modo = valor;
    responder(200, { modo, consultas });
    return;
  }
  consultas++;
  void esperar(modo === "lento" ? 3000 : 5).then(() => {
    const titulo = LIBROS.get(valor);
    if (modo === "falla") responder(503, {});
    else if (titulo === undefined) responder(404, {});
    else responder(200, { titulo });
  });
}).listen(Number(process.env["PUERTO"] ?? 3001), () => {
  console.log("catálogo en marcha");
});
process.on("SIGTERM", () => process.exit(0));
