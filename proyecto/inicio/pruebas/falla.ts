// Provoca la falla de un servicio y mide qué responde el sistema antes, durante y después.
// Uso: npm run falla -- <servicio> <url> [--modo apagar|congelar]
// Si la ruta pide identidad, guarda el token en la variable de entorno TOKEN.
import { execFileSync } from "node:child_process";
import { setTimeout as esperar } from "node:timers/promises";
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { modo: { type: "string", default: "apagar" } },
});
const [servicio, url] = positionals;
const modos: Record<string, [string, string]> = {
  apagar: ["stop", "start"],
  congelar: ["pause", "unpause"],
};
const modo = modos[values.modo];
if (!servicio || !url || !modo) {
  console.error("Uso: npm run falla -- <servicio> <url> [--modo apagar|congelar]");
  process.exit(2);
}

const compose = (accion: string): void => {
  execFileSync("docker", ["compose", accion, servicio], { stdio: "ignore" });
};
const token = process.env["TOKEN"];
const opciones = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

interface Muestra {
  estado: string;
  ms: number;
}

async function consultar(): Promise<Muestra> {
  const inicio = performance.now();
  let estado: string;
  try {
    const r = await fetch(url as string, { ...opciones, signal: AbortSignal.timeout(10_000) });
    await r.arrayBuffer();
    estado = String(r.status);
  } catch (error) {
    estado = error instanceof DOMException ? "más de 10 s" : "sin conexión";
  }
  return { estado, ms: Math.round(performance.now() - inicio) };
}

async function medir(fase: string, veces: number): Promise<void> {
  for (let i = 1; i <= veces; i++) {
    const { estado, ms } = await consultar();
    console.log(`| ${fase} | ${String(i)} | ${estado} | ${String(ms)} |`);
  }
}

console.log(`Servicio: ${servicio} · falla: ${values.modo} · consulta: ${url}\n`);
console.log("| Momento | Consulta | Estado | ms |\n| --- | --- | --- | --- |");
await medir("antes", 3);
compose(modo[0]);
try {
  await medir("durante", 6);
} finally {
  // Aunque la medición falle, el servicio se restablece.
  compose(modo[1]);
}
await esperar(5000);
await medir("después", 3);
console.log("\nCopia la tabla en docs/fallas.md y compárala con lo que tu equipo esperaba.");
