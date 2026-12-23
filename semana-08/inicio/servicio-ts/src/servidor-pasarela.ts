// Publica la pasarela por HTTP. Viene dado.
import { createServer } from "node:http";
import { atender } from "./pasarela.ts";
import type { Configuracion } from "./tipos.ts";

const variable = (nombre: string, omision: string): string => process.env[nombre] ?? omision;
const configuracion: Configuracion = {
  adeudos: variable("ADEUDOS", "http://localhost:8090/adeudos"),
  catalogo: variable("CATALOGO", "http://localhost:3001"),
  credencial: { sistema: "pasarela", clave: variable("CLAVE", "clave-de-laboratorio") },
  esperaMs: Number(variable("ESPERA_MS", "2000")),
};

const servidor = createServer((peticion, respuesta) => {
  const id = peticion.headers["x-id-peticion"];
  const entrada = {
    metodo: peticion.method ?? "GET",
    ruta: peticion.url ?? "/",
    id: typeof id === "string" ? id : undefined,
  };
  void atender(entrada, configuracion).then(({ estado, encabezados, cuerpo }) => {
    console.log(encabezados["X-Id-Peticion"], entrada.metodo, entrada.ruta, estado);
    respuesta.writeHead(estado, encabezados).end(cuerpo);
  });
});

const puerto = Number(variable("PUERTO", "3000"));
servidor.listen(puerto, () => {
  console.log(`Pasarela en http://localhost:${String(puerto)}`);
});
process.on("SIGTERM", () => servidor.close());
