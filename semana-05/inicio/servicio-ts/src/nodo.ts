// Una sede que se anuncia y publica su lista en GET /sedes. Viene dado: léelo, pero no lo cambies.
import { createServer } from "node:http";
import { codificar, decodificar, type Anuncio } from "./anuncio.ts";
import { Directorio } from "./directorio.ts";
import { unirse } from "./grupo.ts";

const PUERTO = Number(process.env["PUERTO"] ?? "3000");
const SEDE = process.env["SEDE"] ?? "centro";
const [GRUPO = "", PUERTO_GRUPO = ""] = (process.env["GRUPO"] ?? "239.255.42.99:4299").split(":");
const CADA_MS = Number(process.env["CADA_MS"] ?? "1000");
const VIGENCIA_MS = Number(process.env["VIGENCIA_MS"] ?? "3500");

const directorio = new Directorio(VIGENCIA_MS);
const arranque = Math.floor(Date.now() / 1000);
let secuencia = 0;

const grupo = await unirse(GRUPO, Number(PUERTO_GRUPO), (datos, origen) => {
  const anuncio = decodificar(datos);
  if (!anuncio) console.log(`datagrama ignorado de ${origen.address}`);
  else directorio.recibir(anuncio, origen.address, performance.now());
});

function anunciar(tipo: Anuncio["tipo"]): Promise<void> {
  secuencia += 1;
  return grupo.enviar(codificar({ tipo, sede: SEDE, puerto: PUERTO, arranque, secuencia }));
}

const servidor = createServer((req, res) => {
  const existe = req.method === "GET" && req.url === "/sedes";
  res.writeHead(existe ? 200 : 404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(
    JSON.stringify(existe ? directorio.activas(performance.now()) : { error: "ruta desconocida" }),
  );
}).listen(PUERTO, () => {
  console.log(`Sede ${SEDE}: http://localhost:${String(PUERTO)}/sedes`);
});

const reloj = setInterval(() => {
  anunciar("AQUI").catch(console.error);
}, CADA_MS);
await anunciar("AQUI");

process.once("SIGTERM", () => {
  clearInterval(reloj);
  servidor.close();
  anunciar("ADIOS")
    .then(() => grupo.cerrar())
    .catch(console.error);
});
