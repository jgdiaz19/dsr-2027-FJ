// Sede Centro (TypeScript). Responde por sí misma y pregunta a las demás sedes si están disponibles.
import { createServer } from "node:http";

const PUERTO = Number(process.env.PUERTO ?? "8080");
const VECINAS = (process.env.VECINAS ?? "")
  .split(",")
  .filter(Boolean)
  .map((par) => {
    const [nombre = "", url = ""] = par.split("=");
    return { nombre, url };
  });

async function consultar(url: string): Promise<string> {
  try {
    const respuesta = await fetch(`${url}/salud`, { signal: AbortSignal.timeout(2000) });
    return respuesta.ok ? "ok" : `respondió ${respuesta.status}`;
  } catch (error) {
    // fetch envuelve la falla de red: el motivo real está en error.cause
    const causa = error instanceof Error ? (error.cause as { code?: string } | undefined) : undefined;
    return `sin respuesta (${causa?.code ?? "TIEMPO_AGOTADO"})`;
  }
}

const servidor = createServer(async (peticion, respuesta) => {
  respuesta.setHeader("Content-Type", "application/json; charset=utf-8");
  if (peticion.url === "/salud") {
    respuesta.end(JSON.stringify({ sede: "centro", estado: "ok" }) + "\n");
  } else if (peticion.url === "/sedes") {
    const estados: Record<string, string> = { centro: "ok" };
    for (const { nombre, url } of VECINAS) estados[nombre] = await consultar(url);
    respuesta.end(JSON.stringify(estados) + "\n");
  } else {
    respuesta.statusCode = 404;
    respuesta.end(JSON.stringify({ error: "ruta desconocida" }) + "\n");
  }
});

servidor.listen(PUERTO, "0.0.0.0", () => console.log(`Sede Centro escucha en el puerto ${PUERTO}`));
