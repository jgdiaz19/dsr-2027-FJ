// Publica tu resguardo en POST /rpc. Viene dado.
import { createServer } from "node:http";
import { crearProcedimientos } from "./procedimientos.ts";
import { atender } from "./rpc-servidor.ts";

const LIMITE = 64 * 1024;
const puerto = Number(process.env["PUERTO"] ?? 3000);
const procedimientos = crearProcedimientos();

const servidor = createServer((peticion, respuesta) => {
  if (peticion.url !== "/rpc" || peticion.method !== "POST") {
    respuesta.writeHead(404).end();
    return;
  }
  const pedazos: Buffer[] = [];
  let bytes = 0;
  peticion.on("data", (pedazo: Buffer) => {
    bytes += pedazo.length;
    if (bytes > LIMITE) respuesta.writeHead(413, { Connection: "close" }).end();
    else pedazos.push(pedazo);
  });
  peticion.on("end", () => {
    if (bytes > LIMITE) return;
    void atender(Buffer.concat(pedazos).toString("utf8"), procedimientos).then(
      (texto) => {
        if (texto === undefined) respuesta.writeHead(204).end();
        else respuesta.writeHead(200, { "Content-Type": "application/json" }).end(texto);
      },
      (falla: unknown) => {
        console.error("atender no debe lanzar errores:", falla);
        respuesta.writeHead(500).end();
      },
    );
  });
});

servidor.listen(puerto, () => {
  console.log(`Sede Norte atiende JSON-RPC en http://localhost:${String(puerto)}/rpc`);
});
process.on("SIGTERM", () => servidor.close());
