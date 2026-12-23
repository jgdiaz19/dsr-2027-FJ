// Tres servicios en un archivo; SERVICIO indica cuál se ejecuta. No contiene una línea de OpenTelemetry:
// la instrumentación automática se carga al iniciar Node y agrega el encabezado traceparent a cada llamada.
import { createServer } from "node:http";
import { setTimeout as esperar } from "node:timers/promises";

const LLAMA_A: Record<string, string[]> = {
  pasarela: ["http://prestamos:3000", "http://catalogo:3000"],
  prestamos: ["http://catalogo:3000"],
  catalogo: [],
};
const servicio = process.env["SERVICIO"] ?? "pasarela";
const demora = Number(process.env["DEMORA_MS"] ?? 10);

createServer(async (peticion, respuesta) => {
  console.log(`${servicio}: traceparent ${String(peticion.headers["traceparent"] ?? "(ninguno)")}`);
  await esperar(demora);
  const partes = [];
  for (const url of LLAMA_A[servicio] ?? []) {
    // Una tras otra, a propósito: la traza muestra el tiempo que se pierde.
    const r = await fetch(url);
    partes.push(await r.json());
  }
  respuesta.setHeader("Content-Type", "application/json");
  respuesta.end(JSON.stringify({ servicio, partes }));
}).listen(3000);
