// Publica tu consulta por HTTP. Viene dado: léelo, pero no lo cambies.
// Uso, desde la carpeta servicio-ts:  node src/servidor-consulta.ts
import { createServer, type ServerResponse } from "node:http";
import { consultarRed, type Opciones, type Sede } from "./consulta.ts";

const PUERTO = Number(process.env["PUERTO"] ?? "3000");
const SEDES: Sede[] = (
  process.env["SEDES"] ??
  "norte=http://localhost:4001,sur=http://localhost:4002,oriente=http://localhost:4003"
)
  .split(",")
  .map((par) => {
    const [nombre = "", url = ""] = par.split("=");
    return { nombre, url };
  });
const OPCIONES: Opciones = {
  esperaMs: Number(process.env["ESPERA_MS"] ?? "500"),
  intentos: Number(process.env["INTENTOS"] ?? "3"),
  pausaMs: Number(process.env["PAUSA_MS"] ?? "100"),
};

function enviar(res: ServerResponse, estado: number, dato: unknown): void {
  res.writeHead(estado, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(dato));
}

async function atender(ruta: string, res: ServerResponse): Promise<void> {
  const isbn = /^\/disponibilidad\/([^/?]+)$/.exec(ruta)?.[1];
  if (isbn === undefined) {
    enviar(res, 404, { error: "ruta desconocida" });
    return;
  }
  const inicio = performance.now();
  const resultado = await consultarRed(SEDES, decodeURIComponent(isbn), OPCIONES);
  console.log(`${isbn}: ${(performance.now() - inicio).toFixed(0)} ms`);
  enviar(res, 200, resultado);
}

createServer((req, res) => {
  atender(req.url ?? "/", res).catch((error: unknown) => {
    console.error(error);
    enviar(res, 500, { error: "error interno" });
  });
}).listen(PUERTO, () => {
  console.log(`Consulta de la sede Centro en http://localhost:${String(PUERTO)}`);
});
